import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { pipe } from "fp-ts/lib/function";
import * as O from "fp-ts/lib/Option";
import { identity } from "lodash";
import { Platform } from "react-native";

import * as appVersion from "../../../../utils/appVersion";
import { GlobalState } from "../../types";
import {
  absolutePortalLinksSelector,
  barcodesScannerConfigSelector,
  cgnFeaturedOpportunitiesSelector,
  engagementCGNDiscoveryBannerSelector,
  fimsServiceConfiguration,
  fimsServiceIdInCookieDisabledListSelector,
  fimsTrackingEnrichedUrlsSelector,
  fseDiscoveryBannerWebUrlSelector,
  generateDynamicUrlSelector,
  isAarInAppDelegationRemoteEnabledSelector,
  isAarRemoteEnabled,
  isCGNDiscoveryBannerEnabledSelector,
  isFseDiscoveryBannerDismissableSelector,
  isMessageDetailsAppVersionSupportedSelector,
  isPnAppVersionSupportedSelector,
  isPremiumMessagesOptInOutEnabledSelector,
  isSendLollipopPlaygroundEnabledSelector,
  landingScreenBannerOrderSelector,
  messageDetailsMinAppVersionSelector,
  messageSurveyBannerUriSelector,
  pnAarQRCodeRegexSelector,
  pnMessagingServiceIdSelector,
  pnPrivacyUrlsSelector,
  sendAarDelegateUrlSelector,
  sendAarInAppDelegationUrlSelector,
  sendCustomServiceCenterUrlSelector,
  sendEstimateTimelinesUrlSelector,
  sendShowAbstractSelector,
  sendVisitTheWebsiteUrlSelector
} from "../remoteConfig";

