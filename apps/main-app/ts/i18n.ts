/* eslint-disable functional/immutable-data */
import { BackendStatusMessage } from "@io-app/api-types/generated/definitions/content/BackendStatusMessage";
import { PreferredLanguageEnum } from "@io-app/api-types/generated/definitions/session_manager/PreferredLanguage";
// eslint-disable-next-line no-restricted-syntax
import i18next, {
  BackendModule,
  PostProcessorModule,
  ReadCallback,
  ResourceKey,
  Services
} from "i18next";
import { initReactI18next } from "react-i18next";

import de from "../locales/de/index.json";
import deRemote from "../locales/de/remote.json";
import en from "../locales/en/index.json";
import enRemote from "../locales/en/remote.json";
import it from "../locales/it/index.json";
import itRemote from "../locales/it/remote.json";
import { contentRepoUrl } from "./config";

export const resources = {
  it: {
    index: it,
    remote: itRemote
  },
  en: {
    index: en,
    remote: enRemote
  },
  de: {
    index: de,
    remote: deRemote
  }
};

export type Locales = keyof typeof resources;

export type LocalizedMessageKeys = keyof BackendStatusMessage;

// A key requested from `remote` can fall back to the bundled `index` namespace.
export type RemoteTranslationKeys =
  `remote:${Extract<ExtractKeys<typeof itRemote> | TranslationKeys, number | string>}`;

export type TranslationKeys = ExtractKeys<typeof it>;

// Utility type to extract all possible keys from resources as dot-separated paths
// This provides the same TranslationKeys that i18next uses internally
type ExtractKeys<Obj, Prefix extends string = ""> = {
  [K in keyof Obj]: K extends number | string
    ? Obj[K] extends Record<string, any>
      ? ExtractKeys<Obj[K], Prefix extends "" ? `${K}` : `${Prefix}.${K}`>
      : Prefix extends ""
        ? `${K}`
        : `${Prefix}.${K}`
    : never;
}[keyof Obj];
type FallBackLocale = {
  locale: "it";
  localeEnum: PreferredLanguageEnum;
  localizedMessageKey: LocalizedMessageKeys;
};

export const localeToLocalizedMessageKey = new Map<
  Locales,
  LocalizedMessageKeys
>([
  ["de", "de-DE"],
  ["en", "en-EN"],
  ["it", "it-IT"]
]);

export const localeToPreferredLanguageMapping = new Map<
  Locales,
  PreferredLanguageEnum
>([
  ["de", PreferredLanguageEnum.de_DE],
  ["en", PreferredLanguageEnum.en_GB],
  ["it", PreferredLanguageEnum.it_IT]
]);

// define the locale fallback used in the whole app code
export const localeFallback: FallBackLocale = {
  localizedMessageKey: "it-IT",
  locale: "it",
  localeEnum: PreferredLanguageEnum.it_IT
};
export const availableTranslations: ReadonlyArray<Locales> = Object.keys(
  resources
).map(k => k as Locales);

type Namespace = keyof (typeof resources)[Locales];

const namespaces = Object.keys(resources.it) as ReadonlyArray<Namespace>;

/**
 * Namespaces whose bundled values can be overridden by the copy published on
 * the content repository. `index` stays static: texts meant to be updated
 * remotely go into the `remote` namespace.
 */
const remoteNamespaces: ReadonlyArray<Namespace> = ["remote"];

// Upper bound for a remote fetch: past it the bundled values are used
const REMOTE_LOCALES_TIMEOUT_MS = 1500;

export type SmartBackendOptions = {
  loadPath: (language: string, namespace: string) => string;
  localResources: typeof resources;
  remoteNamespaces: ReadonlyArray<string>;
  timeoutMs: number;
};

type Translations = Record<string, unknown>;

const DEFAULT_SMART_BACKEND_OPTIONS: SmartBackendOptions = {
  localResources: resources,
  remoteNamespaces,
  loadPath: (language, namespace) =>
    `${contentRepoUrl}/locales/${language}/${namespace}.json`,
  timeoutMs: REMOTE_LOCALES_TIMEOUT_MS
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Interpolations (`{{name}}`) and nestings (`$t(key)`) a value relies on
const PLACEHOLDER_REGEX = /\{\{[^}]+\}\}|\$t\([^)]*\)/g;

const placeholdersOf = (value: string) =>
  [...(value.match(PLACEHOLDER_REGEX) ?? [])].sort().join("|");

const isValidOverride = (local: string, remote: unknown): remote is string =>
  typeof remote === "string" &&
  remote.length > 0 &&
  placeholdersOf(remote) === placeholdersOf(local);

const mergeValue = (local: unknown, remote: unknown): unknown => {
  if (typeof local === "string") {
    return isValidOverride(local, remote) ? remote : local;
  }
  return isRecord(local) ? mergeRemoteOverrides(local, remote) : local;
};

const getRemoteAddition = (
  value: unknown
): string | Translations | undefined => {
  if (typeof value === "string") {
    return value.length > 0 && !value.includes("{{") && !value.includes("$t(")
      ? value
      : undefined;
  }
  if (isRecord(value)) {
    const additions = mergeRemoteOverrides({}, value);
    return Object.keys(additions).length > 0 ? additions : undefined;
  }
  return undefined;
};

