import { cleanup, fireEvent } from "@testing-library/react-native";
import I18n from "i18next";
import configureMockStore from "redux-mock-store";
import { createActor } from "xstate";

import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { GlobalState } from "../../../../../store/reducers/types";
import * as bottomSheet from "../../../../../utils/hooks/bottomSheet";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import * as connectivitySelectors from "../../../../connectivity/store/selectors";
import * as analytics from "../../../analytics";
import { itwSetL2Fallback } from "../../../common/store/actions/preferences";
import * as commonSelectors from "../../../common/store/selectors";
import * as envSelectors from "../../../common/store/selectors/environment";
import * as preferencesSelectors from "../../../common/store/selectors/preferences";
import * as remoteConfigSelectors from "../../../common/store/selectors/remoteConfig";
import { EnvType } from "../../../common/utils/environment";
import {
  CredentialType,
  ItwCredentialsCatalogueMock
} from "../../../common/utils/itwMocksUtils";
import * as credentialsSelectors from "../../../credentials/store/selectors";
import { itwFetchCredentialsCatalogue } from "../../../credentialsCatalogue/store/actions";
import * as catalogueSelectors from "../../../credentialsCatalogue/store/selectors";
import * as lifecycleSelectors from "../../../lifecycle/store/selectors";
import { itwCredentialIssuanceMachine } from "../../../machine/credential/machine";
import { ItwCredentialIssuanceMachineContext } from "../../../machine/credential/provider";
import { testCredentialIssuanceDeps } from "../../../machine/utils/testDeps";
import { ITW_ROUTES } from "../../../navigation/routes";
import {
  ItwCardOnboardingL3NavigationParams,
  ItwCardOnboardingL3Screen
} from "../ItwCardOnboardingL3Screen";

// The list of obtainable credentials is built from the catalogue
const initialState = appReducer(
  appReducer(undefined, applicationChangeState("active")),
  itwFetchCredentialsCatalogue.success(ItwCredentialsCatalogueMock)
);

const mockReplace = jest.fn();
const mockNavigate = jest.fn();

jest.mock("@react-navigation/native", () => {
  const actual = jest.requireActual("@react-navigation/native");
  return {
    ...actual,
    useNavigation: () => ({
      ...actual.useNavigation(),
      replace: mockReplace,
      navigate: mockNavigate
    })
  };
});

