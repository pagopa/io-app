jest.mock("@io-app/expo-crypto", () => ({
  ...jest.requireActual("../../libs/expo-crypto/Crypto.types"),
  generate: jest.fn(),
  getPublicKey: jest.fn(),
  getPublicKeyFixed: jest.fn(),
  deleteKey: jest.fn(),
  sign: jest.fn(),
  isKeyStrongboxBacked: jest.fn(),
  verifyCertificateChain: jest.fn()
}));

/* eslint-disable @typescript-eslint/no-var-requires */
/* globals jest, require, global */
/** Set up of the testing environment */

import mockAsyncStorage from "@react-native-async-storage/async-storage/jest/async-storage-mock";
import * as mockClipboard from "expo-clipboard/mocks/ExpoClipboard.ts";
import nodeFetch from "node-fetch";
import { NativeModules, AccessibilityInfo, AppState } from "react-native";
import mockZendesk from "./ts/__mocks__/io-react-native-zendesk.ts";
import "./ts/i18n.ts";

const mockRNQRGenerator = {
  default: {
    detect: jest.fn().mockResolvedValue(null),
    generate: jest.fn().mockResolvedValue({
      uri: "mock-qr-uri"
    })
  }
};

import "react-native-get-random-values";
require("@shopify/flash-list/jestSetup");
jest.mock("rn-qr-generator", () => mockRNQRGenerator);
jest.mock("expo-screen-capture", () => ({}));
jest.mock("expo-image-picker", () => ({
  launchImageLibraryAsync: jest
    .fn()
    .mockResolvedValue({ canceled: true, assets: null })
}));
jest.mock("expo-background-task", () => ({
  BackgroundTaskStatus: { Available: 2, Restricted: 1 },
  BackgroundTaskResult: { Success: 1, Failed: 2 },
  getStatusAsync: jest.fn().mockResolvedValue(2),
  registerTaskAsync: jest.fn().mockResolvedValue(undefined),
  unregisterTaskAsync: jest.fn().mockResolvedValue(undefined),
  triggerTaskWorkerForTestingAsync: jest.fn().mockResolvedValue(undefined),
  addExpirationListener: jest.fn(() => ({ remove: jest.fn() }))
}));
jest.mock("expo-task-manager", () => ({
  defineTask: jest.fn(),
  isTaskRegisteredAsync: jest.fn().mockResolvedValue(false)
}));
jest.mock("react-native-pulsar", () =>
  require("react-native-pulsar/jest-mock")
);

// eslint-disable-next-line functional/immutable-data
global.CanvasKit = {
  MakeCanvas: jest.fn(),
  MakeImage: jest.fn(),
  MakePicture: jest.fn(),
  MakePath: jest.fn(),
  MakePaint: jest.fn(),
  MakeMatrix: jest.fn(),
  MakeColor: jest.fn(),
  MakeFont: jest.fn(),
  MakeTypeface: jest.fn(),
  MakeTextBlob: jest.fn(),
  MakeVertices: jest.fn(),
  MakeShader: jest.fn(),
  MakeImageFilter: jest.fn(),
  MakeColorFilter: jest.fn(),
  MakeBlendMode: jest.fn(),
  MakeRuntimeEffect: jest.fn(),
  MakeSkottieAnimation: jest.fn(() => ({
    fps: jest.fn(() => 30),
    duration: jest.fn(() => 1)
  })),
  MakeManagedAnimation: jest.fn(() => ({
    fps: jest.fn(() => 30),
    duration: jest.fn(() => 1)
  }))
};

