#!/usr/bin/env node
// @ts-check

/**
 * Guards locale files against manual value changes.
 *
 * ## Business rule
 *
 * Locale files under `apps/main-app/locales/**` are the source of truth that
 * gets synced with Lokalise. Contributors are allowed to:
 *
 * - Add a brand new key
 * - Delete an unused key
 *
 * They are NOT allowed to change the _value_ of an already existing key by
 * hand. Translations (i.e. value changes) may only land through the automated
 * `lokalise/lokalise-pull-action`, which opens PRs from a `lok_*` branch.
 *
 * The `remote.json` files are stricter: their content overrides the app texts
 * at runtime, so they can't be edited at all (no added or removed keys either)
 * outside those PRs. Only an empty `remote.json` (`{}`) may be added.
 *
 * This script compares the base revision of each tracked locale file with the
 * `HEAD` revision and fails when the value of a key that exists in both
 * revisions has changed. Values are compared as raw JSON source text, so a
 * rewrite that only re-escapes a value (e.g. `\/` → `/`) is reported too.
 *
 * Comparing against the _tip_ of the base branch (not the merge base) is
 * intentional: it also forces branches to stay aligned with translations that
 * landed on the base branch through Lokalise after the branch forked.
 *
 * ## Usage
 *
 * Run this file with `node` from the repository root, optionally passing
 * `--base <git-ref>`.
 *
 * The base ref defaults to the `BASE_REF` env variable, then to
 * `origin/master`. Exit codes: 0 on success, 1 when at least one forbidden
 * value change is detected, 2 when the base ref cannot be resolved.
 */

import { execFileSync } from "node:child_process";

/** Root that contains every localized bundle we want to protect. */
const LOCALES_DIR = "apps/main-app/locales";

/**
 * Namespace overridden at runtime by the copy published on the CDN: its keys
 * and values can only come from Lokalise, so any manual edit is rejected.
 */
const REMOTE_NAMESPACE_FILE = "remote.json";

/** Marks a parsed leaf value wrapped together with its raw JSON source text. */
const RAW_SOURCE = Symbol("rawSource");

/**
 * Reads a CLI flag value (e.g. `--base origin/master`).
 *
 * @param {string} flag
 * @returns {string | undefined}
 */
function readFlag(flag) {
  const index = process.argv.indexOf(flag);
  return index !== -1 ? process.argv[index + 1] : undefined;
}

const baseRef = readFlag("--base") ?? process.env.BASE_REF ?? "origin/master";

/**
 * Runs a git command and returns its trimmed stdout.
 *
 * @param {ReadonlyArray<string>} args
 * @returns {string}
 */
function git(args) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024
  }).trim();
}

/**
 * `JSON.parse` reviver that wraps every primitive with its raw source text.
 *
 * @param {string} _key
 * @param {unknown} value
 * @param {{ source?: string }} [context] Only passed by Node.js >= 21.
 * @returns {unknown}
 */
function keepSource(_key, value, context) {
  return value !== null && typeof value === "object"
    ? value
    : { [RAW_SOURCE]: context?.source };
}

/**
 * Parses JSON keeping the raw source text of each leaf (e.g. `"a\/b"` rather
 * than `"a/b"`), so formatting-only rewrites of a value stay visible.
 *
 * @param {string} content
 * @returns {unknown}
 */
function parseWithSource(content) {
  return JSON.parse(content, keepSource);
}

/**
 * Flattens the output of `parseWithSource` into a map of `dot.path` -> raw
 * source text of the leaf. Arrays are indexed (`key.0`, `key.1`).
 *
 * @param {unknown} value
 * @param {string} prefix
 * @param {Map<string, string | undefined>} out
 * @returns {Map<string, string | undefined>}
 */
function flatten(value, prefix = "", out = new Map()) {
  if (value === null || typeof value !== "object") {
    return out;
  }
  if (RAW_SOURCE in value) {
    out.set(
      prefix,
      /** @type {Record<symbol, string | undefined>} */ (value)[RAW_SOURCE]
    );
    return out;
  }
  const entries = Array.isArray(value)
    ? value.map((item, index) => [String(index), item])
    : Object.entries(value);
  for (const [key, child] of entries) {
    const path = prefix ? `${prefix}.${key}` : key;
    flatten(child, path, out);
  }
  return out;
}

/**
 * Detects keys whose raw value text changed between two revisions of the same
 * file. Added and removed keys are intentionally ignored.
 *
 * @param {string} baseContent
 * @param {string} headContent
 * @returns {{
 *   key: string;
 *   from: string | undefined;
 *   to: string | undefined;
 * }[]}
 */
