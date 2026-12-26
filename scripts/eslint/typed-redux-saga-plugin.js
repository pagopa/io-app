"use strict";

// Entry point for oxlint's `jsPlugins`
module.exports = {
  meta: { name: "typed-redux-saga" },
  rules: {
    "delegate-effects": require("./delegate-effects.js")
  }
};
