import { defineConfig, globalIgnores } from "eslint/config";
import { fixupConfigRules, fixupPluginRules } from "@eslint/compat";
import { FlatCompat } from "@eslint/eslintrc";
import { fileURLToPath } from "url";
import { dirname } from "path";
import tseslint from "typescript-eslint";
import functional from "eslint-plugin-functional";
import i18Next from "eslint-plugin-i18next";
import js from "@eslint/js";
import noUnusedI18nKeysRule from "./scripts/eslint/no-unused-i18n-keys.js";
import jsonParser from "./scripts/eslint/json-parser.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all
});

const reactNativeConfig = fixupConfigRules(
  compat.extends("@react-native/eslint-config")
);

// Preset rules already covered by oxlint or tsc
const redundantReactNativeRules = new Set([
  // Deprecated alias of `no-unsafe-negation`, which oxlint runs
  "no-negated-in-lhs",
  // Only feeds ESLint's `no-unused-vars`, which oxlint runs
  "react/jsx-uses-vars",
  // Enabled without options, so it never reports
  "no-restricted-modules",
  // tsc already rejects octal escapes
  "no-octal-escape"
]);

// @typescript-eslint is registered by typescript-eslint below, and jest rules
// run in oxlint (@pagopa/oxlint-config). Strip both plugins — and jest's
// now-orphaned rules, which the RN config applies globally — to avoid
// "Cannot redefine plugin" errors. The redundant rules above sit in the same
// entry and are stripped with them.
const reactNativeSanitizedConfig = reactNativeConfig.map(config => {
  if (!config.plugins?.["@typescript-eslint"] && !config.plugins?.jest) {
    return config;
  }
  const {
    "@typescript-eslint": _tsRemoved,
    jest: _jestRemoved,
    ...plugins
  } = config.plugins;
  const rules = Object.fromEntries(
    Object.entries(config.rules ?? {}).filter(
      ([rule]) =>
        !rule.startsWith("jest/") && !redundantReactNativeRules.has(rule)
    )
  );
  return { ...config, plugins, rules };
});