jest.mock("react-native-quick-crypto", () => ({}));
jest.mock("@io-app/expo-zendesk", () => mockZendesk);
jest.mock("@react-native-async-storage/async-storage", () => mockAsyncStorage);
jest.mock("expo-notifications", () => ({}));
jest.mock("expo-document-picker", () => ({
  getDocumentAsync: jest.fn()
}));
jest.mock("@react-native-cookies/cookies", () => jest.fn());
jest.mock("expo-sharing", () => ({ shareAsync: jest.fn() }));
jest.mock("expo-clipboard", () => mockClipboard);
jest.mock("expo-calendar", () => ({
  EntityTypes: { EVENT: "event", REMINDER: "reminder" },
  getCalendarsAsync: jest.fn().mockResolvedValue([]),
  getEventsAsync: jest.fn().mockResolvedValue([])
}));
jest.mock("expo-brightness", () => ({
  getBrightnessAsync: jest.fn().mockResolvedValue(0),
  setBrightnessAsync: jest.fn().mockResolvedValue(undefined)
}));
jest.mock("expo-device", () => ({
  modelName: "",
  osVersion: "",
  deviceType: "",
  DeviceType: {
    TABLET: 0
  }
}));
jest.mock("expo-application", () => ({
  nativeApplicationVersion: "",
  nativeBuildVersion: ""
}));
jest.mock("@io-app/expo-navigation-bar-manager", () => ({
  setNavigationBarColor: jest.fn().mockResolvedValue(true)
}));

// Mock DeviceInfo for version checks
jest.mock("@io-app/expo-device-internal", () => ({
  getUniqueIdSync: jest.fn(() => "SOME-UNIQUE-ID"),
  isDisplayZoomed: jest.fn(() => false),
  isHapticFeedbackEnabled: jest.fn(() => true)
}));

jest.mock("expo-store-review", () => ({
  isAvailableAsync: jest.fn().mockResolvedValue(true),
  requestReview: jest.fn().mockResolvedValue(undefined)
}));

jest.mock("expo-web-browser", () => ({
  openAuthSessionAsync: jest
    .fn()
    .mockResolvedValue(Promise.resolve({ type: "opened" }))
}));

jest.mock("expo-linear-gradient", () => ({
  LinearGradient: "LinearGradient"
}));

jest.mock("@io-app/expo-pdf-high-res-generator", () => ({
  generatePdfHighResImages: jest.fn().mockResolvedValue([])
}));

jest.mock("@io-app/expo-nfc-antenna-info", () => ({
  getNfcAntennaInfo: jest.fn(),
  getNfcAntennaPosition: jest
    .fn()
    .mockResolvedValue({ position: "top", confidence: "low" }),
  isHceSupported: jest.fn()
}));

jest.mock("../../libs/design-system/src/native/switchAccess", () => ({
  isSwitchAccessEnabled: () => Promise.resolve(false)
}));

jest.mock("@io-app/login-utils", () => ({
  getRedirects: jest.fn()
}));

jest.mock("@io-app/expo-http-client/src/ExpoHttpClientModule", () => ({
  __esModule: true,
  default: {
    cancelAllRunningRequests: jest.fn().mockResolvedValue(undefined),
    cancelRequestWithId: jest.fn().mockResolvedValue(undefined),
    deallocate: jest.fn().mockResolvedValue(undefined),
    nativeRequest: jest.fn().mockResolvedValue({
      type: "success",
      status: 200,
      body: "",
      headers: {}
    }),
    removeAllCookiesForDomain: jest.fn().mockResolvedValue(undefined),
    setCookieForDomain: jest.fn().mockResolvedValue(undefined)
  }
}));

/* `@expo/ui` renders SwiftUI views, which cannot run under the Jest environment.
   The `react-native` preset resolves the `.ios` implementations by default, so
   every platform-branched component would otherwise pull in the native views. */
jest.mock("@expo/ui/swift-ui", () => ({
  Host: "Host",
  Text: "Text"
}));

jest.mock("@expo/ui/swift-ui/modifiers", () => ({
  Animation: { spring: jest.fn(() => ({})) },
  accessibilityLabel: jest.fn(() => ({})),
  animation: jest.fn(() => ({})),
  contentTransition: jest.fn(() => ({})),
  fixedSize: jest.fn(() => ({})),
  font: jest.fn(() => ({})),
  foregroundStyle: jest.fn(() => ({})),
  frame: jest.fn(() => ({})),
  monospacedDigit: jest.fn(() => ({}))
}));