describe("remoteConfig", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  // smoke tests: valid / invalid
  const noneStore = {
    remoteConfig: O.none
  } as GlobalState;

  describe("premium messages opt-in/out selectors", () => {
    it("should return false if the remote flag is undefined", () => {
      const output = isPremiumMessagesOptInOutEnabledSelector(noneStore);
      expect(output).toBeFalsy();
    });

    it("should return false if the remote flag is false", () => {
      const customStore = {
        remoteConfig: O.some({
          premiumMessages: { opt_in_out_enabled: false }
        })
      } as GlobalState;

      const output = isPremiumMessagesOptInOutEnabledSelector(customStore);

      expect(output).toBeFalsy();
    });

    it("should return true if the remote flag is true", () => {
      const customStore = {
        remoteConfig: O.some({
          premiumMessages: { opt_in_out_enabled: true }
        })
      } as GlobalState;

      const output = isPremiumMessagesOptInOutEnabledSelector(customStore);

      expect(output).toBeTruthy();
    });
  });

  describe("barcodes scanner remote config selectors", () => {
    it("should return an all-false object if the remote flag is undefined", () => {
      const output = barcodesScannerConfigSelector(noneStore);
      expect(output.dataMatrixPosteEnabled).toBe(false);
    });

    it("should return the correct configuration", () => {
      const customStore = {
        remoteConfig: O.some({
          barcodesScanner: { dataMatrixPosteEnabled: true }
        })
      } as GlobalState;

      const output = barcodesScannerConfigSelector(customStore);

      expect(output.dataMatrixPosteEnabled).toBe(true);
    });
  });

  describe("absolutePortalLinksSelector", () => {
    it("should return fallback links if remote config is undefined", () => {
      const output = absolutePortalLinksSelector(noneStore);
      expect(output).toStrictEqual({
        io_web: "https://ioapp.it/",
        io_showcase: "https://io.italia.it/"
      });
    });

    it("should return configured links if present in remote config", () => {
      const customStore = {
        remoteConfig: O.some({
          absolutePortalLinks: {
            io_web: "https://custom.ioapp.it/",
            io_showcase: "https://custom.italia.io/"
          }
        })
      } as GlobalState;

      const output = absolutePortalLinksSelector(customStore);
      expect(output).toStrictEqual({
        io_web: "https://custom.ioapp.it/",
        io_showcase: "https://custom.italia.io/"
      });
    });
  });

  describe("generateDynamicUrlSelector", () => {
    const mockState = {
      remoteConfig: O.some({
        absolutePortalLinks: {
          io_web: "https://custom.ioapp.it/",
          io_showcase: "https://custom.italia.io/"
        }
      })
    } as GlobalState;

    it("should generate a complete URL with valid base key and path", () => {
      const output = generateDynamicUrlSelector(
        mockState,
        "io_web",
        "path/to/resource"
      );
      expect(output).toBe("https://custom.ioapp.it/path/to/resource");
    });

    it("should handle missing trailing slash in base URL", () => {
      const customState = {
        remoteConfig: O.some({
          absolutePortalLinks: {
            io_web: "https://custom.ioapp.it"
          }
        })
      } as GlobalState;

      const output = generateDynamicUrlSelector(
        customState,
        "io_web",
        "another/path"
      );
      expect(output).toBe("https://custom.ioapp.it/another/path");
    });

    it("should return the base key as fallback if an error occurs", () => {
      const output = generateDynamicUrlSelector(noneStore, "io_web", "path");
      expect(output).toBe("https://ioapp.it/path");
    });
  });

  describe("message details min app version selectors", () => {
    const stateWithMinAppVersion = (ios: string, android = ios) =>
      ({
        remoteConfig: O.some({
          messageDetails: {
            min_app_version: {
              android,
              ios
            }
          }
        })
      }) as GlobalState;

    test.each([
      { name: "ios", minimum: "2.0.0.0", supported: false },
      { name: "android", minimum: "1.0.0.0", supported: true }
    ] as const)(
      "uses the $name minimum when platform versions differ",
      ({ name, minimum, supported }) => {
        jest
          .spyOn(Platform, "select")
          .mockImplementation(options => options[name]);
        jest.spyOn(appVersion, "getAppVersion").mockReturnValue("1.0.0.0");
        const state = stateWithMinAppVersion("2.0.0.0", "1.0.0.0");
        expect(messageDetailsMinAppVersionSelector(state)).toBe(minimum);
        expect(isMessageDetailsAppVersionSupportedSelector(state)).toBe(
          supported
        );
      }
    );

    test.each([
      { name: "the remote config is not loaded", state: noneStore },
      {
        name: "the messageDetails field is missing",
        state: { remoteConfig: O.some({}) } as GlobalState
      }
    ])("should support the app version when $name", ({ state }) => {
      expect(messageDetailsMinAppVersionSelector(state)).toBe("-");
      expect(isMessageDetailsAppVersionSupportedSelector(state)).toBe(true);
    });

    test.each([
      { minAppVersion: "2.0.0.0", expected: false },
      { minAppVersion: "1.0.0.0", expected: true },
      { minAppVersion: "0.5.0.0", expected: true },
      { minAppVersion: "0", expected: true }
    ])(
      "should return $expected when min_app_version is $minAppVersion and the app version is 1.0.0.0",
      ({ minAppVersion, expected }) => {
        jest
          .spyOn(appVersion, "getAppVersion")
          .mockImplementation(() => "1.0.0.0");
        const state = stateWithMinAppVersion(minAppVersion);
        expect(messageDetailsMinAppVersionSelector(state)).toBe(minAppVersion);
        expect(isMessageDetailsAppVersionSupportedSelector(state)).toBe(
          expected
        );
      }
    );
  });

  describe("isPnAppVersionSupportedSelector", () => {
    it("should return false, when 'backendStatus' is O.none", () => {
      const state = {
        remoteConfig: O.none
      } as GlobalState;
      const isSupported = isPnAppVersionSupportedSelector(state);
      expect(isSupported).toBe(false);
    });
    it("should return false, when min_app_version is greater than `getAppVersion`", () => {
      const state = {
        remoteConfig: O.some({
          pn: {
            min_app_version: {
              android: "2.0.0.0",
              ios: "2.0.0.0"
            }
          }
        })
      } as GlobalState;
      jest
        .spyOn(appVersion, "getAppVersion")
        .mockImplementation(() => "1.0.0.0");
      const isSupported = isPnAppVersionSupportedSelector(state);
      expect(isSupported).toBe(false);
    });
    it("should return true, when min_app_version is equal to `getAppVersion`", () => {
      const state = {
        remoteConfig: O.some({
          pn: {
            min_app_version: {
              android: "2.0.0.0",
              ios: "2.0.0.0"
            }
          }
        })
      } as GlobalState;
      jest
        .spyOn(appVersion, "getAppVersion")
        .mockImplementation(() => "2.0.0.0");
      const isSupported = isPnAppVersionSupportedSelector(state);
      expect(isSupported).toBe(true);
    });
    it("should return true, when min_app_version is less than `getAppVersion`", () => {
      const state = {
        remoteConfig: O.some({
          pn: {
            min_app_version: {
              android: "2.0.0.0",
              ios: "2.0.0.0"
            }
          }
        })
      } as GlobalState;
      jest
        .spyOn(appVersion, "getAppVersion")
        .mockImplementation(() => "3.0.0.0");
      const isSupported = isPnAppVersionSupportedSelector(state);
      expect(isSupported).toBe(true);
    });
  });
  describe("landingScreenBannerOrderSelector", () => {
    const getMock = (priority_order: Array<string> | undefined) =>
      ({
        remoteConfig: O.some({
          landing_banners: {
            priority_order
          }
        })
      }) as GlobalState;

    const some_priorityOrder = ["id1", "id2", "id3"];
    const customNoneStore = {
      remoteConfig: O.none
    } as GlobalState;
    const undefinedLandingBannersStore = {
      remoteConfig: O.some({})
    } as GlobalState;
    const testCases = [
      {
        selectorInput: getMock(some_priorityOrder),
        expected: some_priorityOrder
      },
      {
        selectorInput: getMock(undefined),
        expected: []
      },
      {
        selectorInput: getMock([]),
        expected: []
      },
      {
        selectorInput: customNoneStore,
        expected: []
      },
      {
        selectorInput: undefinedLandingBannersStore,
        expected: []
      }
    ];

    for (const testCase of testCases) {
      it(`should return [${testCase.expected}] for ${JSON.stringify(
        pipe(
          testCase.selectorInput.remoteConfig,
          O.fold(() => testCase.selectorInput.remoteConfig._tag, identity)
        )
      )}`, () => {
        const output = landingScreenBannerOrderSelector(testCase.selectorInput);
        expect(output).toStrictEqual(testCase.expected);
      });
    }
  });

  describe("fimsServiceConfiguration", () => {
    it("should retrieve configuration for matching id", () => {
      const configurationId = "aConfId";
      const organizationFiscalCode = "12345678901";
      const organizationName = "Organization name";
      const serviceId = "01JMHVSD7JGCNJF36TX0JM0JF3" as ServiceId;
      const serviceName = "Service name";
      const state = {
        remoteConfig: O.some({
          fims: {
            services: [
              {
                configuration_id: configurationId,
                service_id: serviceId,
                organization_fiscal_code: organizationFiscalCode,
                organization_name: "Organization name",
                service_name: "Service name"
              }
            ]
          }
        })
      } as GlobalState;
      const serviceConfiguration = fimsServiceConfiguration(
        state,
        configurationId
      );
      expect(serviceConfiguration).toEqual({
        configuration_id: configurationId,
        service_id: serviceId,
        organization_fiscal_code: organizationFiscalCode,
        organization_name: organizationName,
        service_name: serviceName
      });
    });
    it("should return 'undefined' for unmatching id", () => {
      const state = {
        remoteConfig: O.some({
          fims: {
            services: [
              {
                configuration_id: "aConfId",
                service_id: "01JMHVSD7JGCNJF36TX0JM0JF3",
                organization_fiscal_code: "12345678901",
                organization_name: "Organization name",
                service_name: "Service name"
              }
            ]
          }
        })
      } as GlobalState;
      const serviceConfiguration = fimsServiceConfiguration(
        state,
        "unmatchingConfId"
      );
      expect(serviceConfiguration).toBeUndefined();
    });
  });

  describe("fimsTrackingEnrichedUrlsSelector", () => {
    it("should return the configured URL allowlist", () => {
      const trackingEnrichedUrls = ["https://trusted.test/callback"];
      const state = {
        remoteConfig: O.some({
          fims: { trackingEnrichedUrls }
        })
      } as GlobalState;

      expect(fimsTrackingEnrichedUrlsSelector(state)).toEqual(
        trackingEnrichedUrls
      );
    });

    it("should return an empty allowlist when it is not configured", () => {
      expect(fimsTrackingEnrichedUrlsSelector(noneStore)).toEqual([]);
    });

    it("should return an empty allowlist when the FIMS config is empty", () => {
      const state = {
        remoteConfig: O.some({ fims: {} })
      } as GlobalState;

      expect(fimsTrackingEnrichedUrlsSelector(state)).toEqual([]);
    });
  });

  describe("messageSurveyBannerUriSelector", () => {
    const currentAppVersion = "2.0.0.0";
    const surveyUri = "https://example.com/messages-survey";
    const enabledMinAppVersion = {
      android: "1.0.0.0",
      ios: "1.0.0.0"
    };
    const stateWithRemoteConfig = (remoteConfig: unknown) =>
      ({
        remoteConfig
      }) as GlobalState;

    it.each([
      {
        name: "remote config is unavailable",
        state: stateWithRemoteConfig(O.none),
        expected: undefined
      },
      {
        name: "banner config is missing",
        state: stateWithRemoteConfig(O.some({})),
        expected: undefined
      },
      {
        name: "app version is not supported",
        state: stateWithRemoteConfig(
          O.some({
            messages_feedback_banner: {
              feedback_uri: surveyUri,
              min_app_version: {
                android: "3.0.0.0",
                ios: "3.0.0.0"
              }
            }
          })
        ),
        expected: undefined
      },
      {
        name: "feedback URI is missing",
        state: stateWithRemoteConfig(
          O.some({
            messages_feedback_banner: {
              min_app_version: enabledMinAppVersion
            }
          })
        ),
        expected: undefined
      },
      {
        name: "banner config is enabled",
        state: stateWithRemoteConfig(
          O.some({
            messages_feedback_banner: {
              feedback_uri: surveyUri,
              min_app_version: enabledMinAppVersion
            }
          })
        ),
        expected: surveyUri
      }
    ] as ReadonlyArray<{
      expected: string | undefined;
      name: string;
      state: GlobalState;
    }>)('should return "$expected" when $name', ({ state, expected }) => {
      jest
        .spyOn(appVersion, "getAppVersion")
        .mockImplementation(() => currentAppVersion);

      expect(messageSurveyBannerUriSelector(state)).toBe(expected);
    });
  });
});