export default defineConfig([
  globalIgnores([
    "**/*.js",
    "**/*.cjs",
    "**/*.mjs",
    "locales/locales.ts",
    "ts/utils/__tests__/xss.test.ts",
    "definitions/*",
    "**/*.typegen.ts",
    "**/generated/*",
    "**/dist/**",
    "**/bin/**"
  ]),

  {
    files: ["**/*.ts", "**/*.tsx"],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      ...reactNativeSanitizedConfig
    ],

    languageOptions: {
      parser: tseslint.parser,
      sourceType: "module",

      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,

        ecmaFeatures: {
          jsx: true
        }
      }
    },

    plugins: {
      functional,
      i18next: fixupPluginRules(i18Next)
    },

    rules: {
      // Allow `_`-prefixed throwaways and rest-sibling destructuring omits
      // (`const { key, ...rest } = obj`), matching tsc's own noUnusedLocals.
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true
        }
      ],

      // Requires widespread refactoring incompatible with the current codebase
      "@typescript-eslint/no-explicit-any": "off",

      // CODE STYLE
      curly: "error",
      "spaced-comment": [
        "error",
        "always",
        {
          block: {
            balanced: true
          }
        }
      ],
      "object-shorthand": "error",
      // GENERAL JS SAFETY
      // Deprecated since ESLint 5.1.0 — overrides @react-native/eslint-config warn
      "no-catch-shadow": "off",
      "no-case-declarations": "off",
      "no-underscore-dangle": "error",
      "no-throw-literal": "error",
      "no-console": "error",
      "no-caller": "error",
      "no-void": "off",
      "no-duplicate-imports": "error",
      // Import ordering is handled by `perfectionist/sort-imports`

      // TYPESCRIPT
      // Downgraded to warn — existing shadows are widespread and non-critical
      "@typescript-eslint/no-shadow": "warn",
      "@typescript-eslint/no-require-imports": [
        "error",
        {
          allow: [
            "\\.png$",
            "\\.jpg$",
            "\\.jpeg$",
            "\\.gif$",
            "\\.svg",
            "\\.webp$"
          ]
        }
      ],
      "@typescript-eslint/array-type": [
        "error",
        {
          default: "generic"
        }
      ],
      "@typescript-eslint/await-thenable": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/restrict-plus-operands": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "@typescript-eslint/strict-boolean-expressions": [
        "warn",
        {
          allowNullableBoolean: true,
          allowNullableString: true
        }
      ],

      // REACT
      "react/jsx-uses-react": "off",
      "react/prop-types": "off",
      "react/jsx-key": "error",
      "react/jsx-no-constructed-context-values": "error",
      // It could highlight performance issues,
      // with some noise on trivial cases
      "react/no-unstable-nested-components": "off",
      // REACT NATIVE
      "react-native/no-inline-styles": "off",

      // FUNCTIONAL PROGRAMMING
      "functional/immutable-data": [
        "error",
        {
          // TODO: Remove this once we migrate to newer versions of `react-navigation`
          ignoreAccessorPattern: [
            "navigation.**",
            "navigate.**",
            "StackActions.**"
          ],
          // Caches and memoization rely on mutable Map/Set
          ignoreMapsAndSets: true,
          overrides: [
            {
              specifiers: {
                from: "package",
                package: "@types/react",
                pattern: "RefObject"
              },
              disable: true
            },
            {
              specifiers: {
                from: "package",
                package: "react-native-reanimated",
                pattern: "SharedValue"
              },
              disable: true
            }
          ]
        }
      ],

      // INTERNATIONALISATION
      "i18next/no-literal-string": [
        "error",
        {
          mode: "jsx-only",

          "jsx-attributes": {
            include: [
              "accessibilityLabel",
              "accessibilityHint",
              "placeholder",
              "title",
              "alt",
              // Text-bearing props
              "actions",
              "label",
              "description",
              "text",
              "errorMessage",
              "value",
              "subtitle",
              "content",
              "message",
              // Props whose object value nests text in `componentProps`
              "endElement",
              "startElement",
              "topElement",
              "headerAction",
              "firstAction",
              "secondaryAction",
              "startAction",
              "endAction",
              "scrollViewAction",
              "footerActionProps"
            ],
            exclude: []
          },

          "jsx-components": {
            include: [],
            exclude: ["Trans"]
          },

          // Options replace the plugin defaults, so the default excludes are
          // respelled here: patterns full-match with a leading dot allowed, so
          // `t` is what exempts `I18n.t(...)` arguments.
          callees: {
            exclude: [
              "i18n(ext)?",
              "t",
              "require",
              "addEventListener",
              "removeEventListener",
              "postMessage",
              "getElementById",
              "dispatch",
              "commit",
              "includes",
              "indexOf",
              "endsWith",
              "startsWith",
              "format"
            ]
          },

          words: {
            exclude: ["\\s+", "[0-9!-/:-@\\[-`{-~]+", "[•·]+", "."]
          },

          "object-properties": {
            include: [],
            exclude: ["testID"]
          }
        }
      ],

      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "i18n-js",
              message:
                'Importing I18n from "i18n-js" is not allowed. Import it from "ts/i18n.ts" instead.'
            },
            {
              name: "@pagopa/ts-commons",
              importNames: ["pot"],
              message:
                'Importing { pot } from "@pagopa/ts-commons" is not allowed. Use \'import * as pot from "@pagopa/ts-commons/lib/pot"\' instead.'
            },
            {
              name: "redux-saga/effects",
              message:
                'Importing from "redux-saga/effects" is not allowed. Use "typed-redux-saga/macro" instead for type-safe saga effects.'
            }
          ]
        }
      ],

      // A single import name lets the i18n rules above, which match `I18n.t`, see every call
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "ImportDeclaration[source.value='i18next'] > :matches(ImportDefaultSpecifier, ImportNamespaceSpecifier)[local.name!='I18n']",
          message: 'Import i18next as `I18n`: import I18n from "i18next".'
        }
      ],

      // Run by oxlint; also off here for configs without the eslint-plugin-oxlint spread
      "dot-notation": "off",
      "handle-callback-err": "off",
      "no-implied-eval": "off",
      "no-mixed-requires": "off",
      "no-new-object": "off",
      "no-new-require": "off",
      "no-path-concat": "off",
      "react/no-did-update-set-state": "off",
      "@react-native/no-deep-imports": "off",
      // tsc already rejects octal literals; also enabled by `js.configs.recommended`
      "no-octal": "off"
    },

    settings: {
      react: {
        version: "detect"
      }
    }
  },
  {
    files: ["**/*.test.{ts,tsx}", "**/{__tests__,__mocks__}/**/*.{ts,tsx}"],

    rules: {
      "@typescript-eslint/no-shadow": "off",
      "@typescript-eslint/no-require-imports": "off",
      "i18next/no-literal-string": "off",
      "no-restricted-imports": "off",
      "react/jsx-no-constructed-context-values": "off"
    }
  },
  {
    // Browser helpers speaking the Expo dev tools protocol.
    files: ["libs/expo-xstate-inspector/web/src/**/*.{ts,tsx}"],

    rules: {
      "functional/immutable-data": "off",
      "i18next/no-literal-string": "off",
      "no-underscore-dangle": "off"
    }
  },
  {
    // Dev-only screens: the Design System showcase, playgrounds, debug tools
    files: [
      "**/{design-system,playgrounds,devMode,debug,__mocks__}/**/*.{ts,tsx}"
    ],

    rules: {
      "i18next/no-literal-string": "off"
    }
  },
  {
    files: ["**/locales/it/index.json"],
    languageOptions: {
      parser: jsonParser
    },
    plugins: {
      "@io-app": {
        rules: { "i18n-no-unused-keys": noUnusedI18nKeysRule }
      }
    },
    rules: {
      // Checked without cache by the `lint-locales` script
      "@io-app/i18n-no-unused-keys": "error"
    }
  }
]);
