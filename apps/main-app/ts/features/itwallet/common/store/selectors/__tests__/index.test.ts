import * as commonSelectors from "..";
import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import * as connectivitySelectors from "../../../../../connectivity/store/selectors";
import { OfflineAccessReasonEnum } from "../../../../../ingress/store/reducer";
import * as ingressSelectors from "../../../../../ingress/store/selectors";
import { itwCredentialsStore } from "../../../../credentials/store/actions";
import * as credentialsSelectors from "../../../../credentials/store/selectors";
import { itwStoreIntegrityKeyTag } from "../../../../issuance/store/actions";
import * as lifecycleSelectors from "../../../../lifecycle/store/selectors";
import * as proximityCredentialsSelectors from "../../../../presentation/proximity/store/selectors/credentials";
import * as walletInstanceSelectors from "../../../../walletInstance/store/selectors";
import { CredentialType } from "../../../utils/itwMocksUtils";
import { CredentialMetadata, ItwEidStatus } from "../../../utils/itwTypesUtils";
import { itwCloseBanner } from "../../actions/banners";
import {
  itwSetCredentialUpgradeFailed,
  itwSetFiscalCodeWhitelisted,
  itwSetL2Fallback,
  itwSetUpgradeCredentialsBannerLocallyEnabled
} from "../../actions/preferences";
import * as bannersSelectors from "../banners";
import * as preferencesSelectors from "../preferences";
import * as remoteConfigSelectors from "../remoteConfig";
import * as upgradeSelectors from "../upgrade";

describe("credential upgrade banner", () => {
  const mdl = CredentialType.DRIVING_LICENSE;

  afterEach(() => jest.restoreAllMocks());

  test.each<{
    failures: ReadonlyArray<CredentialType>;
    flag: boolean | undefined;
    identityStatus?: ItwEidStatus;
    isItWallet?: boolean;
    localFlag?: boolean;
    name: string;
    visible: boolean;
  }>([
    { name: "failed upgrade", flag: true, failures: [mdl], visible: true },
    { name: "disabled flag", flag: false, failures: [mdl], visible: false },
    { name: "missing flag", flag: undefined, failures: [mdl], visible: false },
    {
      name: "local flag",
      flag: false,
      failures: [mdl],
      localFlag: true,
      visible: true
    },
    {
      name: "local flag with identity expired",
      flag: false,
      failures: [mdl],
      identityStatus: "jwtExpired",
      localFlag: true,
      visible: false
    },
    { name: "successful upgrade", flag: true, failures: [], visible: false },
    {
      name: "identity expiring",
      flag: true,
      failures: [mdl],
      identityStatus: "jwtExpiring",
      visible: false
    },
    {
      name: "identity expired",
      flag: true,
      failures: [mdl],
      identityStatus: "jwtExpired",
      visible: false
    },
    {
      name: "identity invalid",
      flag: true,
      failures: [mdl],
      identityStatus: "invalid",
      visible: false
    },
    {
      name: "Documenti su IO wallet",
      flag: true,
      failures: [mdl],
      isItWallet: false,
      visible: false
    },
    {
      name: "removed credential",
      flag: true,
      failures: [CredentialType.EUROPEAN_HEALTH_INSURANCE_CARD],
      visible: false
    }
  ])(
    "$name",
    ({
      flag,
      failures,
      visible,
      identityStatus = "valid",
      isItWallet = true,
      localFlag = false
    }) => {
      const initial = appReducer(undefined, applicationChangeState("active"));
      const state = [
        itwSetCredentialUpgradeFailed(failures),
        itwSetUpgradeCredentialsBannerLocallyEnabled(localFlag)
      ].reduce(appReducer, {
        ...initial,
        features: {
          ...initial.features,
          itWallet: {
            ...initial.features.itWallet,
            remoteConfig: {
              ...initial.features.itWallet.remoteConfig,
              upgrade_credentials_banner_visible: flag
            }
          }
        }
      });
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(isItWallet);
      jest
        .spyOn(credentialsSelectors, "itwCredentialsEidStatusSelector")
        .mockReturnValue(identityStatus);
      jest
        .spyOn(credentialsSelectors, "itwCredentialsTypesSelector")
        .mockReturnValue([mdl]);

      expect(
        upgradeSelectors.itwShouldRenderUpgradeCredentialsBannerSelector(state)
      ).toBe(visible);
      expect(
        upgradeSelectors.itwShouldRenderUpgradeCredentialsBannerSelector(
          appReducer(state, itwCloseBanner("upgradeCredentials"))
        )
      ).toBe(false);
    }
  );
});