describe("pnMessageServiceIdSelector", () => {
  const someState = {
    remoteConfig: O.some({
      pn: {
        notificationServiceId: "NOTIF_SID"
      }
    })
  } as GlobalState;
  const emptyObjectState = {
    remoteConfig: O.some({
      pn: {}
    })
  } as GlobalState;
  const noneState = {
    remoteConfig: O.none
  } as GlobalState;
  const emptyStringState = {
    remoteConfig: O.some({
      pn: { notificationServiceId: "" }
    })
  } as GlobalState;
  const undefinedState = {
    remoteConfig: O.some({
      pn: { notificationServiceId: undefined }
    })
  } as GlobalState;

  const testCases = [
    {
      result: "NOTIF_SID",
      input: someState
    },
    {
      result: undefined,
      input: emptyObjectState
    },
    {
      result: "",
      input: emptyStringState
    },
    {
      result: undefined,
      input: noneState
    },
    {
      result: undefined,
      input: undefinedState
    }
  ];
  for (const { result, input } of testCases) {
    it(`should return the correct result for input : ${JSON.stringify(
      input
    )}`, () => {
      const output = pnMessagingServiceIdSelector(input);
      expect(output).toBe(result);
    });
  }
});

describe("pnPrivacyUrlsSelector", () => {
  const someTos = "someTos";
  const somePrivacy = "somePrivacy";
  const fallbackSendPrivacyUrls = {
    tos: "https://cittadini.notifichedigitali.it/termini-di-servizio",
    privacy: "https://cittadini.notifichedigitali.it/informativa-privacy"
  };

  const someState = {
    remoteConfig: O.some({
      pn: {
        privacy_url: somePrivacy,
        tos_url: someTos
      }
    })
  } as GlobalState;

  const emptyObjectState = {
    remoteConfig: O.some({
      pn: {}
    })
  } as GlobalState;

  const noneState = {
    remoteConfig: O.none
  } as GlobalState;

  const emptyStringState = {
    remoteConfig: O.some({
      pn: {
        privacy_url: "",
        tos_url: ""
      }
    })
  } as GlobalState;

  const missingTosState = {
    remoteConfig: O.some({
      pn: {
        privacy_url: somePrivacy
      }
    })
  } as GlobalState;
  const missingPrivacyState = {
    remoteConfig: O.some({
      pn: {
        tos_url: someTos
      }
    })
  } as GlobalState;

  const testCases = [
    {
      result: { privacy: somePrivacy, tos: someTos },
      input: someState
    },
    {
      result: {
        privacy: fallbackSendPrivacyUrls.privacy,
        tos: fallbackSendPrivacyUrls.tos
      },
      input: emptyObjectState
    },
    {
      result: {
        privacy: "",
        tos: ""
      },
      input: emptyStringState
    },
    {
      result: {
        privacy: fallbackSendPrivacyUrls.privacy,
        tos: fallbackSendPrivacyUrls.tos
      },
      input: noneState
    },
    {
      result: {
        privacy: somePrivacy,
        tos: fallbackSendPrivacyUrls.tos
      },
      input: missingTosState
    },
    {
      result: {
        privacy: fallbackSendPrivacyUrls.privacy,
        tos: someTos
      },
      input: missingPrivacyState
    }
  ];

  for (const { result, input } of testCases) {
    it(`should return the correct result for input remoteConfig : ${JSON.stringify(
      input.remoteConfig
    )}`, () => {
      const output = pnPrivacyUrlsSelector(input);
      expect(output).toEqual(result);
    });
  }
});

