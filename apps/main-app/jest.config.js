module.exports = {
  preset: "@react-native/jest-preset",
  resolver: "<rootDir>/../../scripts/jest/resolveReactNative.js",
  // Cap concurrency and recycle workers to keep RAM bounded.
  maxWorkers: "50%",
  // Above the per-worker baseline so only bloated workers recycle.
  workerIdleMemoryLimit: "2.5GB",
  transform: {
    "\\.[jt]sx?$": "babel-jest",
    "\\.mjs$": "babel-jest"
  },
  transformIgnorePatterns: [
    "node_modules/(?!(jest-)?@react-native|react-native|react-navigation|@react-navigation|react-navigation-redux-helpers|jsbarcode|@pagopa/react-native-cie|jail-monkey|@react-native-community/art|@shopify/react-native-skia|lottie-react-native|@codler|remark|unified|bail|is-plain-obj|trough|vfile|unist-util-stringify-position|mdast-util-from-markdown|mdast-util-to-string|micromark|parse-entities|character-entities|mdast-util-to-markdown|zwitch|longest-streak|@pagopa/io-react-native-zendesk|rn-qr-generator|mixpanel-react-native|@io-app/design-system|@io-app/expo-device-internal|uuid|decode-named-character-reference|mdast-util-phrasing|unist-util-is|@pagopa/io-react-native-wallet|@io-app/expo-cie|@shopify/flash-list|@pagopa/io-react-native-login-utils|@pagopa/io-react-native-http-client|@io-app/expo-http-client|@pagopa/io-react-native-iso18013|@openid4vc|@owf|@noble|dcql|@swmansion/react-native-bottom-sheet|expo-clipboard|expo-calendar|expo-sharing|expo-brightness|expo-web-browser|expo-modules-core|expo-image-picker|expo-local-authentication|expo-linear-gradient|expo-store-review|@react-native-async-storage/async-storage|@io-app/login-utils|@react-native-cookies/cookies|@gorhom/bottom-sheet|react-native-reanimated|react-native-gesture-handler|@shopify/react-native-skia|@shopify/react-native-skia/lib/module/ShaderBuilder/ShaderBuilder.js|get-port|milliparsec)"
  ],
  moduleNameMapper: {
    "\\.svg": "<rootDir>/ts/__mocks__/svgMock.js",
    "^@io-app/design-system$":
      "<rootDir>/../../libs/design-system/src/index.tsx",
    "^expo-file-system$": "<rootDir>/ts/__mocks__/expo-file-system.js"
  },
  setupFiles: [
    "./jestSetup.js",
    "../../node_modules/react-native-gesture-handler/jestSetup.js",
    "../../node_modules/@shopify/react-native-skia/jestSetup.js"
  ],
  globalSetup: "./jestGlobalSetup.js",
  setupFilesAfterEnv: ["./jestAfterEnvSetup.js"],
  collectCoverage: true,
  coverageReporters: ["lcov", "text"],
  coveragePathIgnorePatterns: [
    "<rootDir>/ts/@types/",
    "<rootDir>/ts/features/design-system/",
    "<rootDir>/ts/features/.*/playgrounds/",
    "<rootDir>/ts/features/settings/devMode/"
  ]
};
