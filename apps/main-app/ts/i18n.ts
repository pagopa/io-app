import { BackendStatusMessage } from "@io-app/api-types/generated/definitions/content/BackendStatusMessage";
import { PreferredLanguageEnum } from "@io-app/api-types/generated/definitions/session_manager/PreferredLanguage";
// oxlint-disable-next-line @io-app/i18n-import-name -- setup module: `I18n.use(plugin)` would be flagged as a React hook
import i18next, { PostProcessorModule } from "i18next";
// import i18next, {
//   BackendModule,
//   InitOptions,
//   ReadCallback,
//   Services
// } from "i18next";
import { initReactI18next } from "react-i18next";

import de from "../locales/de/index.json";
import en from "../locales/en/index.json";
import it from "../locales/it/index.json";
// import { contentRepoUrl } from "./config";

export const resources = {
  it: {
    index: it
  },
  en: {
    index: en
  },
  de: {
    index: de
  }
};

export type Locales = keyof typeof resources;

export type LocalizedMessageKeys = keyof BackendStatusMessage;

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

// TODO: Enable this backend plugin once the internal process to update translations on a remote source will be in place.
// const DEFAULT_SMART_BACKEND_OPTIONS: SmartBackendOptions = {
//   localResources: resources
// };

// export interface SmartBackendOptions {
//   localResources: typeof resources;
// }

// Custom backend plugin for i18next that first loads translations from local resources and then tries to fetch updated translations from a remote repository.
// If the remote fetch fails, it falls back to the local resources without affecting the user experience.
// class SmartI18nextBackend implements BackendModule<SmartBackendOptions> {
//   static type = "backend";
//   type = "backend" as const;

//   services: Services | null = null;
//   options: SmartBackendOptions | null = null;

//   constructor(
//     services: Services,
//     options: SmartBackendOptions = DEFAULT_SMART_BACKEND_OPTIONS
//   ) {
//     this.init(services, options, {});
//   }

//   init(services: Services, options: SmartBackendOptions, _: InitOptions) {
//     // eslint-disable-next-line functional/immutable-data
//     this.services = services;
//     // eslint-disable-next-line functional/immutable-data
//     this.options = options;
//   }

//   read(language: Locales, namespace: "index", callback: ReadCallback) {
//     if (this.options?.localResources[language] === undefined) {
//       callback(null, resources.it[namespace]);
//     } else {
//       const localData = this.options.localResources[language][namespace] || {};
//       callback(null, localData);
//     }
//     void this.loadRemote(language, namespace);
//   }

//   async loadRemote(language: Locales, namespace: string) {
//     try {
//       const url = `${contentRepoUrl}/locales/${language}/${namespace}.json`;
//       const response = await fetch(url);
//       if (!response.ok) {
//         return;
//       }
//       const remoteData = await response.json();

//       i18next.addResourceBundle(language, namespace, remoteData, true, true);
//     } catch (error) {
//       captureException(error);
//     }
//   }
// }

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
  // .use(SmartI18nextBackend)
  .init({
    lng: "it",
    fallbackLng: "it",
    // An empty value is a missing translation, not a blank string: fall back to
    // `it` rather than silently rendering nothing.
    returnEmptyString: false,
    supportedLngs: availableTranslations,
    initAsync: false,
    ns: ["index"],
    defaultNS: "index",
    react: {
      useSuspense: true
    },
    resources,
    postProcess: [itwBrandNoBreak.name],
    // backend: {
    //   localResources: resources
    // },
    interpolation: { escapeValue: false }
  });

export const setLocale = (locale: Locales) => {
  void i18next.changeLanguage(locale);
};