describe("fimsServiceIdInCookieDisabledListSelector", () => {
  const testServiceId = "01JMHVSD7JGCNJF36TX0JM0JF3" as ServiceId;
  const anotherServiceId = "02JMHVSD7JGCNJF36TX0JM0JF4" as ServiceId;

  it("should return false when remote config is not available", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;

    const result = fimsServiceIdInCookieDisabledListSelector(
      state,
      testServiceId
    );
    expect(result).toBe(false);
  });

  it("should return false when iOSCookieDisabledServiceIds is not available", () => {
    const state = {
      remoteConfig: O.some({
        fims: {}
      })
    } as GlobalState;

    const result = fimsServiceIdInCookieDisabledListSelector(
      state,
      testServiceId
    );
    expect(result).toBe(false);
  });

  it("should return false when serviceId is not in the disabled list", () => {
    const state = {
      remoteConfig: O.some({
        fims: {
          iOSCookieDisabledServiceIds: [anotherServiceId]
        }
      })
    } as GlobalState;

    const result = fimsServiceIdInCookieDisabledListSelector(
      state,
      testServiceId
    );
    expect(result).toBe(false);
  });

  it("should return true when serviceId is in the disabled list", () => {
    const state = {
      remoteConfig: O.some({
        fims: {
          iOSCookieDisabledServiceIds: [testServiceId]
        }
      })
    } as GlobalState;

    const result = fimsServiceIdInCookieDisabledListSelector(
      state,
      testServiceId
    );
    expect(result).toBe(true);
  });

  it("should return true when serviceId is in a list with multiple disabled services", () => {
    const state = {
      remoteConfig: O.some({
        fims: {
          iOSCookieDisabledServiceIds: [
            anotherServiceId,
            testServiceId,
            "03JMHVSD7JGCNJF36TX0JM0JF5" as ServiceId
          ]
        }
      })
    } as GlobalState;

    const result = fimsServiceIdInCookieDisabledListSelector(
      state,
      testServiceId
    );
    expect(result).toBe(true);
  });
});

describe("pnAarQRCodeRegexSelector", () => {
  it("should return undefined for 'O.none' remote config", () => {
    const state = { remoteConfig: O.none } as GlobalState;
    const aarQRCodeRegex = pnAarQRCodeRegexSelector(state);
    expect(aarQRCodeRegex).toBeUndefined();
  });
  it("should return undefined for undefined aarQRCodeRegex", () => {
    const state = {
      remoteConfig: O.some({
        pn: {}
      })
    } as GlobalState;
    const aarQRCodeRegex = pnAarQRCodeRegexSelector(state);
    expect(aarQRCodeRegex).toBeUndefined();
  });
  it("should return value stored in remoteConfig.pn.aarQRCodeRegex", () => {
    const state = {
      remoteConfig: O.some({
        pn: {
          aarQRCodeRegex: "some-regex"
        }
      })
    } as GlobalState;
    const aarQRCodeRegex = pnAarQRCodeRegexSelector(state);
    expect(aarQRCodeRegex).toBe("some-regex");
  });
});

