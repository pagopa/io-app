# Internationalization

For multi-language support the application uses:

- [i18next](https://www.i18next.com/) for the integration of translations with user preferences
- JSON files in the directory `locales/{{lng}}` where `lng` is the language key code related to the source file in each directory

To add a new language you must:

1. Clone the repository
1. Create a new directory under [locales](locales) using the language code as the name (e.g. `es` for Spanish, `de` for German, etc...).
1. Create a new file `index.json` under the new directory.
1. Copy the content from the base language [locales/it](it/index.json).
1. Replace Italian value strings with the translated one, but keep the key declaration (each JSON file **MUST** keep the same key structure).
1. Remove all non-translated keys, `I18next` will automatically proceed to use the base language value (`it` version).
1. Create a PR using as title `Internationalization {New Language}` (e.g. `Internationalization Italiano`)and apply the label `internationalization`.

If you want to see the result in the app you must edit the file [ts/i18n.ts](../ts/i18n.ts) by adding the new language source file in the resource object.

    E.g. for Spanish
    ```
    import it from "../locales/it/index.json";
    import en from "../locales/en/index.json";
    import de from "../locales/de/index.json";

    // ...other imports

    const resources = {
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
    ```
    become
    ```
    import it from "../locales/it/index.json";
    import en from "../locales/en/index.json";
    import de from "../locales/de/index.json";
    import es from "../locales/es/index.json";

    // ...other imports

    const resources = {
      it: {
        index: it
      },
      en: {
        index: en
      },
      de: {
        index: de
      },
      es: {
        indes: es
      }
    };
    ```

## Remote namespace

Each language has two namespaces:

- `index.json` (default namespace): bundled with the app and updated only by a new release.
- `remote.json`: bundled too, but at startup the app downloads `{contentRepoUrl}/locales/{lng}/remote.json` and overrides the bundled values with the remote ones, so these texts can be changed by publishing the file on the CDN. The `IngressScreen` waits for the download, which falls back to the bundled values on error or after a timeout.

Missing keys fall back to `it`, so its `remote.json` is reloaded from the CDN too.

Use a remote key with the namespace prefix, e.g. `I18n.t("remote:some.key")`. Overrides of bundled remote values must keep the same placeholders (`{{name}}`, `$t(key)`). Keys not bundled in `remote.json` can be served by the CDN if their values are non-empty text without placeholders. Use a bundled `index` key as their fallback.

You may add a `remote.json` file with initial translations if it doesn't exist on the base branch. After that, only Lokalise `lok_*` PRs may modify or delete it, including adding or removing keys.