jest.mock("expo-local-authentication", () => ({
  AuthenticationType: {
    FINGERPRINT: 1,
    FACIAL_RECOGNITION: 2,
    IRIS: 3
  },
  supportedAuthenticationTypesAsync: jest
    .fn()
    .mockResolvedValue(Promise.resolve([])),
  authenticateAsync: jest
    .fn()
    .mockResolvedValue(Promise.resolve({ success: true })),
  cancelAuthenticate: jest.fn().mockResolvedValue(Promise.resolve())
}));
// Mock react-native-worklets before reanimated setup
// See: https://docs.swmansion.com/react-native-worklets/docs/guides/testing/
jest.mock("react-native-worklets", () =>
  require("react-native-worklets/lib/module/mock")
);

// Setup react-native-reanimated for testing (v4.x)
// See: https://docs.swmansion.com/react-native-reanimated/docs/guides/testing/
const { setUpTests } = require("react-native-reanimated");
setUpTests();

jest.mock("react-native-blob-util", () => ({
  DocumentDir: () => jest.fn(),
  polyfill: () => jest.fn()
}));

// eslint-disable-next-line functional/immutable-data
NativeModules.PlatformConstants = NativeModules.PlatformConstants || {
  forceTouchAvailable: false
};

// node-fetch is required instead of native fetch because @pagopa/ts-commons
// abort error handling checks reason.type === "aborted" (node-fetch's shape),
// which differs from native fetch's DOMException with name === "AbortError"
// eslint-disable-next-line functional/immutable-data
global.fetch = nodeFetch;

// eslint-disable-next-line no-underscore-dangle, functional/immutable-data
global.__reanimatedWorkletInit = () => jest.fn();

jest.mock("@gorhom/bottom-sheet", () => {
  const rn = require("react-native");

  return {
    __esModule: true,
    BottomSheetModal: rn.Modal,
    BottomSheetScrollView: rn.ScrollView,
    TouchableWithoutFeedback: rn.TouchableWithoutFeedback,
    useBottomSheetModal: () => ({
      dismissAll: jest.fn()
    }),
    namedExport: {
      ...require("react-native-reanimated/mock"),
      ...jest.requireActual("@gorhom/bottom-sheet")
    }
  };
});

jest.mock("@io-app/design-system", () => {
  const actual = jest.requireActual("@io-app/design-system");
  const React = require("react");
  const { Text } = require("react-native");
  return {
    ...actual,
    IoMarkdown: ({ content }) => React.createElement(Text, null, content),
    IoMarkdownLite: ({ content }) => React.createElement(Text, null, content)
  };
});

jest.mock("react-native-pdf", () => jest.fn());

jest.mock("react-native-permissions", () =>
  require("react-native-permissions/mock")
);

jest.mock("react-native", () => {
  const RN = jest.requireActual("react-native"); // use original implementation, which comes with mocks out of the box

  // eslint-disable-next-line functional/immutable-data
  RN.NativeModules.JailMonkey = jest.requireActual("jail-monkey");

  return RN;
});

/*
 * Turbo modules mocks.
 */

jest.mock("react-native/Libraries/TurboModule/TurboModuleRegistry", () => {
  const turboModuleRegistry = jest.requireActual(
    "react-native/Libraries/TurboModule/TurboModuleRegistry"
  );
  return {
    ...turboModuleRegistry,
    getEnforcing: name => {
      // List of TurboModules libraries to mock.
      const modulesToMock = [
        "RNDocumentPicker",
        "RNCWebViewModule",
        "AppState"
      ];
      if (modulesToMock.includes(name)) {
        return null;
      }
      return turboModuleRegistry.getEnforcing(name);
    }
  };
});

jest.mock(
  "react-native/Libraries/Components/AccessibilityInfo/AccessibilityInfo",
  () => {
    const accessibilityInfo = jest.requireActual(
      "react-native/Libraries/Components/AccessibilityInfo/AccessibilityInfo"
    );

    return {
      ...accessibilityInfo,
      addEventListener: () => ({
        remove: jest.fn()
      })
    };
  }
);
jest
  .spyOn(AppState, "addEventListener")
  .mockImplementation(() => ({ remove: jest.fn() }));

jest.mock("mixpanel-react-native", () => ({
  __esModule: true,
  default: () => jest.fn(),
  Mixpanel: jest.fn(() => ({
    init: jest.fn()
  }))
}));

