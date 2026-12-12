/**
 * ESLint rule that requires i18next's default or namespace import to be named
 * `I18n`.
 *
 * A single import name lets the rules that match `I18n.t` calls
 * (`i18n-no-dynamic-keys`, `i18n-no-unused-keys`) see every translation call.
 */

"use strict";

const EXPECTED_NAME = "I18n";

/** @type {import("eslint").Rule.RuleModule} */
module.exports = {
  meta: {
    type: "problem",
    docs: {
      description: `Require importing i18next as \`${EXPECTED_NAME}\``
    },
    messages: {
      rename: `Import i18next as \`${EXPECTED_NAME}\`: import ${EXPECTED_NAME} from "i18next".`
    },
    schema: []
  },

  create(context) {
    return {
      ImportDeclaration(node) {
        if (node.source.value !== "i18next") {
          return;
        }
        for (const specifier of node.specifiers) {
          const isDefaultOrNamespace =
            specifier.type === "ImportDefaultSpecifier" ||
            specifier.type === "ImportNamespaceSpecifier";
          if (isDefaultOrNamespace && specifier.local.name !== EXPECTED_NAME) {
            context.report({ node: specifier, messageId: "rename" });
          }
        }
      }
    };
  }
};