describe("fallback wallet banners", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    {
      name: "fallback wallet",
      fallback: true,
      active: true,
      upgraded: false,
      offline: false
    },
    {
      name: "existing L2 wallet",
      fallback: false,
      active: true,
      upgraded: false,
      offline: false
    },
    {
      name: "reset fallback wallet",
      fallback: true,
      active: false,
      upgraded: false,
      offline: false
    },
    {
      name: "upgraded fallback wallet",
      fallback: true,
      active: true,
      upgraded: true,
      offline: false
    },
    {
      name: "offline fallback wallet",
      fallback: true,
      active: true,
      upgraded: false,
      offline: true
    }
  ])(
    "uses the appropriate wallet banner for $name",
    ({ fallback, active, upgraded, offline }) => {
      const state = appReducer(
        appReducer(undefined, applicationChangeState("active")),
        itwSetL2Fallback(fallback)
      );
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
        .mockReturnValue(active);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(upgraded);
      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(true);
      jest
        .spyOn(preferencesSelectors, "itwIsActivationDisabledSelector")
        .mockReturnValue(false);
      jest
        .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
        .mockReturnValue(true);
      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(
          offline ? OfflineAccessReasonEnum.DEVICE_OFFLINE : undefined
        );
      jest
        .spyOn(bannersSelectors, "itwIsWalletDiscoveryBannerVisibleSelector")
        .mockReturnValue(true);

      expect(commonSelectors.itwIsL2FallbackSelector(state)).toBe(
        fallback && active && !upgraded
      );
      expect(
        commonSelectors.shouldRenderDocSuIOEngagementBannerSelector(state)
      ).toBe(!offline && active && !upgraded && fallback);
      expect(upgradeSelectors.itwShouldRenderUpgradeBannerSelector(state)).toBe(
        !offline && !upgraded && !(fallback && active)
      );
    }
  );
});

describe("isDocSuIODiscoveryBannerRenderableSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  describe("isDocSuIOPersistedDiscoveryBannerRenderableSelector", () => {
    beforeEach(() => {
      jest.resetAllMocks();
    });

    it.each([
      {
        name: "eligible user",
        valid: false,
        whitelisted: false,
        visible: true,
        expected: true
      },
      {
        name: "active Documenti su IO",
        valid: true,
        whitelisted: false,
        visible: true,
        expected: false
      },
      {
        name: "IT-Wallet whitelist enabled",
        valid: false,
        whitelisted: true,
        visible: true,
        expected: false
      },
      {
        name: "dismissed banner",
        valid: false,
        whitelisted: false,
        visible: false,
        expected: false
      }
    ])(
      "returns $expected for $name",
      ({ valid, whitelisted, visible, expected }) => {
        jest
          .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
          .mockReturnValue(true);
        jest
          .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
          .mockReturnValue(false);
        jest
          .spyOn(ingressSelectors, "offlineAccessReasonSelector")
          .mockReturnValue(undefined);
        jest
          .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
          .mockReturnValue(valid);
        jest
          .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
          .mockReturnValue(whitelisted);
        jest
          .spyOn(bannersSelectors, "itwIsDiscoveryBannerVisibleSelector")
          .mockReturnValue(visible);

        expect(
          commonSelectors.isDocSuIOPersistedDiscoveryBannerRenderableSelector(
            {} as GlobalState
          )
        ).toBe(expected);
      }
    );
  });

  it.each`
    itwEnabled | lifecycleValid | offlineAccessReason                       | expected
    ${true}    | ${false}       | ${undefined}                              | ${true}
    ${true}    | ${false}       | ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${false}
    ${true}    | ${true}        | ${undefined}                              | ${false}
    ${false}   | ${false}       | ${undefined}                              | ${false}
  `(
    "should return $expected when isItwEnabled is $itwEnabled, lifecycleValid is $lifecycleValid, and offlineAccessReason is $offlineAccessReason",
    ({ itwEnabled, lifecycleValid, offlineAccessReason, expected }) => {
      jest
        .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
        .mockReturnValue(itwEnabled);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
        .mockReturnValue(lifecycleValid);
      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(false);
      jest
        .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
        .mockReturnValue(false);
      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(offlineAccessReason);

      expect(
        commonSelectors.isDocSuIODiscoveryBannerRenderableSelector(
          {} as unknown as GlobalState
        )
      ).toBe(expected);
    }
  );
});

describe("itwOfflineAccessAvailableSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    isLifecycleIsOperationalOrValid | isWalletEmpty | isAvailable
    ${false}                        | ${false}      | ${false}
    ${false}                        | ${true}       | ${false}
    ${true}                         | ${false}      | ${true}
    ${true}                         | ${true}       | ${false}
  `(
    "should return $isAvailable when isLifecycleIsOperationalOrValid is $isLifecycleIsOperationalOrValid, isWalletEmpty is $isWalletEmpty",
    ({ isLifecycleIsOperationalOrValid, isWalletEmpty, isAvailable }) => {
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsOperationalOrValid")
        .mockImplementation(() => isLifecycleIsOperationalOrValid);
      jest
        .spyOn(credentialsSelectors, "itwIsWalletEmptySelector")
        .mockImplementation(() => isWalletEmpty);

      expect(
        commonSelectors.itwOfflineAccessAvailableSelector(
          {} as unknown as GlobalState
        )
      ).toEqual(isAvailable);
    }
  );
});

describe("itwCanUpgradeToL3Selector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    itwEnabled | offlineAccessReason                       | isL3Enabled | isEidL3  | isActivationDisabled | expected
    ${true}    | ${undefined}                              | ${true}     | ${false} | ${false}             | ${true}
    ${true}    | ${undefined}                              | ${false}    | ${false} | ${false}             | ${false}
    ${true}    | ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${true}     | ${false} | ${false}             | ${false}
    ${true}    | ${undefined}                              | ${true}     | ${true}  | ${false}             | ${false}
    ${true}    | ${undefined}                              | ${true}     | ${false} | ${true}              | ${false}
    ${false}   | ${undefined}                              | ${true}     | ${false} | ${false}             | ${true}
  `(
    "should return $expected when offlineAccessReason is $offlineAccessReason, isL3Enabled is $isL3Enabled, isEidL3 is $isEidL3, isActivationDisabled is $isActivationDisabled",
    ({
      offlineAccessReason,
      isL3Enabled,
      isEidL3,
      isActivationDisabled,
      expected
    }) => {
      jest
        .spyOn(preferencesSelectors, "itwIsActivationDisabledSelector")
        .mockReturnValue(isActivationDisabled);
      jest
        .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
        .mockReturnValue(true);
      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(offlineAccessReason);
      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(isL3Enabled);
      jest
        .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
        .mockReturnValue(false);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(isEidL3);

      expect(
        upgradeSelectors.itwCanUpgradeToL3Selector({} as unknown as GlobalState)
      ).toBe(expected);
    }
  );
});

describe("itwShouldRenderWalletReadyBannerSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    offlineAccessReason                       | lifecycleValid | walletInstanceFailure | eidStatus        | isWalletEmpty | isL3Enabled | expected
    ${undefined}                              | ${true}        | ${false}              | ${"valid"}       | ${true}       | ${false}    | ${true}
    ${undefined}                              | ${true}        | ${false}              | ${"valid"}       | ${true}       | ${true}     | ${true}
    ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${true}        | ${false}              | ${"valid"}       | ${true}       | ${false}    | ${false}
    ${undefined}                              | ${false}       | ${false}              | ${"valid"}       | ${true}       | ${false}    | ${false}
    ${undefined}                              | ${true}        | ${true}               | ${"valid"}       | ${true}       | ${false}    | ${false}
    ${undefined}                              | ${true}        | ${false}              | ${"jwtExpiring"} | ${true}       | ${false}    | ${false}
    ${undefined}                              | ${true}        | ${false}              | ${"jwtExpired"}  | ${true}       | ${false}    | ${false}
    ${undefined}                              | ${true}        | ${false}              | ${"valid"}       | ${false}      | ${false}    | ${false}
  `(
    "should return $expected when offlineAccessReason=$offlineAccessReason, lifecycleValid=$lifecycleValid, walletInstanceFailure=$walletInstanceFailure, eidStatus=$eidStatus, isWalletEmpty=$isWalletEmpty, isL3Enabled=$isL3Enabled",
    ({
      offlineAccessReason,
      lifecycleValid,
      walletInstanceFailure,
      eidStatus,
      isWalletEmpty,
      isL3Enabled,
      expected
    }) => {
      const state = {
        features: {
          itWallet: {
            preferences: {}
          }
        }
      } as GlobalState;

      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(offlineAccessReason);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
        .mockReturnValue(lifecycleValid);
      jest
        .spyOn(
          walletInstanceSelectors,
          "itwIsWalletInstanceStatusFailureSelector"
        )
        .mockReturnValue(walletInstanceFailure);
      jest
        .spyOn(credentialsSelectors, "itwCredentialsEidStatusSelector")
        .mockReturnValue(eidStatus);
      jest
        .spyOn(credentialsSelectors, "itwIsWalletEmptySelector")
        .mockReturnValue(isWalletEmpty);
      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(isL3Enabled);
      jest
        .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
        .mockReturnValue(false);

      expect(
        commonSelectors.itwShouldRenderWalletReadyBannerSelector(state)
      ).toBe(expected);
    }
  );
});

describe("wallet completion banner lifecycle", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    jest
      .spyOn(ingressSelectors, "offlineAccessReasonSelector")
      .mockReturnValue(undefined);
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
      .mockReturnValue(true);
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
      .mockReturnValue(true);
    jest
      .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
      .mockReturnValue(true);
    jest
      .spyOn(
        walletInstanceSelectors,
        "itwIsWalletInstanceStatusFailureSelector"
      )
      .mockReturnValue(false);
    jest
      .spyOn(credentialsSelectors, "itwCredentialsEidStatusSelector")
      .mockReturnValue("valid");
  });

  afterEach(() => jest.restoreAllMocks());

  const credentials = [
    {
      credentialType: CredentialType.PID,
      credentialId: "pid",
      format: "dc+sd-jwt"
    },
    {
      credentialType: CredentialType.DRIVING_LICENSE,
      credentialId: "mdl",
      format: "dc+sd-jwt"
    },
    {
      credentialType: CredentialType.DRIVING_LICENSE,
      credentialId: "mdl-mdoc",
      format: "mso_mdoc"
    },
    {
      credentialType: CredentialType.EUROPEAN_DISABILITY_CARD,
      credentialId: "edc",
      format: "dc+sd-jwt"
    }
  ] as Array<CredentialMetadata>;

  const getState = (count: number) =>
    appReducer(
      appReducer(undefined, applicationChangeState("active")),
      itwCredentialsStore(credentials.slice(0, count))
    );

  test.each([
    { name: "PID only", count: 1, expected: true, id: "itwAddCredential" },
    { name: "one document", count: 2, expected: true, id: "itwCompleteWallet" },
    {
      name: "one document in two formats",
      count: 3,
      expected: true,
      id: "itwCompleteWallet"
    },
    {
      name: "two documents",
      count: 4,
      expected: false,
      id: "itwCompleteWallet"
    }
  ])("handles $name", ({ count, expected, id }) => {
    const state = getState(count);
    expect(
      commonSelectors.itwShouldRenderWalletReadyBannerSelector(state)
    ).toBe(expected);
    expect(commonSelectors.itwWalletReadyBannerIdSelector(state)).toBe(id);
  });

  it("keeps dismissals independent and restores them across document count changes", () => {
    const empty = getState(1);
    const closedEmpty = appReducer(empty, itwCloseBanner("itwAddCredential"));
    expect(
      commonSelectors.itwShouldRenderWalletReadyBannerSelector(closedEmpty)
    ).toBe(false);
    const one = appReducer(
      closedEmpty,
      itwCredentialsStore(credentials.slice(1, 2))
    );
    expect(commonSelectors.itwShouldRenderWalletReadyBannerSelector(one)).toBe(
      true
    );
    const two = appReducer(one, itwCredentialsStore(credentials.slice(3)));
    expect(commonSelectors.itwShouldRenderWalletReadyBannerSelector(two)).toBe(
      false
    );
    const backToOne = {
      ...two,
      features: {
        ...two.features,
        itWallet: {
          ...two.features.itWallet,
          credentials: one.features.itWallet.credentials
        }
      }
    };
    expect(
      commonSelectors.itwShouldRenderWalletReadyBannerSelector(backToOne)
    ).toBe(true);
    const closedOne = appReducer(
      backToOne,
      itwCloseBanner("itwCompleteWallet")
    );
    const restored = {
      ...one,
      features: {
        ...one.features,
        itWallet: {
          ...one.features.itWallet,
          banners: JSON.parse(
            JSON.stringify(closedOne.features.itWallet.banners)
          )
        }
      }
    };
    expect(
      commonSelectors.itwShouldRenderWalletReadyBannerSelector(restored)
    ).toBe(false);
    const restoredEmpty = {
      ...restored,
      features: {
        ...restored.features,
        itWallet: {
          ...restored.features.itWallet,
          credentials: empty.features.itWallet.credentials
        }
      }
    };
    expect(
      commonSelectors.itwShouldRenderWalletReadyBannerSelector(restoredEmpty)
    ).toBe(false);
  });

  it("keeps L2 visible only with zero documents and ignores new banner dismissals", () => {
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
      .mockReturnValue(false);
    expect(
      commonSelectors.itwShouldRenderWalletReadyBannerSelector(getState(2))
    ).toBe(false);
    const state = appReducer(getState(1), itwCloseBanner("itwAddCredential"));
    expect(
      commonSelectors.itwShouldRenderWalletReadyBannerSelector(state)
    ).toBe(true);
  });

  it("always returns itwAddCredential as banner id for the legacy wallet", () => {
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
      .mockReturnValue(false);
    expect(commonSelectors.itwWalletReadyBannerIdSelector(getState(1))).toBe(
      "itwAddCredential"
    );
    expect(commonSelectors.itwWalletReadyBannerIdSelector(getState(2))).toBe(
      "itwAddCredential"
    );
  });
});

describe("itwShouldRenderWalletUpgradeMDLDetailsBannerSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    isWalletValid | offlineAccessReason                       | isL3Enabled | isEidL3  | isBannerHidden | expected
    ${true}       | ${undefined}                              | ${true}     | ${false} | ${false}       | ${true}
    ${true}       | ${undefined}                              | ${true}     | ${false} | ${true}        | ${false}
    ${true}       | ${undefined}                              | ${true}     | ${true}  | ${false}       | ${false}
    ${true}       | ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${true}     | ${false} | ${false}       | ${false}
    ${false}      | ${undefined}                              | ${true}     | ${false} | ${false}       | ${false}
    ${true}       | ${undefined}                              | ${false}    | ${false} | ${false}       | ${false}
  `(
    "should return $expected when isWalletValid=$isWalletValid, offlineAccessReason=$offlineAccessReason, isL3Enabled=$isL3Enabled, isEidL3=$isEidL3, isBannerHidden=$isBannerHidden",
    ({
      isWalletValid,
      offlineAccessReason,
      isL3Enabled,
      isEidL3,
      isBannerHidden,
      expected
    }) => {
      jest
        .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
        .mockReturnValue(isWalletValid);
      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(offlineAccessReason);
      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(isL3Enabled);
      jest
        .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
        .mockReturnValue(false);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(isEidL3);
      jest
        .spyOn(
          bannersSelectors,
          "itwIsWalletUpgradeMDLDetailsBannerVisibleSelector"
        )
        .mockReturnValue(!isBannerHidden);

      expect(
        commonSelectors.itwShouldRenderWalletUpgradeMDLDetailsBannerSelector(
          {} as unknown as GlobalState
        )
      ).toBe(expected);
    }
  );
});

describe("itwShouldRenderDiscoveryBannerSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    itwEnabled | offlineAccessReason                       | isL3Enabled | lifecycleValid | expected
    ${true}    | ${undefined}                              | ${true}     | ${false}       | ${true}
    ${true}    | ${undefined}                              | ${true}     | ${true}        | ${false}
    ${true}    | ${undefined}                              | ${false}    | ${false}       | ${false}
    ${true}    | ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${true}     | ${false}       | ${false}
    ${false}   | ${undefined}                              | ${true}     | ${false}       | ${false}
  `(
    "should return $expected when itwEnabled=$itwEnabled, offlineAccessReason=$offlineAccessReason, isL3Enabled=$isL3Enabled, lifecycleValid=$lifecycleValid",
    ({
      itwEnabled,
      offlineAccessReason,
      isL3Enabled,
      lifecycleValid,
      expected
    }) => {
      const state = {
        features: {
          itWallet: {
            preferences: {}
          }
        }
      } as GlobalState;

      jest
        .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
        .mockReturnValue(itwEnabled);
      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(offlineAccessReason);
      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(isL3Enabled);
      jest
        .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
        .mockReturnValue(false);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(lifecycleValid);

      expect(
        commonSelectors.itwShouldRenderDiscoveryBannerSelector(state)
      ).toBe(expected);
    }
  );
});

const mockItwIsBannerHiddenSelector = (isBannerHidden: boolean) =>
  jest
    .spyOn(bannersSelectors, "itwIsBannerVisibleSelector")
    .mockImplementation(
      () =>
        (() => !isBannerHidden) as unknown as ReturnType<
          typeof bannersSelectors.itwIsBannerVisibleSelector
        >
    );

describe("itwShouldRenderInboxDiscoveryBannerSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it("shows the inbox banner for a whitelisted user with an active Documenti su IO wallet", () => {
    jest.restoreAllMocks();
    const initialState = appReducer(
      undefined,
      applicationChangeState("active")
    );
    const withKey = appReducer(initialState, itwStoreIntegrityKeyTag("key"));
    const withCredential = appReducer(
      withKey,
      itwCredentialsStore([
        {
          credentialType: CredentialType.PID,
          credentialId: "dc_sd_jwt_PersonIdentificationData",
          format: "dc+sd-jwt",
          spec_version: "1.0.0"
        }
      ] as Array<CredentialMetadata>)
    );
    const state = appReducer(withCredential, itwSetFiscalCodeWhitelisted(true));
    jest
      .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
      .mockReturnValue(true);
    jest
      .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
      .mockReturnValue(false);
    jest
      .spyOn(ingressSelectors, "offlineAccessReasonSelector")
      .mockReturnValue(undefined);
    jest
      .spyOn(walletInstanceSelectors, "itwIsRemotelyActiveSelector")
      .mockReturnValue(false);

    expect(lifecycleSelectors.itwLifecycleIsValidSelector(state)).toBe(true);
    expect(lifecycleSelectors.itwLifecycleIsITWalletValidSelector(state)).toBe(
      false
    );
    expect(
      commonSelectors.itwShouldRenderInboxDiscoveryBannerSelector(state)
    ).toBe(true);
    expect(
      commonSelectors.itwShouldRenderWalletDiscoveryBannerSelector(state)
    ).toBe(false);
  });

  it.each`
    itwEnabled | isL3Enabled | lifecycleValid | isBannerHidden | expected     | isRemotelyActive
    ${true}    | ${true}     | ${false}       | ${false}       | ${true}      | ${false}
    ${true}    | ${true}     | ${false}       | ${true}        | ${false}     | ${false}
    ${true}    | ${true}     | ${true}        | ${false}       | ${false}     | ${false}
    ${false}   | ${true}     | ${false}       | ${false}       | ${false}     | ${false}
    ${true}    | ${true}     | ${false}       | ${false}       | ${false}     | ${true}
    ${true}    | ${true}     | ${false}       | ${false}       | ${undefined} | ${undefined}
    ${true}    | ${true}     | ${false}       | ${true}        | ${false}     | ${undefined}
    ${false}   | ${true}     | ${false}       | ${false}       | ${false}     | ${undefined}
  `(
    "should return $expected when itwEnabled=$itwEnabled, isL3Enabled=$isL3Enabled, lifecycleValid=$lifecycleValid, isBannerHidden=$isBannerHidden, isRemotelyActive=$isRemotelyActive",
    ({
      itwEnabled,
      isL3Enabled,
      lifecycleValid,
      isBannerHidden,
      isRemotelyActive,
      expected
    }) => {
      const state = {
        features: {
          itWallet: {
            preferences: {}
          }
        }
      } as GlobalState;

      jest
        .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
        .mockReturnValue(itwEnabled);
      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(undefined);
      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(isL3Enabled);
      jest
        .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
        .mockReturnValue(false);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(lifecycleValid);
      mockItwIsBannerHiddenSelector(isBannerHidden);
      jest
        .spyOn(walletInstanceSelectors, "itwIsRemotelyActiveSelector")
        .mockReturnValue(isRemotelyActive);

      expect(
        commonSelectors.itwShouldRenderInboxDiscoveryBannerSelector(state)
      ).toBe(expected);
    }
  );
});

describe("itwShouldRenderWalletDiscoveryBannerSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    itwEnabled | isL3Enabled | lifecycleValid | isBannerHidden | expected
    ${true}    | ${true}     | ${false}       | ${false}       | ${true}
    ${true}    | ${true}     | ${false}       | ${true}        | ${false}
    ${true}    | ${true}     | ${true}        | ${false}       | ${false}
    ${false}   | ${true}     | ${false}       | ${false}       | ${false}
  `(
    "should return $expected when itwEnabled=$itwEnabled, isL3Enabled=$isL3Enabled, lifecycleValid=$lifecycleValid, isBannerHidden=$isBannerHidden",
    ({ itwEnabled, isL3Enabled, lifecycleValid, isBannerHidden, expected }) => {
      const state = {
        features: {
          itWallet: {
            preferences: {}
          }
        }
      } as GlobalState;

      jest
        .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
        .mockReturnValue(itwEnabled);
      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(undefined);
      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(isL3Enabled);
      jest
        .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
        .mockReturnValue(false);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
        .mockReturnValue(lifecycleValid);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(lifecycleValid);
      mockItwIsBannerHiddenSelector(isBannerHidden);

      expect(
        commonSelectors.itwShouldRenderWalletDiscoveryBannerSelector(state)
      ).toBe(expected);
    }
  );
});