describe("ItwCardOnboardingL3Screen", () => {
  const fallbackState = appReducer(initialState, itwSetL2Fallback(true));
  const restrictedTypes = [
    CredentialType.DRIVING_LICENSE,
    CredentialType.EUROPEAN_DISABILITY_CARD,
    CredentialType.EUROPEAN_HEALTH_INSURANCE_CARD
  ];
  const mockL2Catalogue = () =>
    jest
      .spyOn(catalogueSelectors, "itwAvailableCredentialsListSelector")
      .mockReturnValue(
        [...restrictedTypes, CredentialType.EDUCATION_DEGREE].map(type => ({
          type,
          name: type
        }))
      );

  beforeEach(() => {
    jest.clearAllMocks();

    // default mocks
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
      .mockReturnValue(true);
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
      .mockReturnValue(false);
    jest
      .spyOn(connectivitySelectors, "isConnectedSelector")
      .mockReturnValue(true);
    jest
      .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
      .mockReturnValue(true);
    jest
      .spyOn(remoteConfigSelectors, "isItwMinAppVersionSupportedSelector")
      .mockReturnValue(false);
    jest
      .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
      .mockReturnValue(true);
    jest
      .spyOn(preferencesSelectors, "itwIsActivationDisabledSelector")
      .mockReturnValue(false);

    jest.spyOn(envSelectors, "selectItwEnv").mockReturnValue("prod" as EnvType);
  });

  afterEach(() => {
    // Unmount before restoring the bottom sheet stub: a later re-render would
    // call the real hook and break the hooks order
    cleanup();
    jest.restoreAllMocks();
  });

  it("should render the screen correctly (default page = 0 when params are undefined)", () => {
    const { queryByTestId } = renderComponent(undefined);

    // page=0 => ITW modules should be visible
    expect(
      queryByTestId(`${CredentialType.DRIVING_LICENSE}ModuleTestID`)
    ).toBeTruthy();
  });

  it("should render tab 1 (Other cards) when page param is 1", () => {
    const { queryByTestId } = renderComponent({ page: 1 });

    // page=1 => other section
    expect(queryByTestId("paymentsModuleTestID")).toBeTruthy();
    // and ITW modules should not be rendered in this tab
    expect(
      queryByTestId(`${CredentialType.DRIVING_LICENSE}ModuleTestID`)
    ).toBeNull();
  });

  it("should fallback to page 0 when page param is not a number", () => {
    const { queryByTestId } = renderComponent({ page: "abc" } as any);

    expect(
      queryByTestId(`${CredentialType.DRIVING_LICENSE}ModuleTestID`)
    ).toBeTruthy();
    expect(queryByTestId("paymentsModuleTestID")).toBeNull();
  });

  it("should render the action button when wallet is enabled", () => {
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
      .mockReturnValue(true);

    const { queryByTestId } = renderComponent({ page: 0 });

    expect(queryByTestId("restricted-action-testID")).toBeTruthy();
  });

  it("should NOT render the action button when wallet is NOT enabled", () => {
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
      .mockReturnValue(false);

    const { queryByText } = renderComponent({ page: 0 });

    expect(
      queryByText("features.wallet.onboarding.cta.addRestricted")
    ).toBeNull();
  });

  it("should navigate to restricted mode onboarding keeping the entry point when action button is pressed", () => {
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
      .mockReturnValue(true);

    const { getByTestId } = renderComponent({
      page: 0,
      entryPoint: ITW_ROUTES.ISSUANCE.EID_RESULT
    });

    const button = getByTestId("restricted-action-testID");

    fireEvent.press(button);

    expect(mockReplace).toHaveBeenCalledWith(ITW_ROUTES.L2_ONBOARDING, {
      entryPoint: ITW_ROUTES.ISSUANCE.EID_RESULT
    });
  });

  it("shows the upgrade banner after the three L2 documents for a missing CIE/PIN fallback", () => {
    mockL2Catalogue();
    const {
      getAllByTestId,
      getByTestId,
      getByText,
      queryByTestId,
      queryByText
    } = renderComponent({ page: 0 }, fallbackState);

    expect(
      getAllByTestId(/ModuleTestID$|itwL2FallbackUpgradeBannerTestID/).map(
        element => element.props.testID
      )
    ).toEqual([
      ...restrictedTypes.map(type => `${type}ModuleTestID`),
      "itwL2FallbackUpgradeBannerTestID"
    ]);
    expect(
      getByText(I18n.t("features.itWallet.onboarding.fallbackBanner.title"))
    ).toBeTruthy();
    expect(
      queryByText(I18n.t("features.wallet.onboarding.no-nfc-banner.content"))
    ).toBeNull();
    expect(queryByTestId("restricted-action-testID")).toBeNull();
    fireEvent.press(getByTestId("itwL2FallbackUpgradeBannerTestID"));
    expect(mockNavigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
      screen: ITW_ROUTES.DISCOVERY.INFO,
      params: { level: "l3" }
    });
  });

  it("never shows the upgrade banner together with the NFC alert when activation is disabled", () => {
    jest
      .spyOn(preferencesSelectors, "itwIsActivationDisabledSelector")
      .mockReturnValue(true);
    mockL2Catalogue();

    const { queryByTestId, queryByText, getByText } = renderComponent(
      { page: 0 },
      fallbackState
    );

    expect(queryByTestId("itwL2FallbackUpgradeBannerTestID")).toBeNull();
    expect(
      queryByText(I18n.t("features.itWallet.onboarding.fallbackBanner.title"))
    ).toBeNull();
    expect(
      getByText(I18n.t("features.wallet.onboarding.no-nfc-banner.content"))
    ).toBeTruthy();
    expect(
      getByText(I18n.t("features.wallet.onboarding.no-nfc-banner.cta"))
    ).toBeTruthy();
  });

  test.each([
    { name: "other cards tab", page: 1, itwEnabled: true, l3Enabled: true },
    { name: "IT-Wallet disabled", page: 0, itwEnabled: false, l3Enabled: true },
    { name: "L3 disabled", page: 0, itwEnabled: true, l3Enabled: false }
  ])(
    "hides the fallback upgrade banner for $name",
    ({ page, itwEnabled, l3Enabled }) => {
      jest
        .spyOn(remoteConfigSelectors, "isItwEnabledSelector")
        .mockReturnValue(itwEnabled);
      jest
        .spyOn(preferencesSelectors, "itwIsFiscalCodeWhitelisted")
        .mockReturnValue(l3Enabled);
      const { queryByTestId } = renderComponent({ page }, fallbackState);
      expect(queryByTestId("itwL2FallbackUpgradeBannerTestID")).toBeNull();
    }
  );

  it("does not show the fallback upgrade banner for a non-fallback DocIO wallet", () => {
    const { queryByTestId } = renderComponent({ page: 0 });
    expect(queryByTestId("itwL2FallbackUpgradeBannerTestID")).toBeNull();
    expect(queryByTestId("restricted-action-testID")).toBeTruthy();
  });

  it("does not offer the reduced screen for an active IT-Wallet", () => {
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
      .mockReturnValue(true);
    const { queryByTestId } = renderComponent({ page: 0 });
    expect(queryByTestId("restricted-action-testID")).toBeNull();
  });

  it("uses the offline guard for fallback upgrade activation", () => {
    jest
      .spyOn(connectivitySelectors, "isConnectedSelector")
      .mockReturnValue(false);
    const { getByTestId } = renderComponent({ page: 0 }, fallbackState);
    fireEvent.press(getByTestId("itwL2FallbackUpgradeBannerTestID"));
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it("issues fallback documents directly instead of restarting L3 activation", () => {
    const actor = createActor(itwCredentialIssuanceMachine, {
      input: { deps: testCredentialIssuanceDeps() }
    });
    const send = jest.spyOn(actor, "send").mockImplementation(jest.fn());
    jest
      .spyOn(ItwCredentialIssuanceMachineContext, "useActorRef")
      .mockReturnValue(actor);
    const { getByTestId } = renderComponent({ page: 0 }, fallbackState);
    fireEvent.press(
      getByTestId(`${CredentialType.DRIVING_LICENSE}ModuleTestID`)
    );

    expect(send).toHaveBeenCalledWith({
      type: "select-credential",
      credentialType: CredentialType.DRIVING_LICENSE,
      mode: "issuance"
    });
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  describe("obtained credentials", () => {
    const mdl = CredentialType.DRIVING_LICENSE;
    const ts = CredentialType.EUROPEAN_HEALTH_INSURANCE_CARD;
    const degree = CredentialType.EDUCATION_DEGREE;

    const mockBottomSheetPresent = jest.fn();

    beforeEach(() => {
      jest
        .spyOn(bottomSheet, "useIOBottomSheetModal")
        .mockImplementation(({ component }) => ({
          present: mockBottomSheetPresent,
          dismiss: jest.fn(),
          bottomSheet: <>{component}</>
        }));
    });

    const mockObtained = (typesToUpgrade: Array<string>) => {
      jest
        .spyOn(catalogueSelectors, "itwAvailableCredentialsListSelector")
        .mockReturnValue([degree, mdl, ts].map(type => ({ type, name: type })));
      jest
        .spyOn(credentialsSelectors, "makeItwCredentialsByPresenceSelector")
        .mockReturnValue((() => ({
          obtained: [mdl, ts].map(type => ({ type, name: type })),
          notObtained: [{ type: degree, name: degree }]
        })) as unknown as ReturnType<
          typeof credentialsSelectors.makeItwCredentialsByPresenceSelector
        >);
      jest
        .spyOn(credentialsSelectors, "itwCredentialsTypesSelector")
        .mockReturnValue([mdl, ts]);
      jest
        .spyOn(commonSelectors, "itwCredentialToUpgradeTypesSelector")
        .mockReturnValue(typesToUpgrade);
    };

    beforeEach(() => {
      // Obtained credentials are listed only to IT-Wallet users
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(true);
    });

    it("hides the obtained credentials from a Documenti su IO wallet", () => {
      jest
        .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
        .mockReturnValue(false);
      mockObtained([mdl]);
      const { getAllByTestId, queryByText } = renderComponent({ page: 0 });

      expect(moduleTestIDs(getAllByTestId)).toEqual([`${degree}ModuleTestID`]);
      expect(
        queryByText(I18n.t("features.wallet.onboarding.l3-sections.added"))
      ).toBeNull();
      expect(
        queryByText(I18n.t("features.itWallet.card.status.upgradePending"))
      ).toBeNull();
    });

    const moduleTestIDs = (getAllByTestId: (id: RegExp) => Array<any>) =>
      getAllByTestId(/ModuleTestID$/).map(element => element.props.testID);

    it("lists the up to date credentials after the available ones", () => {
      mockObtained([]);
      const { getAllByTestId, getByText, getAllByText } = renderComponent({
        page: 0
      });

      expect(moduleTestIDs(getAllByTestId)).toEqual(
        [degree, mdl, ts].map(type => `${type}ModuleTestID`)
      );
      expect(
        getByText(I18n.t("features.wallet.onboarding.l3-sections.added"))
      ).toBeTruthy();
      expect(
        getAllByText(I18n.t("features.wallet.onboarding.badge.valid"))
      ).toHaveLength(2);
    });

    it("lists the credentials to upgrade first among the available ones", () => {
      mockObtained([mdl]);
      const { getAllByTestId, getByText } = renderComponent({ page: 0 });

      expect(moduleTestIDs(getAllByTestId)).toEqual(
        [mdl, degree, ts].map(type => `${type}ModuleTestID`)
      );
      expect(
        getByText(I18n.t("features.itWallet.card.status.upgradePending"))
      ).toBeTruthy();
    });

    it("hides the added section when every obtained credential must be upgraded", () => {
      mockObtained([mdl, ts]);
      const { queryByText } = renderComponent({ page: 0 });

      expect(
        queryByText(I18n.t("features.wallet.onboarding.l3-sections.added"))
      ).toBeNull();
    });

    test.each([
      {
        name: "new credential",
        upgrade: [],
        type: degree,
        expected: { wallet_item: "ITW_ED", credential_status: "not_available" }
      },
      {
        name: "up to date credential",
        upgrade: [],
        type: ts,
        expected: { wallet_item: "ITW_TS_V3", credential_status: "valid" }
      },
      {
        name: "credential to upgrade",
        upgrade: [mdl],
        type: mdl,
        expected: { wallet_item: "ITW_PG_V3", credential_status: "not_valid" }
      }
    ])("tracks the selection of a $name", ({ upgrade, type, expected }) => {
      const trackSpy = jest
        .spyOn(analytics, "trackItwWalletSelectItem")
        .mockImplementation(jest.fn());
      mockObtained(upgrade);
      const { getByTestId } = renderComponent({ page: 0 });

      fireEvent.press(getByTestId(`${type}ModuleTestID`));

      expect(trackSpy).toHaveBeenCalledTimes(1);
      expect(trackSpy).toHaveBeenCalledWith(expect.objectContaining(expected));
    });

    it("tracks the entry point received as route param", () => {
      const trackSpy = jest
        .spyOn(analytics, "trackItwWalletSelectItem")
        .mockImplementation(jest.fn());
      mockObtained([]);
      const { getByTestId } = renderComponent({
        page: 0,
        entryPoint: ITW_ROUTES.ISSUANCE.EID_RESULT
      });

      fireEvent.press(getByTestId(`${degree}ModuleTestID`));

      expect(trackSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          add_entry_point: ITW_ROUTES.ISSUANCE.EID_RESULT
        })
      );
    });

    it("opens the detail of an up to date credential", () => {
      mockObtained([]);
      const { getByTestId } = renderComponent({ page: 0 });

      fireEvent.press(getByTestId(`${ts}ModuleTestID`));

      expect(mockNavigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
        screen: ITW_ROUTES.PRESENTATION.CREDENTIAL_DETAIL,
        params: { credentialType: ts }
      });
    });

    it("upgrades a credential from the upgrade bottom sheet", () => {
      mockObtained([mdl]);
      const { getByTestId, getByText } = renderComponent({ page: 0 });

      fireEvent.press(getByTestId(`${mdl}ModuleTestID`));
      expect(mockBottomSheetPresent).toHaveBeenCalled();
      expect(mockNavigate).not.toHaveBeenCalled();

      fireEvent.press(
        getByText(
          I18n.t("features.itWallet.modal.credentialUpgrade.primaryButton")
        )
      );
      expect(mockNavigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
        screen: ITW_ROUTES.ISSUANCE.CREDENTIAL_TRUST_ISSUER,
        params: { credentialType: mdl, isUpgrade: true }
      });
    });
  });

  test.each([
    {
      description: "renders DegreeCertificates when env is pre",
      env: "pre",
      shouldRender: true
    },
    {
      description: "renders DegreeCertificates when env is prod",
      env: "prod",
      shouldRender: true
    }
  ])("DegreeCertificates module: $description", ({ env, shouldRender }) => {
    jest.spyOn(envSelectors, "selectItwEnv").mockReturnValue(env as EnvType);

    const { queryByTestId } = renderComponent({ page: 0 });

    const testID = `${CredentialType.EDUCATION_DEGREE}ModuleTestID`;

    if (shouldRender) {
      expect(queryByTestId(testID)).toBeTruthy();
    } else {
      expect(queryByTestId(testID)).toBeNull();
    }
  });
});

const renderComponent = (
  params?: ItwCardOnboardingL3NavigationParams,
  globalState = initialState
) => {
  const mockStore = configureMockStore<GlobalState>();
  const store: ReturnType<typeof mockStore> = mockStore(globalState);

  const logic = itwCredentialIssuanceMachine.provide({
    actions: {
      onInit: jest.fn()
    }
  });

  return renderScreenWithNavigationStoreContext<GlobalState>(
    () => (
      <ItwCredentialIssuanceMachineContext.Provider
        logic={logic}
        options={{ input: { deps: testCredentialIssuanceDeps() } }}
      >
        <ItwCardOnboardingL3Screen
          navigation={{} as any}
          route={{ key: "x", name: ITW_ROUTES.L3_ONBOARDING, params } as any}
        />
      </ItwCredentialIssuanceMachineContext.Provider>
    ),
    ITW_ROUTES.L3_ONBOARDING,
    params ?? {},
    store
  );
};