// eslint-disable-next-line functional/immutable-data
NativeModules.CameraView = {
  getConstants: jest.fn()
};

jest.mock("react-native-vision-camera", () => ({
  useCodeScanner: jest.fn(() => ({
    codeTypes: ["qr", "data-matrix"],
    onCodeScanned: jest.fn()
  }))
}));

jest
  .spyOn(AccessibilityInfo, "isBoldTextEnabled")
  .mockImplementation(() => Promise.resolve(false));

// Plain function (not a jest mock) so it survives `resetAllMocks` and
// `restoreAllMocks`: the patched stack `CardContainer` calls it on every mount.
// eslint-disable-next-line functional/immutable-data
AccessibilityInfo.isScreenReaderEnabled = () => Promise.resolve(false);

/** NefInfo's `fetch` method mock */
jest.mock("@react-native-community/netinfo", () => ({
  fetch: jest.fn().mockResolvedValue({ isConnected: true })
}));

// eslint-disable-next-line functional/immutable-data
window.navigator = {};
jest.mock("reactotron-react-native", () => ({
  configure: jest.fn().mockReturnThis(),
  setAsyncStorageHandler: jest.fn().mockReturnThis(),
  useReactNative: jest.fn().mockReturnThis(),
  use: jest.fn().mockReturnThis(),
  connect: jest.fn().mockReturnThis(),
  onCustomCommand: jest.fn()
}));

jest.mock("uuid", () => ({
  v4: () => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789".split("");
    return Array.from({ length: 36 })
      .map((_, i) =>
        i === 8 || i === 13 || i === 18 || i === 23
          ? "-"
          : chars[Math.floor(Math.random() * chars.length)]
      )
      .join("");
  }
}));

jest.mock("react-native-ble-plx", () => ({
  BleManager: jest.fn().mockImplementation(() => ({
    state: jest.fn().mockResolvedValue("PoweredOn")
  })),
  State: {
    Unknown: "Unknown",
    Resetting: "Resetting",
    Unsupported: "Unsupported",
    Unauthorized: "Unauthorized",
    PoweredOff: "PoweredOff",
    PoweredOn: "PoweredOn"
  }
}));

jest.mock("@pagopa/io-react-native-iso18013", () => ({
  CBOR: {
    decodeIssuerSigned: jest.fn(() => Promise.resolve("test"))
  },
  COSE: {
    verify: jest.fn(() => Promise.resolve(true))
  }
}));

jest.mock("@io-app/expo-cie", () => ({
  isNfcError: jest.requireActual("@io-app/expo-cie/src/manager/utils")
    .isNfcError,
  CieManager: {
    addListener: jest.fn(() => jest.fn()),
    removeAllListeners: jest.fn(),
    setAlertMessage: jest.fn(),
    setCurrentAlertMessage: jest.fn(),
    setCustomIdpUrl: jest.fn(),
    startReading: jest.fn(),
    stopReading: jest.fn(() => Promise.resolve())
  },
  CieUtils: {
    isCieAuthenticationSupported: jest.fn(() => Promise.resolve(true)),
    isNfcEnabled: jest.fn(() => Promise.resolve(true)),
    openNfcSettings: jest.fn(() => Promise.resolve(true))
  },
  CieLogger: {
    setLogMode: jest.fn()
  }
}));

jest.mock("react-native-keyboard-controller", () =>
  require("react-native-keyboard-controller/jest")
);
jest.mock("@pagopa/io-react-native-iso18013", () => ({
  ISO18013_5: {
    ErrorCode: {
      CBOR_DECODING: 11,
      SESSION_ENCRYPTION: 10,
      SESSION_TERMINATED: 20
    },
    addListener: jest.fn(),
    startEngagement: jest.fn(),
    close: jest.fn(),
    generateResponse: jest.fn(),
    sendErrorResponse: jest.fn(),
    sendResponse: jest.fn(),
    parseVerifierRequest: jest.fn()
  },
  ISO18013_7: {},
  CBOR: {},
  COSE: {}
}));

jest.mock("@io-app/expo-xstate-inspector", () => ({ inspect: undefined }));