describe("shouldRenderDocSuIOEngagementBannerForInactiveWalletSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    offlineAccessReason                       | isITWalletValid | isL3Enabled | isWalletValid | isActivationDisabled | expected
    ${undefined}                              | ${false}        | ${true}     | ${false}      | ${true}              | ${true}
    ${undefined}                              | ${true}         | ${true}     | ${false}      | ${true}              | ${false}
    ${undefined}                              | ${false}        | ${true}     | ${true}       | ${true}              | ${false}
    ${undefined}                              | ${false}        | ${true}     | ${false}      | ${false}             | ${false}
    ${undefined}                              | ${false}        | ${false}    | ${false}      | ${true}              | ${false}
    ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${false}        | ${true}     | ${false}      | ${true}              | ${false}
  `(
    "should return $expected when offlineAccessReason=$offlineAccessReason, isITWalletValid=$isITWalletValid, isL3Enabled=$isL3Enabled, isWalletValid=$isWalletValid, isActivationDisabled=$isActivationDisabled",
    ({
      offlineAccessReason,
      isITWalletValid,
      isL3Enabled,
      isWalletValid,
      isActivationDisabled,
      expected
    }) => {
      const state = {
        features: {
          itWallet: {
            preferences: {}
          }
        }
      } as GlobalState;

      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(offlineAccessReason);

      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(isITWalletValid);

      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(isL3Enabled);
      jest
        .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
        .mockReturnValue(false);

      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
        .mockReturnValue(isWalletValid);

      jest
        .spyOn(preferencesSelectors, "itwIsActivationDisabledSelector")
        .mockReturnValue(isActivationDisabled);

      expect(
        commonSelectors.shouldRenderDocSuIOEngagementBannerForInactiveWalletSelector(
          state
        )
      ).toBe(expected);
    }
  );
});

describe("shouldRenderDocSuIOEngagementBannerSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    offlineAccessReason                       | isITWalletValid | isL3Enabled | isWalletValid | isActivationDisabled | expected
    ${undefined}                              | ${false}        | ${true}     | ${true}       | ${true}              | ${true}
    ${undefined}                              | ${true}         | ${true}     | ${true}       | ${true}              | ${false}
    ${undefined}                              | ${false}        | ${true}     | ${false}      | ${true}              | ${false}
    ${undefined}                              | ${false}        | ${true}     | ${true}       | ${false}             | ${false}
    ${undefined}                              | ${false}        | ${false}    | ${true}       | ${true}              | ${false}
    ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${false}        | ${true}     | ${true}       | ${true}              | ${false}
  `(
    "should return $expected when offlineAccessReason=$offlineAccessReason, isITWalletValid=$isITWalletValid, isL3Enabled=$isL3Enabled, isWalletValid=$isWalletValid, isActivationDisabled=$isActivationDisabled",
    ({
      offlineAccessReason,
      isITWalletValid,
      isL3Enabled,
      isWalletValid,
      isActivationDisabled,
      expected
    }) => {
      const state = {
        features: {
          itWallet: {
            preferences: {}
          }
        }
      } as GlobalState;

      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(offlineAccessReason);

      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(isITWalletValid);

      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(isL3Enabled);
      jest
        .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
        .mockReturnValue(false);

      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
        .mockReturnValue(isWalletValid);

      jest
        .spyOn(preferencesSelectors, "itwIsActivationDisabledSelector")
        .mockReturnValue(isActivationDisabled);

      expect(
        commonSelectors.shouldRenderDocSuIOEngagementBannerSelector(state)
      ).toBe(expected);
    }
  );
});