describe("isAarRemoteEnabled", () => {
  (
    [
      [
        {
          remoteConfig: O.none
        } as GlobalState,
        false
      ],
      [
        {
          remoteConfig: O.some({})
        },
        true
      ],
      [
        {
          remoteConfig: O.some({ pn: {} })
        },
        true
      ],
      [
        {
          remoteConfig: O.some({
            pn: { aar: {} }
          })
        },
        true
      ],
      [
        {
          remoteConfig: O.some({
            pn: {
              aar: {
                min_app_version: {}
              }
            }
          })
        },
        false
      ],
      [
        {
          remoteConfig: O.some({
            pn: {
              aar: {
                min_app_version: {
                  android: "0.0.0.0",
                  ios: "0.0.0.0"
                }
              }
            }
          })
        },
        false
      ],
      [
        {
          remoteConfig: O.some({
            pn: {
              aar: {
                min_app_version: {
                  android: "1.0.0.0",
                  ios: "1.0.0.0"
                }
              }
            }
          })
        },
        true
      ],
      [
        {
          remoteConfig: O.some({
            pn: {
              aar: {
                min_app_version: {
                  android: "2.0.0.0",
                  ios: "2.0.0.0"
                }
              }
            }
          })
        },
        true
      ],
      [
        {
          remoteConfig: O.some({
            pn: {
              aar: {
                min_app_version: {
                  android: "3.0.0.0",
                  ios: "3.0.0.0"
                }
              }
            }
          })
        },
        false
      ]
    ] as ReadonlyArray<[GlobalState, boolean]>
  ).forEach(testData =>
    it(`should return '${testData[1]}' for '${JSON.stringify(
      testData[0]
    )}'`, () => {
      jest
        .spyOn(appVersion, "getAppVersion")
        .mockImplementation(() => "2.0.0.0");
      const output = isAarRemoteEnabled(testData[0]);
      expect(output).toBe(testData[1]);
    })
  );
});

describe("isAarInAppDelegationRemoteEnabledSelector", () => {
  const cases = [
    [{ remoteConfig: O.none } as GlobalState, false],
    [{ remoteConfig: O.some({}) }, true],
    [{ remoteConfig: O.some({ pn: {} }) }, true],
    [{ remoteConfig: O.some({ pn: { aar: {} } }) }, true],
    [
      { remoteConfig: O.some({ pn: { aar: { in_app_delegation: {} } } }) },
      true
    ],
    [
      {
        remoteConfig: O.some({
          pn: { aar: { in_app_delegation: { min_app_version: {} } } }
        })
      },
      false
    ],
    [
      {
        remoteConfig: O.some({
          pn: {
            aar: {
              in_app_delegation: {
                min_app_version: { ios: "0.0.0.0", android: "0.0.0.0" }
              }
            }
          }
        })
      },
      false
    ],
    [
      {
        remoteConfig: O.some({
          pn: {
            aar: {
              in_app_delegation: {
                min_app_version: { ios: "1.0.0.0", android: "1.0.0.0" }
              }
            }
          }
        })
      },
      true
    ],
    [
      {
        remoteConfig: O.some({
          pn: {
            aar: {
              in_app_delegation: {
                min_app_version: { ios: "2.0.0.0", android: "2.0.0.0" }
              }
            }
          }
        })
      },
      true
    ],
    [
      {
        remoteConfig: O.some({
          pn: {
            aar: {
              in_app_delegation: {
                min_app_version: { ios: "3.0.0.0", android: "3.0.0.0" }
              }
            }
          }
        })
      },
      false
    ]
  ] as ReadonlyArray<[GlobalState, boolean]>;

  cases.forEach(([state, expected]) => {
    it(`should return "${expected}" when remoteConfig is: ${JSON.stringify(
      state.remoteConfig
    )}`, () => {
      jest
        .spyOn(appVersion, "getAppVersion")
        .mockImplementation(() => "2.0.0.0");

      expect(isAarInAppDelegationRemoteEnabledSelector(state)).toBe(expected);
    });
  });
});

