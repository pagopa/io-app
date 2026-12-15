import { fireEvent } from "@testing-library/react-native";
import I18n from "i18next";
import configureMockStore from "redux-mock-store";

import ROUTES from "../../../../../navigation/routes";
import { applicationChangeState } from "../../../../../store/actions/application";
import { startupLoadSuccess } from "../../../../../store/actions/startup";
import { appReducer } from "../../../../../store/reducers";
import { StartupStatusEnum } from "../../../../../store/reducers/startup";
import { GlobalState } from "../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import * as itwCommonSelectors from "../../../common/store/selectors";
import * as credentialsSelectors from "../../../credentials/store/selectors";
import * as credentialsCatalogueSelectors from "../../../credentialsCatalogue/store/selectors";
import * as issuanceAnalytics from "../../../issuance/analytics";
import * as lifecycleSelectors from "../../../lifecycle/store/selectors";
import { ITW_ROUTES } from "../../../navigation/routes";
import { ItwIssuanceCredentialLandingScreen } from "../ItwIssuanceCredentialLandingScreen";

const mockReplace = jest.fn();
const mockNavigate = jest.fn();
const mockPopToTop = jest.fn();
const mockPopTo = jest.fn();
const mockTrackItwAlreadyHasCredential = jest.fn();

jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual("@react-navigation/native"),
  useNavigation: () => ({
    addListener: jest.fn(),
    replace: mockReplace,
    navigate: mockNavigate,
    popToTop: mockPopToTop,
    popTo: mockPopTo
  })
}));

jest.mock("../../analytics", () => ({
  ...jest.requireActual("../../analytics"),
  trackItwAlreadyHasCredential: (credential: unknown) =>
    mockTrackItwAlreadyHasCredential(credential)
}));

describe("ItwIssuanceCredentialLandingScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("waits for authenticated startup before navigating or tracking", () => {
    mockSelectors({ credentialStatus: "valid" });

    const { getByText } = renderComponent(StartupStatusEnum.INITIAL);

    expect(getByText(I18n.t("global.genericWaiting"))).toBeTruthy();
    expect(mockReplace).not.toHaveBeenCalled();
    expect(mockTrackItwAlreadyHasCredential).not.toHaveBeenCalled();
  });

  describe("Navigation scenarios", () => {
    test.each`
      credentialStatus | pidStatus    | isItwValid | isWhitelisted | expectedRoute                                  | expectedParams
      ${undefined}     | ${undefined} | ${false}   | ${false}      | ${ITW_ROUTES.DISCOVERY.INFO}                   | ${{ animationEnabled: false, level: "l2", credentialType: "mDL" }}
      ${undefined}     | ${undefined} | ${false}   | ${true}       | ${ITW_ROUTES.DISCOVERY.INFO}                   | ${{ animationEnabled: false, level: "l3", credentialType: "mDL" }}
      ${undefined}     | ${undefined} | ${true}    | ${false}      | ${ITW_ROUTES.ISSUANCE.CREDENTIAL_TRUST_ISSUER} | ${{ animationEnabled: false, credentialType: "mDL" }}
      ${undefined}     | ${undefined} | ${true}    | ${true}       | ${ITW_ROUTES.ISSUANCE.CREDENTIAL_TRUST_ISSUER} | ${{ animationEnabled: false, credentialType: "mDL" }}
      ${"jwtExpired"}  | ${undefined} | ${false}   | ${false}      | ${ITW_ROUTES.DISCOVERY.INFO}                   | ${{ animationEnabled: false, level: "l2", credentialType: "mDL" }}
      ${"jwtExpiring"} | ${undefined} | ${true}    | ${false}      | ${ITW_ROUTES.ISSUANCE.CREDENTIAL_TRUST_ISSUER} | ${{ animationEnabled: false, credentialType: "mDL" }}
    `(
      "navigates to $expectedRoute when credentialStatus=$credentialStatus, pidStatus=$pidStatus, isItwValid=$isItwValid, isWhitelisted=$isWhitelisted",
      ({
        credentialStatus,
        pidStatus,
        isItwValid,
        isWhitelisted,
        expectedRoute,
        expectedParams
      }) => {
        mockSelectors({
          credentialStatus,
          pidStatus,
          isItwValid,
          isWhitelisted
        });

        renderComponent();

        expect(mockReplace).toHaveBeenCalledWith(expectedRoute, expectedParams);
      }
    );
  });

  describe("Credential already valid UI", () => {
    it("renders the credential already updated screen", () => {
      mockSelectors({ credentialStatus: "valid" });

      const { getByText } = renderComponent();

      expect(
        getByText(
          I18n.t("features.itWallet.issuance.credentialAlreadyUpdated.title")
        )
      ).toBeTruthy();
      expect(mockReplace).not.toHaveBeenCalled();
    });

    it("tracks the already updated KO when the credential is already valid", () => {
      mockSelectors({ credentialStatus: "valid" });

      renderComponent();

      expect(mockTrackItwAlreadyHasCredential).toHaveBeenCalledWith(
        "ITW_PG_V2"
      );
    });

    it("primary action navigates to wallet home", () => {
      mockSelectors({ credentialStatus: "valid" });

      const { getByText } = renderComponent();

      fireEvent.press(
        getByText(
          I18n.t("features.itWallet.issuance.credentialAlreadyUpdated.action")
        )
      );

      expect(mockPopTo).toHaveBeenCalledWith(ROUTES.MAIN, {
        screen: ROUTES.WALLET_HOME,
        params: {}
      });
    });

    it("secondary action calls popToTop", () => {
      mockSelectors({ credentialStatus: "valid" });

      const { getByText } = renderComponent();

      fireEvent.press(getByText(I18n.t("global.buttons.close")));

      expect(mockPopToTop).toHaveBeenCalled();
    });
  });

  describe("EID expired/expiring UI", () => {
    it.each(["jwtExpired", "jwtExpiring"] as const)(
      "renders the confirm identity screen when pidStatus=%s",
      pidStatus => {
        mockSelectors({ pidStatus });

        const { getByText } = renderComponent();

        expect(
          getByText(
            I18n.t("features.itWallet.issuance.confirmIdentity.primaryAction")
          )
        ).toBeTruthy();
        expect(mockReplace).not.toHaveBeenCalled();
      }
    );

    it("primary action navigates to identification with level l2 when not whitelisted", () => {
      mockSelectors({ pidStatus: "jwtExpired", isWhitelisted: false });

      const { getByText } = renderComponent();

      fireEvent.press(
        getByText(
          I18n.t("features.itWallet.issuance.confirmIdentity.primaryAction")
        )
      );

      expect(mockNavigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
        screen: ITW_ROUTES.IDENTIFICATION.MODE_SELECTION,
        params: {
          eidReissuing: true,
          credentialType: "mDL",
          level: "l2"
        }
      });
    });

    it("primary action navigates to the IT-Wallet upgrade when whitelisted with Documenti su IO", () => {
      mockSelectors({
        pidStatus: "jwtExpired",
        isItwValid: true,
        isItwL3: false,
        isWhitelisted: true
      });

      const { getByText } = renderComponent();

      fireEvent.press(
        getByText(
          I18n.t("features.itWallet.issuance.confirmIdentity.primaryAction")
        )
      );

      expect(mockNavigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
        screen: ITW_ROUTES.DISCOVERY.INFO,
        params: {
          level: "l3",
          credentialType: "mDL"
        }
      });
    });

    it("primary action navigates to identification with level l3 when IT-Wallet is active", () => {
      mockSelectors({
        pidStatus: "jwtExpired",
        isItwValid: true,
        isItwL3: true,
        isWhitelisted: true
      });

      const { getByText } = renderComponent();

      fireEvent.press(
        getByText(
          I18n.t("features.itWallet.issuance.confirmIdentity.primaryAction")
        )
      );

      expect(mockNavigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
        screen: ITW_ROUTES.IDENTIFICATION.MODE_SELECTION,
        params: {
          eidReissuing: true,
          credentialType: "mDL",
          level: "l3"
        }
      });
    });

    it("secondary action calls popToTop", () => {
      mockSelectors({ pidStatus: "jwtExpiring" });

      const { getByText } = renderComponent();

      fireEvent.press(
        getByText(
          I18n.t("features.itWallet.issuance.confirmIdentity.secondaryAction")
        )
      );

      expect(mockPopToTop).toHaveBeenCalled();
    });
  });

  describe("Priority: EID expiring > credential valid", () => {
    it("shows confirm identity UI when both credential is valid and EID is expired", () => {
      mockSelectors({
        credentialStatus: "valid",
        pidStatus: "jwtExpired"
      });

      const { getByText, queryByText } = renderComponent();

      expect(
        getByText(
          I18n.t("features.itWallet.issuance.confirmIdentity.primaryAction")
        )
      ).toBeTruthy();
      expect(
        queryByText(
          I18n.t("features.itWallet.issuance.credentialAlreadyUpdated.title")
        )
      ).toBeNull();
      expect(mockReplace).not.toHaveBeenCalled();
    });
  });

  describe("Introduction content routing", () => {
    it("navigates to the introduction screen when the credential has intro content", () => {
      mockSelectors({ isItwValid: true, hasIntroContent: true });

      renderComponent();

      expect(mockReplace).toHaveBeenCalledWith(
        ITW_ROUTES.ISSUANCE.CREDENTIAL_INTRODUCTION,
        { animationEnabled: false, credentialType: "mDL" }
      );
    });

    it("navigates to the trust issuer screen when the credential has no intro content", () => {
      mockSelectors({ isItwValid: true, hasIntroContent: false });

      renderComponent();

      expect(mockReplace).toHaveBeenCalledWith(
        ITW_ROUTES.ISSUANCE.CREDENTIAL_TRUST_ISSUER,
        { animationEnabled: false, credentialType: "mDL" }
      );
    });
  });

  describe("Landing error screen", () => {
    it("renders the error screen as fallback", () => {
      mockSelectors({
        credentialStatus: undefined,
        pidStatus: undefined,
        isItwValid: true
      });

      const { getByText } = renderComponent();

      expect(
        getByText(I18n.t(`features.itWallet.issuance.landingError.title`))
      ).toBeTruthy();
    });

    it("primary action navigates to CTA message", () => {
      mockSelectors({
        credentialStatus: undefined,
        pidStatus: undefined,
        isItwValid: true
      });

      const { getByText } = renderComponent();

      fireEvent.press(
        getByText(I18n.t(`features.itWallet.issuance.landingError.action`))
      );

      expect(mockPopToTop).toHaveBeenCalled();
    });

    it("does not track failure analytics when navigation occurs", () => {
      const trackSpy = jest.spyOn(
        issuanceAnalytics,
        "trackItwIssuanceFromMsgFailure"
      );

      mockSelectors({
        credentialStatus: undefined,
        pidStatus: undefined,
        isItwValid: true
      });

      renderComponent();

      expect(mockReplace).toHaveBeenCalled();
      expect(trackSpy).not.toHaveBeenCalled();
    });
  });
});

