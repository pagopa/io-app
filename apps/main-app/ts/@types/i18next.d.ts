import type it from "../../locales/it/index.json";
import type itRemote from "../../locales/it/remote.json";

import { type RemoteTranslationKeys, type TranslationKeys } from "../i18n";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "index";
    resources: {
      index: typeof it;
      remote: typeof itRemote;
    };
    returnEmptyString: false;
    returnNull: false;
  }

  interface TFunction {
    // eslint-disable-next-line @typescript-eslint/prefer-function-type
    (
      key:
        | Array<RemoteTranslationKeys | TranslationKeys>
        | RemoteTranslationKeys
        | TranslationKeys,
      options?: any
    ): string;
  }
}
