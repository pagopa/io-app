import { defineConfig, globalIgnores } from "eslint/config";
import { fixupConfigRules, fixupPluginRules } from "@eslint/compat";
import { FlatCompat } from "@eslint/eslintrc";
import { fileURLToPath } from "url";
import { dirname } from "path";
import tseslint from "typescript-eslint";
import importPlugin from "eslint-plugin-import";
import functional from "eslint-plugin-functional";
import sonarjs from "eslint-plugin-sonarjs";
import i18Next from "eslint-plugin-i18next";
import js from "@eslint/js";
import delegateEffectsRule from "./scripts/eslint/delegate-effects.js";
import noDynamicI18nKeysRule from "./scripts/eslint/no-dynamic-i18n-keys.js";
import noUnusedI18nKeysRule from "./scripts/eslint/no-unused-i18n-keys.js";
import noFpTsRule from "./scripts/eslint/no-fp-ts.js";
import noHardcodedColorsRule from "./scripts/eslint/no-hardcoded-colors.js";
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

// @typescript-eslint is registered by typescript-eslint below, and jest rules
// run in oxlint (@pagopa/oxlint-config). Strip both plugins — and jest's
// now-orphaned rules, which the RN config applies globally — to avoid
// "Cannot redefine plugin" errors.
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
      ([rule]) => !rule.startsWith("jest/")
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
      ...reactNativeSanitizedConfig,
      ...fixupConfigRules(compat.extends("plugin:react-native-a11y/all"))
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
      // `import` plugin is retained for `import/no-extraneous-dependencies`;
      // import ordering is handled by `perfectionist/sort-imports`.
      import: importPlugin,
      functional,
      sonarjs,
      i18next: fixupPluginRules(i18Next),
      "@io-app": {
        rules: {
          "i18n-no-dynamic-keys": noDynamicI18nKeysRule,
          "no-fp-ts": noFpTsRule,
          "no-hardcoded-colors": noHardcodedColorsRule
        }
      },
      "typed-redux-saga": { rules: { "delegate-effects": delegateEffectsRule } }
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
      "one-var": ["error", "never"],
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
      "@typescript-eslint/dot-notation": "error",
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
      // Less relevant rule with contemporary React with hooks
      "react/jsx-no-bind": [
        "error",
        {
          allowArrowFunctions: true
        }
      ],
      // It could highlight performance issues,
      // with some noise on trivial cases
      "react/no-unstable-nested-components": "off",
      // REACT NATIVE
      "react-native/no-unused-styles": "error",
      "react-native/no-inline-styles": "off",
      "react-native/no-color-literals": "error",
      "react-native/no-single-element-style-arrays": "error",

      // ACCESSIBILITY
      "react-native-a11y/has-accessibility-hint": "off",

      // SONAR
      "sonarjs/no-nested-template-literals": "error",

      // FUNCTIONAL PROGRAMMING
      "functional/no-let": "error",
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

      // REDUX SAGA
      "typed-redux-saga/delegate-effects": "error",

      "import/no-extraneous-dependencies": [
        "error",
        {
          devDependencies: true,
          optionalDependencies: false,
          peerDependencies: false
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

      // Disallow dynamically-built i18n keys so unused-key detection stays reliable
      "@io-app/i18n-no-dynamic-keys": "error",

      // A single import name lets the i18n rules above, which match `I18n.t`, see every call
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "ImportDeclaration[source.value='i18next'] > :matches(ImportDefaultSpecifier, ImportNamespaceSpecifier)[local.name!='I18n']",
          message: 'Import i18next as `I18n`: import I18n from "i18next".'
        }
      ],

      // Remove this after the migration of fp-ts is being completed and replaced by neverthrow;
      "@io-app/no-fp-ts": "warn",

      "@io-app/no-hardcoded-colors": "error"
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
      "react/jsx-no-constructed-context-values": "off",
      "@io-app/no-hardcoded-colors": "off"
    }
  },
  {
    // Color sources: generated SVG assets, third-party logos, the palettes
    files: [
      "**/src/components/{icons,pictograms}/svg/**/*.tsx",
      "**/src/components/logos/**/*.tsx",
      "**/src/core/tokens/colors/palette.ts"
    ],

    rules: {
      "@io-app/no-hardcoded-colors": "off"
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
      "i18next/no-literal-string": "off",
      "@io-app/no-hardcoded-colors": "off"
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