/**
 * Adds new plain-text keys and overrides bundled strings only when their
 * placeholders are unchanged. New keys have no bundled placeholder contract.
 */
export const mergeRemoteOverrides = (
  bundled: Translations,
  remote: unknown
): Translations =>
  isRecord(remote)
    ? Object.fromEntries([
        ...Object.entries(bundled).map(([key, local]) => [
          key,
          mergeValue(local, remote[key])
        ]),
        ...Object.entries(remote).flatMap(([key, value]) => {
          if (
            Object.prototype.hasOwnProperty.call(bundled, key) ||
            key === "__proto__" ||
            key === "constructor" ||
            key === "prototype"
          ) {
            return [];
          }
          const addition = getRemoteAddition(value);
          return addition === undefined ? [] : [[key, addition]];
        })
      ])
    : bundled;

const getBundledNamespace = (
  localResources: SmartBackendOptions["localResources"],
  language: string,
  namespace: string
): Translations => {
  const bundle =
    language in localResources
      ? localResources[language as Locales]
      : localResources[localeFallback.locale];
  return namespace in bundle ? bundle[namespace as Namespace] : {};
};

/**
 * I18next backend serving the bundled translations. For the namespaces listed
 * in `remoteNamespaces` it fetches the remote copy and returns it merged onto
 * the bundled one. On error or timeout it returns the bundled values, and it
 * answers i18next exactly once, so a late response can't change the texts.
 */
export class SmartI18nextBackend implements BackendModule<SmartBackendOptions> {
  static type = "backend" as const;
  options: SmartBackendOptions = DEFAULT_SMART_BACKEND_OPTIONS;
  type = "backend" as const;
  private store?: Services["resourceStore"];

  init(services?: Services, options?: Partial<SmartBackendOptions>) {
    this.options = { ...DEFAULT_SMART_BACKEND_OPTIONS, ...options };
    this.store = services?.resourceStore;
  }

  read(language: string, namespace: string, callback: ReadCallback) {
    const { localResources, loadPath, timeoutMs } = this.options;
    const bundled = getBundledNamespace(localResources, language, namespace);

    if (!this.options.remoteNamespaces.includes(namespace)) {
      callback(null, bundled);
      return;
    }

    const controller = new AbortController();
    const state = { settled: false };
    const settle = (data: ResourceKey) => {
      if (state.settled) {
        return;
      }
      state.settled = true;
      clearTimeout(timeout);
      // i18next shallow-merges the result; clear stale remote-only keys first.
      const current = this.store?.data[language];
      if (current) {
        current[namespace] = {};
      }
      callback(null, data);
    };
    const timeout = setTimeout(() => {
      controller.abort();
      settle(bundled);
    }, timeoutMs);

    void fetch(loadPath(language, namespace), { signal: controller.signal })
      .then(response => (response.ok ? response.json() : undefined))
      .then((remote: unknown) => settle(mergeRemoteOverrides(bundled, remote)))
      .catch(() => settle(bundled));
  }
}

const ITW_BRAND = "IT-Wallet";
// A word joiner (U+2060) after the hyphen keeps the brand name on one line
const ITW_BRAND_NO_BREAK = "IT-\u2060Wallet";

export const itwBrandNoBreak: PostProcessorModule = {
  type: "postProcessor",
  name: "itwBrandNoBreak",
  process: (value: string) => value.replaceAll(ITW_BRAND, ITW_BRAND_NO_BREAK)
};

void i18next
  .use(initReactI18next)
  .use(itwBrandNoBreak)
  .use(SmartI18nextBackend)
  .init({
    lng: "it",
    fallbackLng: "it",
    // An empty value is a missing translation, not a blank string: fall back to
    // `it` rather than silently rendering nothing.
    returnEmptyString: false,
    supportedLngs: availableTranslations,
    initAsync: true,
    ns: [...namespaces],
    defaultNS: "index",
    fallbackNS: "index",
    react: {
      useSuspense: true
    },
    // Every namespace is bundled, so init never reaches the backend: the remote
    // copy is loaded only through `loadRemoteLocales`
    resources: Object.fromEntries(
      Object.entries(resources).map(([locale, bundles]) => [
        locale,
        { ...bundles }
      ])
    ),
    partialBundledLanguages: true,
    postProcess: [itwBrandNoBreak.name],
    backend: DEFAULT_SMART_BACKEND_OPTIONS,
    interpolation: { escapeValue: false }
  });

export const setLocale = (locale: Locales) => {
  void i18next.changeLanguage(locale);
};

/**
 * Replaces the remote namespaces of `locale`, and of the fallback language the
 * missing keys resolve to, with the remote copy merged onto the bundled values.
 * It resolves within the backend timeout and never fails.
 */
export const loadRemoteLocales = (locale: Locales) =>
  remoteNamespaces.length > 0
    ? i18next.reloadResources(
        locale === localeFallback.locale
          ? [locale]
          : [locale, localeFallback.locale],
        [...remoteNamespaces]
      )
    : Promise.resolve();