function findChangedValues(baseContent, headContent) {
  const base = flatten(parseWithSource(baseContent));
  const head = flatten(parseWithSource(headContent));

  /**
   * @type {{
   *   key: string;
   *   from: string | undefined;
   *   to: string | undefined;
   * }[]}
   */
  const changes = [];
  for (const [key, baseValue] of base) {
    const headValue = head.get(key);
    // `undefined` means the key was removed, which is allowed.
    if (headValue !== undefined && headValue !== baseValue) {
      changes.push({ key, from: baseValue, to: headValue });
    }
  }
  return changes;
}

/**
 * Whether `file` belongs to the remote namespace.
 *
 * @param {string} file
 * @returns {boolean}
 */
function isRemoteNamespaceFile(file) {
  return file.endsWith(`/${REMOTE_NAMESPACE_FILE}`);
}

/**
 * Finds the remote namespace files edited by this branch. Only adding an empty
 * file (`{}`) is allowed, to bootstrap the namespace of a new language.
 *
 * @returns {{ file: string; status: string }[]}
 */
function findRemoteNamespaceEdits() {
  return git([
    "diff",
    "--name-status",
    "--no-renames",
    `${baseRef}...HEAD`,
    "--",
    LOCALES_DIR
  ])
    .split("\n")
    .map(line => line.trim().split(/\s+/))
    .filter(([, file]) => file !== undefined && isRemoteNamespaceFile(file))
    .map(([status, file]) => ({ file, status }))
    .filter(
      ({ file, status }) =>
        status !== "A" ||
        Object.keys(JSON.parse(git(["show", `HEAD:${file}`]))).length > 0
    );
}

/** Fails when this branch edits a remote namespace file. */
function checkRemoteNamespaceEdits() {
  const edits = findRemoteNamespaceEdits();
  if (edits.length === 0) {
    return;
  }
  console.error(
    `❌ Manual changes to \`${REMOTE_NAMESPACE_FILE}\` locale files are not allowed.\n` +
      "   Their content is published on the CDN and overrides the app texts at\n" +
      "   runtime, so keys and values can only come from the Lokalise pull\n" +
      "   automation (PRs opened from a `lok_*` branch). Add or edit the keys on\n" +
      "   Lokalise instead. A new language may only add an empty file (`{}`).\n"
  );
  for (const { file, status } of edits) {
    console.error(`  ${status}  ${file}`);
  }
  process.exit(1);
}

function main() {
  // Make sure the base ref is available (shallow clones need this in CI).
  try {
    git(["cat-file", "-e", `${baseRef}^{commit}`]);
  } catch {
    console.error(
      `Base ref "${baseRef}" is not available. Fetch it before running this check ` +
        `(e.g. \`git fetch origin master\`).`
    );
    process.exit(2);
  }

  checkRemoteNamespaceEdits();

  // Only inspect locale files that were modified in this PR: added files only
  // introduce new keys and deleted files only remove keys, both are allowed.
  const changedFiles = git([
    "diff",
    "--name-only",
    "--diff-filter=M",
    `${baseRef}...HEAD`,
    "--",
    LOCALES_DIR
  ])
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.endsWith(".json"));

  if (changedFiles.length === 0) {
    console.log("No locale file changes detected. Nothing to check.");
    return;
  }

  /**
   * @type {{
   *   file: string;
   *   changes: { key: string; from: string; to: string }[];
   * }[]}
   */
  const violations = [];

  for (const file of changedFiles) {
    const changes = findChangedValues(
      git(["show", `${baseRef}:${file}`]),
      git(["show", `HEAD:${file}`])
    );
    if (changes.length > 0) {
      violations.push({ file, changes });
    }
  }

  if (violations.length === 0) {
    console.log(
      "✅ Locale check passed: only key additions/removals detected."
    );
    return;
  }

  console.error(
    "❌ Manual value changes to existing locale keys are not allowed.\n" +
      "   Existing translations can only be updated through the Lokalise pull\n" +
      "   automation (PRs opened from a `lok_*` branch).\n" +
      "   You may still add new keys or remove unused ones.\n" +
      "   Formatting-only rewrites count too (e.g. `\\/` → `/`): keep the original text.\n\n" +
      "   ℹ️  If you did NOT change the keys listed below, their translation\n" +
      "   was probably updated on master via Lokalise after your branch was\n" +
      "   created: merge master into your branch to make this check pass.\n"
  );
  for (const { file, changes } of violations) {
    console.error(`\n  ${file}`);
    for (const { key, from, to } of changes) {
      console.error(`    - ${key}\n        from: ${from}\n        to:   ${to}`);
    }
  }
  process.exit(1);
}

main();