describe("isItwProximityEnabledSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    isWalletValid | isProximityVersionSupported | hasPresentableCredentials | expected
    ${true}       | ${true}                     | ${true}                   | ${true}
    ${true}       | ${true}                     | ${false}                  | ${false}
    ${true}       | ${false}                    | ${true}                   | ${false}
    ${false}      | ${true}                     | ${true}                   | ${false}
    ${false}      | ${false}                    | ${false}                  | ${false}
  `(
    "returns $expected when isWalletValid=$isWalletValid, isProximityVersionSupported=$isProximityVersionSupported and hasPresentableCredentials=$hasPresentableCredentials",
    ({
      isWalletValid,
      isProximityVersionSupported,
      hasPresentableCredentials,
      expected
    }) => {
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(isWalletValid);
      jest
        .spyOn(
          remoteConfigSelectors,
          "isItwProximityMinAppVersionSupportedSelector"
        )
        .mockReturnValue(isProximityVersionSupported);
      jest
        .spyOn(
          proximityCredentialsSelectors,
          "hasPresentableCredentialsSelector"
        )
        .mockReturnValue(hasPresentableCredentials);

      expect(
        commonSelectors.isItwProximityEnabledSelector(
          {} as unknown as GlobalState
        )
      ).toBe(expected);
    }
  );
});

describe("isItwProximityNfcEnabledSelector", () => {
  test.each([
    { name: "both flags off", remote: false, local: false, expected: false },
    { name: "remote flag on", remote: true, local: false, expected: true },
    { name: "local flag on", remote: false, local: true, expected: true },
    { name: "both flags on", remote: true, local: true, expected: true }
  ])("returns $expected with $name", ({ remote, local, expected }) => {
    jest
      .spyOn(
        remoteConfigSelectors,
        "isItwProximityNfcMinAppVersionSupportedSelector"
      )
      .mockReturnValue(remote);
    jest
      .spyOn(preferencesSelectors, "itwIsProximityNfcLocallyEnabledSelector")
      .mockReturnValue(local);

    expect(
      commonSelectors.isItwProximityNfcEnabledSelector(
        {} as unknown as GlobalState
      )
    ).toBe(expected);
  });
});

describe("itwShouldHideEidLifecycleAlert", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const mockState = ({
    eidStatus,
    isItWalletValid = false,
    isL3Enabled = false,
    isOffline = false,
    areSomeCredentialsExpired = false,
    isActivationDisabled = false,
    isL2Fallback = false
  }: {
    areSomeCredentialsExpired?: boolean;
    eidStatus: ItwEidStatus;
    isActivationDisabled?: boolean;
    isItWalletValid?: boolean;
    isL2Fallback?: boolean;
    isL3Enabled?: boolean;
    isOffline?: boolean;
  }) => {
    jest
      .spyOn(credentialsSelectors, "itwCredentialsEidStatusSelector")
      .mockReturnValue(eidStatus);
    jest
      .spyOn(credentialsSelectors, "itwAreEidAndAnyCredentialExpiredSelector")
      .mockReturnValue(eidStatus === "jwtExpired" && areSomeCredentialsExpired);
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
      .mockReturnValue(isItWalletValid);
    jest
      .spyOn(commonSelectors, "itwIsL2FallbackSelector")
      .mockReturnValue(isL2Fallback);
    jest
      .spyOn(preferencesSelectors, "itwIsActivationDisabledSelector")
      .mockReturnValue(isActivationDisabled);
    jest
      .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
      .mockReturnValue(true);
    jest
      .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
      .mockReturnValue(isL3Enabled);
    jest
      .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
      .mockReturnValue(false);
    jest
      .spyOn(ingressSelectors, "offlineAccessReasonSelector")
      .mockReturnValue(
        isOffline ? OfflineAccessReasonEnum.DEVICE_OFFLINE : undefined
      );
    jest
      .spyOn(connectivitySelectors, "isConnectedSelector")
      .mockReturnValue(!isOffline);
  };

  it.each`
    eidStatus        | isItWalletValid | isL3Enabled | isOffline | areSomeCredentialsExpired | expected
    ${"valid"}       | ${true}         | ${true}     | ${false}  | ${false}                  | ${true}
    ${"invalid"}     | ${true}         | ${true}     | ${false}  | ${false}                  | ${false}
    ${"jwtExpiring"} | ${true}         | ${true}     | ${false}  | ${false}                  | ${true}
    ${"jwtExpired"}  | ${true}         | ${true}     | ${false}  | ${false}                  | ${false}
    ${"jwtExpired"}  | ${true}         | ${true}     | ${false}  | ${true}                   | ${false}
    ${"valid"}       | ${false}        | ${true}     | ${false}  | ${false}                  | ${true}
    ${"jwtExpiring"} | ${false}        | ${true}     | ${false}  | ${false}                  | ${true}
    ${"jwtExpired"}  | ${false}        | ${true}     | ${false}  | ${false}                  | ${true}
    ${"jwtExpired"}  | ${false}        | ${true}     | ${false}  | ${true}                   | ${false}
    ${"valid"}       | ${false}        | ${false}    | ${false}  | ${false}                  | ${false}
    ${"jwtExpiring"} | ${false}        | ${false}    | ${false}  | ${false}                  | ${false}
    ${"valid"}       | ${false}        | ${true}     | ${true}   | ${false}                  | ${false}
    ${"jwtExpiring"} | ${false}        | ${true}     | ${true}   | ${false}                  | ${true}
    ${"jwtExpiring"} | ${false}        | ${false}    | ${true}   | ${false}                  | ${true}
    ${"jwtExpiring"} | ${true}         | ${true}     | ${true}   | ${false}                  | ${true}
  `(
    "should return $expected when the eID is $eidStatus, isItWalletValid=$isItWalletValid, isL3Enabled=$isL3Enabled, isOffline=$isOffline and areSomeCredentialsExpired=$areSomeCredentialsExpired",
    ({
      eidStatus,
      isItWalletValid,
      isL3Enabled,
      isOffline,
      areSomeCredentialsExpired,
      expected
    }) => {
      mockState({
        eidStatus,
        isItWalletValid,
        isL3Enabled,
        isOffline,
        areSomeCredentialsExpired
      });

      expect(
        upgradeSelectors.itwShouldHideEidLifecycleAlert(
          {} as unknown as GlobalState
        )
      ).toBe(expected);
    }
  );
  it.each`
    eidStatus        | areSomeCredentialsExpired | expected
    ${"valid"}       | ${false}                  | ${false}
    ${"jwtExpiring"} | ${false}                  | ${false}
    ${"jwtExpired"}  | ${false}                  | ${false}
    ${"jwtExpired"}  | ${true}                   | ${false}
  `(
    "should not hide the alert (eID $eidStatus, credentials expired: $areSomeCredentialsExpired) when IT-Wallet activation is disabled",
    ({ eidStatus, areSomeCredentialsExpired, expected }) => {
      mockState({
        eidStatus,
        isL3Enabled: true,
        isActivationDisabled: true,
        areSomeCredentialsExpired
      });

      expect(
        upgradeSelectors.itwShouldHideEidLifecycleAlert(
          {} as unknown as GlobalState
        )
      ).toBe(expected);
    }
  );

  it.each`
    eidStatus        | areSomeCredentialsExpired | expected
    ${"valid"}       | ${false}                  | ${false}
    ${"jwtExpiring"} | ${false}                  | ${false}
    ${"jwtExpired"}  | ${false}                  | ${false}
    ${"jwtExpired"}  | ${true}                   | ${false}
  `(
    "should not hide the alert (eID $eidStatus, credentials expired: $areSomeCredentialsExpired) when the wallet uses L2 fallback",
    ({ eidStatus, areSomeCredentialsExpired, expected }) => {
      mockState({
        eidStatus,
        isL3Enabled: true,
        isL2Fallback: true,
        areSomeCredentialsExpired
      });

      expect(
        upgradeSelectors.itwShouldHideEidLifecycleAlert(
          {} as unknown as GlobalState
        )
      ).toBe(expected);
    }
  );
});

describe("itwShouldRenderNewItWalletSelector", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.clearAllMocks();
  });

  it.each`
    offlineAccessReason                       | isItWalletValid | isItWalletEnabled | expected
    ${undefined}                              | ${false}        | ${false}          | ${false}
    ${undefined}                              | ${false}        | ${true}           | ${false}
    ${undefined}                              | ${true}         | ${false}          | ${false}
    ${undefined}                              | ${true}         | ${true}           | ${true}
    ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${false}        | ${false}          | ${false}
    ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${false}        | ${true}           | ${false}
    ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${true}         | ${false}          | ${true}
    ${OfflineAccessReasonEnum.DEVICE_OFFLINE} | ${true}         | ${true}           | ${true}
  `(
    "should return $expected when offlineAccessReasonSelector is $offlineAccessReason, itwLifecycleIsITWalletValidSelector is $isItWalletValid and isItwEnabledSelector is $isItWalletEnabled",
    ({ offlineAccessReason, isItWalletValid, isItWalletEnabled, expected }) => {
      jest
        .spyOn(ingressSelectors, "offlineAccessReasonSelector")
        .mockReturnValue(offlineAccessReason);
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(isItWalletValid);
      jest
        .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
        .mockReturnValue(isItWalletEnabled);

      expect(
        commonSelectors.itwShouldRenderNewItWalletSelector(
          {} as unknown as GlobalState
        )
      ).toEqual(expected);
    }
  );
});

describe("itwCredentialToUpgradeTypesSelector", () => {
  const pidIssuedAt = "2026-06-01T00:00:00Z";
  const mdl = CredentialType.DRIVING_LICENSE;
  const ts = CredentialType.EUROPEAN_HEALTH_INSURANCE_CARD;
  const credentials = {
    [mdl]: { credentialType: mdl, jwt: { issuedAt: "2026-01-01T00:00:00Z" } },
    [ts]: { credentialType: ts, jwt: { issuedAt: "2026-07-01T00:00:00Z" } }
  } as unknown as Record<string, CredentialMetadata>;

  test.each<{
    expected: ReadonlyArray<string>;
    isItwPid: boolean;
    name: string;
    pidIssuedAt?: string;
  }>([
    {
      name: "returns the credentials issued before the IT-Wallet PID",
      isItwPid: true,
      pidIssuedAt,
      expected: [mdl]
    },
    {
      name: "returns nothing for a Documenti su IO wallet",
      isItwPid: false,
      pidIssuedAt,
      expected: []
    },
    {
      name: "returns nothing without the PID issue date",
      isItwPid: true,
      pidIssuedAt: undefined,
      expected: []
    }
  ])("$name", ({ isItwPid, pidIssuedAt: eidIssuedAt, expected }) => {
    expect(
      commonSelectors.itwCredentialToUpgradeTypesSelector.resultFunc(
        credentials,
        isItwPid,
        eidIssuedAt
      )
    ).toEqual(expected);
  });
});