describe("sendAarDelegateUrlSelector", () => {
  const delegateUrl = "https://delegate.it";
  const fallbackSendAarDelegateUrl =
    "https://assistenza.notifichedigitali.it/hc/it/articles/32453819931537-Delegare-qualcuno-a-visualizzare-le-tue-notifiche";

  const someState = {
    remoteConfig: O.some({
      pn: {
        aar: {
          delegate_url: delegateUrl
        }
      }
    })
  } as GlobalState;

  const emptyObjectState = {
    remoteConfig: O.some({
      pn: {
        aar: {}
      }
    })
  } as GlobalState;

  const noneState = {
    remoteConfig: O.none
  } as GlobalState;

  const testCases = [
    {
      result: delegateUrl,
      input: someState
    },
    {
      result: fallbackSendAarDelegateUrl,
      input: emptyObjectState
    },
    {
      result: fallbackSendAarDelegateUrl,
      input: noneState
    }
  ];

  for (const { result, input } of testCases) {
    it(`should return '${result}' for input remoteConfig : ${JSON.stringify(
      input.remoteConfig
    )}`, () => {
      const output = sendAarDelegateUrlSelector(input);
      expect(output).toEqual(result);
    });
  }
});
describe("sendAarInAppDelegationUrlSelector", () => {
  const fallbackUrl =
    "https://assistenza.notifichedigitali.it/hc/it/articles/32453819931537-Delegare-qualcuno-a-visualizzare-le-tue-notifiche";
  const cdnUrl = "https://custom.url/toCheck";
  it.each([
    {
      title: "remoteConfig is none",
      state: { remoteConfig: O.none },
      expected: fallbackUrl
    },
    {
      title: "remoteConfig is an empty object",
      state: {
        remoteConfig: O.some({
          pn: {}
        })
      },
      expected: fallbackUrl
    },
    {
      title: "in_app_delegation is an empty object",
      state: {
        remoteConfig: O.some({
          pn: {
            aar: {
              in_app_delegation: {}
            }
          }
        })
      },
      expected: fallbackUrl
    },
    {
      title: "helpCenter_url is defined",
      state: {
        remoteConfig: O.some({
          pn: {
            aar: {
              in_app_delegation: {
                helpCenter_url: cdnUrl
              }
            }
          }
        })
      },
      expected: cdnUrl
    }
  ])(`should return the correct url when $title`, ({ state, expected }) => {
    const output = sendAarInAppDelegationUrlSelector(state as GlobalState);
    expect(output).toBe(expected);
  });
});

describe("sendShowAbstractSelector", () => {
  it("should return false if remoteConfig is not set", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;
    const output = sendShowAbstractSelector(state);
    expect(output).toBe(false);
  });
  it("should return true if pn property is not set", () => {
    const state = {
      remoteConfig: O.some({})
    } as GlobalState;
    const output = sendShowAbstractSelector(state);
    expect(output).toBe(true);
  });
  it("should return true if abstractShown property is not set", () => {
    const state = {
      remoteConfig: O.some({
        pn: {}
      })
    } as GlobalState;
    const output = sendShowAbstractSelector(state);
    expect(output).toBe(true);
  });
  [false, true].forEach(abstractShown => {
    it(`should return ${abstractShown} if abstractShown property is set to ${abstractShown}`, () => {
      const state = {
        remoteConfig: O.some({
          pn: {
            abstractShown
          }
        })
      } as GlobalState;
      const output = sendShowAbstractSelector(state);
      expect(output).toBe(abstractShown);
    });
  });
});

describe("sendCustomServiceCenterUrlSelector", () => {
  const defaultValue = "https://assistenza.notifichedigitali.it/hc";
  it("should return default value if remoteConfig is not set", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;
    const output = sendCustomServiceCenterUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if pn property is not set", () => {
    const state = {
      remoteConfig: O.some({})
    } as GlobalState;
    const output = sendCustomServiceCenterUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if customerServiceCenterUrl property is not set", () => {
    const state = {
      remoteConfig: O.some({
        pn: {}
      })
    } as GlobalState;
    const output = sendCustomServiceCenterUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if customerServiceCenterUrl property is an empty string", () => {
    const state = {
      remoteConfig: O.some({
        pn: {
          customerServiceCenterUrl: ""
        }
      })
    } as GlobalState;
    const output = sendCustomServiceCenterUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if customerServiceCenterUrl property is a whitespace string", () => {
    const state = {
      remoteConfig: O.some({
        pn: {
          customerServiceCenterUrl: "   "
        }
      })
    } as GlobalState;
    const output = sendCustomServiceCenterUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return the value of the property customerServiceCenterUrl", () => {
    const expectedOutput = "https://an.url/toCheck";
    const state = {
      remoteConfig: O.some({
        pn: {
          customerServiceCenterUrl: expectedOutput
        }
      })
    } as GlobalState;
    const output = sendCustomServiceCenterUrlSelector(state);
    expect(output).toBe(expectedOutput);
  });
  it("should return the value of the property customerServiceCenterUrl without additional leading and trailing spaces", () => {
    const expectedOutput = "https://an.url/toCheck";
    const state = {
      remoteConfig: O.some({
        pn: {
          customerServiceCenterUrl: ` ${expectedOutput} `
        }
      })
    } as GlobalState;
    const output = sendCustomServiceCenterUrlSelector(state);
    expect(output).toBe(expectedOutput);
  });
});