type MockSelectorOptions = {
  credentialStatus?: string;
  hasIntroContent?: boolean;
  isItwL3?: boolean;
  isItwValid?: boolean;
  isWhitelisted?: boolean;
  pidStatus?: string;
};

const mockSelectors = ({
  credentialStatus,
  pidStatus,
  isItwValid = false,
  isItwL3 = false,
  isWhitelisted = false,
  hasIntroContent = false
}: MockSelectorOptions = {}) => {
  jest
    .spyOn(lifecycleSelectors, "itwLifecycleIsValidSelector")
    .mockReturnValue(isItwValid);
  jest
    .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
    .mockReturnValue(isItwL3);
  jest
    .spyOn(itwCommonSelectors, "itwIsL3EnabledSelector")
    .mockReturnValue(isWhitelisted);
  jest
    .spyOn(credentialsSelectors, "itwCredentialStatusSelector")
    .mockImplementation(() => ({ status: credentialStatus }) as any);
  jest
    .spyOn(credentialsSelectors, "itwCredentialsEidStatusSelector")
    .mockReturnValue(pidStatus as any);
  jest
    .spyOn(credentialsCatalogueSelectors, "itwCredentialIntroContentSelector")
    .mockReturnValue(() => (hasIntroContent ? "intro content" : undefined));
};

const renderComponent = (startupStatus = StartupStatusEnum.AUTHENTICATED) => {
  const stateAfterApplicationChange = appReducer(
    undefined,
    applicationChangeState("active")
  );
  const globalState = appReducer(
    stateAfterApplicationChange,
    startupLoadSuccess(startupStatus)
  );
  const mockStore = configureMockStore<GlobalState>();
  const store = mockStore(globalState);

  return renderScreenWithNavigationStoreContext<GlobalState>(
    ItwIssuanceCredentialLandingScreen,
    ITW_ROUTES.LANDING.CREDENTIAL_ISSUANCE,
    { credentialType: "mDL" },
    store
  );
};
