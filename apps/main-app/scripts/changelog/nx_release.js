const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const [specifier, preid] = process.argv.slice(2);
const projectRoot = path.resolve(__dirname, "../..");
const previousVersion = require(path.join(projectRoot, "package.json")).version;

if (!specifier || !preid) {
  throw new Error("Expected a version specifier and prerelease identifier");
}

const run = (command, args, cwd = projectRoot) =>
  execFileSync(command, args, { cwd, stdio: "inherit" });

run("pnpm", [
  "nx",
  "release",
  "version",
  specifier,
  `--preid=${preid}`,
  "--group=main-app",
  "--git-commit=false",
  "--git-tag=false"
]);

const version = JSON.parse(
  fs.readFileSync(path.join(projectRoot, "package.json"), "utf8")
).version;
const { writeVersion: writeAppJson } = require("./app_json_updater.js");
const { writeVersion: writePubliccode } = require("./publiccode_updater.js");
const versionUpdates = [
  ["app.json", writeAppJson],
  ["../../publiccode.yml", writePubliccode]
];

for (const [relativePath, writeVersion] of versionUpdates) {
  const filePath = path.resolve(projectRoot, relativePath);
  const contents = fs.readFileSync(filePath, "utf8");
  fs.writeFileSync(filePath, writeVersion(contents, version));
}
// The commit below skips the hooks, so the rewritten files must be formatted here
// oxfmt rejects paths containing `..`, hence the absolute paths
run("pnpm", [
  "oxfmt",
  ...versionUpdates.map(([relativePath]) =>
    path.resolve(projectRoot, relativePath)
  )
]);

if (preid === "canary") {
  const lastCanary = process.env.LAST_CANARY;
  if (!lastCanary) {
    throw new Error(
      "Expected LAST_CANARY environment variable for canary release"
    );
  }
  run("pnpm", [
    "nx",
    "release",
    "changelog",
    version,
    `--from=${lastCanary}`,
    "--group=main-app",
    "--git-commit=false",
    "--git-tag=false",
    "--git-push=false"
  ]);
} else {
  run("pnpm", [
    "nx",
    "release",
    "changelog",
    version,
    `--from=${previousVersion}`,
    "--group=main-app",
    "--git-commit=false",
    "--git-tag=false",
    "--git-push=false"
  ]);
}
run(process.execPath, ["scripts/changelog/add_jira_stories.js"]);

run("git", [
  "add",
  "--",
  "package.json",
  "CHANGELOG.md",
  "app.json",
  "../../publiccode.yml",
  "../../pnpm-lock.yaml"
]);
run("git", ["commit", "--no-verify", "-m", `chore: release ${version}`]);
run("git", ["tag", "-a", version, "-m", version]);