describe("sendEstimateTimelinesUrlSelector", () => {
  const defaultValue = "https://notifichedigitali.it/perfezionamento";
  it("should return default value if remoteConfig is not set", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;
    const output = sendEstimateTimelinesUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if pn property is not set", () => {
    const state = {
      remoteConfig: O.some({})
    } as GlobalState;
    const output = sendEstimateTimelinesUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if estimateTimelinesUrl property is not set", () => {
    const state = {
      remoteConfig: O.some({
        pn: {}
      })
    } as GlobalState;
    const output = sendEstimateTimelinesUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if estimateTimelinesUrl property is an empty string", () => {
    const state = {
      remoteConfig: O.some({
        pn: {
          estimateTimelinesUrl: ""
        }
      })
    } as GlobalState;
    const output = sendEstimateTimelinesUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if estimateTimelinesUrl property is a whitespace string", () => {
    const state = {
      remoteConfig: O.some({
        pn: {
          estimateTimelinesUrl: "   "
        }
      })
    } as GlobalState;
    const output = sendEstimateTimelinesUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return the value of the property estimateTimelinesUrl", () => {
    const expectedOutput = "https://an.url/toCheck";
    const state = {
      remoteConfig: O.some({
        pn: {
          estimateTimelinesUrl: expectedOutput
        }
      })
    } as GlobalState;
    const output = sendEstimateTimelinesUrlSelector(state);
    expect(output).toBe(expectedOutput);
  });
  it("should return the value of the property estimateTimelinesUrl without additional leading and trailing spaces", () => {
    const expectedOutput = "https://an.url/toCheck";
    const state = {
      remoteConfig: O.some({
        pn: {
          estimateTimelinesUrl: ` ${expectedOutput} `
        }
      })
    } as GlobalState;
    const output = sendEstimateTimelinesUrlSelector(state);
    expect(output).toBe(expectedOutput);
  });
});

describe("sendVisitTheWebsiteUrlSelector", () => {
  const defaultValue = "https://cittadini.notifichedigitali.it/auth/login";
  it("should return default value if remoteConfig is not set", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;
    const output = sendVisitTheWebsiteUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if pn property is not set", () => {
    const state = {
      remoteConfig: O.some({})
    } as GlobalState;
    const output = sendVisitTheWebsiteUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if visitTheSENDWebsiteUrl property is not set", () => {
    const state = {
      remoteConfig: O.some({
        pn: {}
      })
    } as GlobalState;
    const output = sendVisitTheWebsiteUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if visitTheSENDWebsiteUrl property is an empty string", () => {
    const state = {
      remoteConfig: O.some({
        pn: {
          visitTheSENDWebsiteUrl: ""
        }
      })
    } as GlobalState;
    const output = sendVisitTheWebsiteUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return default value if visitTheSENDWebsiteUrl property is a whitespace string", () => {
    const state = {
      remoteConfig: O.some({
        pn: {
          visitTheSENDWebsiteUrl: "   "
        }
      })
    } as GlobalState;
    const output = sendVisitTheWebsiteUrlSelector(state);
    expect(output).toBe(defaultValue);
  });
  it("should return the value of the property visitTheSENDWebsiteUrl", () => {
    const expectedOutput = "https://an.url/toCheck";
    const state = {
      remoteConfig: O.some({
        pn: {
          visitTheSENDWebsiteUrl: expectedOutput
        }
      })
    } as GlobalState;
    const output = sendVisitTheWebsiteUrlSelector(state);
    expect(output).toBe(expectedOutput);
  });
  it("should return the value of the property visitTheSENDWebsiteUrl without additional leading and trailing spaces", () => {
    const expectedOutput = "https://an.url/toCheck";
    const state = {
      remoteConfig: O.some({
        pn: {
          visitTheSENDWebsiteUrl: ` ${expectedOutput} `
        }
      })
    } as GlobalState;
    const output = sendVisitTheWebsiteUrlSelector(state);
    expect(output).toBe(expectedOutput);
  });
});

describe("isSendLollipopPlaygroundEnabledSelector", () => {
  it("should return false if remoteConfig is not set", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;
    const output = isSendLollipopPlaygroundEnabledSelector(state);
    expect(output).toBe(false);
  });

  it("should return false if lollipopPlaygroundEnabled property is not set", () => {
    const state = {
      remoteConfig: O.some({
        pn: {}
      })
    } as GlobalState;
    const output = isSendLollipopPlaygroundEnabledSelector(state);
    expect(output).toBe(false);
  });

  it("should return false if lollipopPlaygroundEnabled is false", () => {
    const state = {
      remoteConfig: O.some({
        pn: {
          lollipopPlaygroundEnabled: false
        }
      })
    } as GlobalState;
    const output = isSendLollipopPlaygroundEnabledSelector(state);
    expect(output).toBe(false);
  });

  it("should return true if lollipopPlaygroundEnabled is true", () => {
    const state = {
      remoteConfig: O.some({
        pn: {
          lollipopPlaygroundEnabled: true
        }
      })
    } as GlobalState;
    const output = isSendLollipopPlaygroundEnabledSelector(state);
    expect(output).toBe(true);
  });
});

