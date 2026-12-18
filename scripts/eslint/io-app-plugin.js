"use strict";

// Entry point for oxlint's `jsPlugins`
module.exports = {
  meta: { name: "@io-app" },
  rules: {
    "i18n-no-dynamic-keys": require("./no-dynamic-i18n-keys.js"),
    "no-fp-ts": require("./no-fp-ts.js"),
    "no-hardcoded-colors": require("./no-hardcoded-colors.js")
  }
};