describe("isCGNDiscoveryBannerEnabledSelector", () => {
  it("should return false if remoteConfig is not set", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;
    expect(isCGNDiscoveryBannerEnabledSelector(state)).toBe(false);
  });

  it("should return false if remote version is higher than App version", () => {
    const state = {
      remoteConfig: O.some({
        cgn: {
          show_cgn_engagement_banner: {
            min_app_version: {
              android: "2.0.0.0",
              ios: "2.0.0.0"
            }
          }
        }
      })
    } as GlobalState;
    jest.spyOn(appVersion, "getAppVersion").mockImplementation(() => "1.0.0.0");
    expect(isCGNDiscoveryBannerEnabledSelector(state)).toBe(false);
  });

  it("should return true if remote version is lower or equals than App version", () => {
    const state = {
      remoteConfig: O.some({
        cgn: {
          show_cgn_engagement_banner: {
            min_app_version: {
              android: "1.0.0.0",
              ios: "1.0.0.0"
            }
          }
        }
      })
    } as GlobalState;

    const equalsVersionState = {
      remoteConfig: O.some({
        cgn: {
          show_cgn_engagement_banner: {
            min_app_version: {
              android: "2.0.0.0",
              ios: "2.0.0.0"
            }
          }
        }
      })
    } as GlobalState;

    jest.spyOn(appVersion, "getAppVersion").mockImplementation(() => "2.0.0.0");
    expect(isCGNDiscoveryBannerEnabledSelector(state)).toBe(true);
    expect(isCGNDiscoveryBannerEnabledSelector(equalsVersionState)).toBe(true);
  });
});

describe("cgnFeaturedOpportunitiesSelector", () => {
  it("returns no opportunities when remote config is missing or the app is below the minimum version", () => {
    const missingConfig = { remoteConfig: O.none } as GlobalState;
    const belowMinimumVersion = {
      remoteConfig: O.some({
        cgn: {
          featured_opportunities: {
            min_app_version: { ios: "2.0.0.0", android: "2.0.0.0" },
            opportunities: [{ merchantId: "merchant", discountId: "discount" }]
          }
        }
      })
    } as GlobalState;

    jest.spyOn(appVersion, "getAppVersion").mockImplementation(() => "1.0.0.0");

    expect(cgnFeaturedOpportunitiesSelector(missingConfig)).toEqual([]);
    expect(cgnFeaturedOpportunitiesSelector(belowMinimumVersion)).toEqual([]);
  });

  it("returns opportunities when the app meets the minimum version", () => {
    const opportunities = [{ merchantId: "merchant", discountId: "discount" }];
    const state = {
      remoteConfig: O.some({
        cgn: {
          featured_opportunities: {
            min_app_version: { ios: "1.0.0.0", android: "1.0.0.0" },
            opportunities
          }
        }
      })
    } as GlobalState;

    jest.spyOn(appVersion, "getAppVersion").mockImplementation(() => "2.0.0.0");

    expect(cgnFeaturedOpportunitiesSelector(state)).toEqual(opportunities);
  });
});

describe("engagementCGNDiscoveryBannerSelector", () => {
  it("should return undefined if remoteConfig is not set", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;
    expect(engagementCGNDiscoveryBannerSelector(state)).toBeUndefined();
  });

  it("should return the correct configuration if remoteConfig is set", () => {
    const state = {
      remoteConfig: O.some({
        cgn: {
          show_cgn_engagement_banner: {
            min_app_version: {
              android: "1.0.0.0",
              ios: "1.0.0.0"
            },
            description: {
              "it-IT": "test",
              "en-EN": "test"
            }
          }
        }
      })
    } as GlobalState;
    expect(engagementCGNDiscoveryBannerSelector(state)).toEqual({
      min_app_version: {
        android: "1.0.0.0",
        ios: "1.0.0.0"
      },
      description: {
        "it-IT": "test",
        "en-EN": "test"
      }
    });
  });
});

describe("fseDiscoveryBannerWebUrlSelector", () => {
  const webUrl = "https://example.com/fse";

  it("should return undefined if remoteConfig is not set", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;

    expect(fseDiscoveryBannerWebUrlSelector(state)).toBeUndefined();
  });

  it("should return undefined if the FSE landing banner web url is missing", () => {
    const state = {
      remoteConfig: O.some({
        fse: {
          landingBanner: {}
        }
      })
    } as GlobalState;

    expect(fseDiscoveryBannerWebUrlSelector(state)).toBeUndefined();
  });

  it("should return the FSE landing banner web url", () => {
    const state = {
      remoteConfig: O.some({
        fse: {
          landingBanner: {
            engagement_url: webUrl
          }
        }
      })
    } as GlobalState;

    expect(fseDiscoveryBannerWebUrlSelector(state)).toBe(webUrl);
  });
});

describe("isFseDiscoveryBannerDismissableSelector", () => {
  it("should return false if remoteConfig is not set", () => {
    const state = {
      remoteConfig: O.none
    } as GlobalState;

    expect(isFseDiscoveryBannerDismissableSelector(state)).toBe(false);
  });

  it("should return false if the FSE landing banner dismissable flag is missing", () => {
    const state = {
      remoteConfig: O.some({
        fse: {
          landingBanner: {}
        }
      })
    } as GlobalState;

    expect(isFseDiscoveryBannerDismissableSelector(state)).toBe(false);
  });

  it("should return false if the FSE landing banner is not dismissable", () => {
    const state = {
      remoteConfig: O.some({
        fse: {
          landingBanner: {
            is_dismissable: false
          }
        }
      })
    } as GlobalState;

    expect(isFseDiscoveryBannerDismissableSelector(state)).toBe(false);
  });

  it("should return true if the FSE landing banner is dismissable", () => {
    const state = {
      remoteConfig: O.some({
        fse: {
          landingBanner: {
            is_dismissable: true
          }
        }
      })
    } as GlobalState;

    expect(isFseDiscoveryBannerDismissableSelector(state)).toBe(true);
  });
});
