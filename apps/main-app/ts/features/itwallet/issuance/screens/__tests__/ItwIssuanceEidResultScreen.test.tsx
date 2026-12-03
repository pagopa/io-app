import { act, fireEvent, waitFor } from "@testing-library/react-native";
import I18n from "i18next";
import { createStore } from "redux";
import { createActor } from "xstate";

import { LoadingScreenContent } from "../../../../../components/screens/LoadingScreenContent";
import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { GlobalState } from "../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import { CredentialMetadata } from "../../../common/utils/itwTypesUtils";
import * as credentialsSelectors from "../../../credentials/store/selectors";
import { Context, EidIssuanceLevel } from "../../../machine/eid/context";
import { itwEidIssuanceMachine } from "../../../machine/eid/machine";
import { ItwEidIssuanceMachineContext } from "../../../machine/eid/provider";
import * as eidSelectors from "../../../machine/eid/selectors";
import {
  testEidIssuanceDeps,
  testMachineStore
} from "../../../machine/utils/testDeps";
import { ITW_ROUTES } from "../../../navigation/routes";
import { trackAddFirstCredential, trackBackToWallet } from "../../analytics";
import { ItwIssuanceEidResultScreen } from "../ItwIssuanceEidResultScreen";

const mockSend = jest.fn();
const mockCredentialSend = jest.fn();
const mockAddListener = jest.fn();
const mockNavigate = jest.fn();

jest.mock("../../../../../navigation/params/AppParamsList", () => {
  const actual = jest.requireActual(
    "../../../../../navigation/params/AppParamsList"
  );
  return {
    ...actual,
    useIONavigation: () => ({
      ...actual.useIONavigation(),
      addListener: mockAddListener,
      navigate: mockNavigate
    })
  };
});

jest.mock("../../analytics", () => ({
  trackAddFirstCredential: jest.fn(),
  trackBackToWallet: jest.fn(),
  trackItwCredentialReissuingFailed: jest.fn()
}));

jest.mock("../../../../../components/screens/LoadingScreenContent", () => ({
  __esModule: true,
  LoadingScreenContent: jest.fn(() => null)
}));

jest.mock("../../../machine/eid/provider", () => {
  const actual = jest.requireActual("../../../machine/eid/provider");
  return {
    ...actual,
    ItwEidIssuanceMachineContext: {
      ...actual.ItwEidIssuanceMachineContext,
      useActorRef: () => ({ send: mockSend })
    }
  };
});

jest.mock("../../../machine/credential/provider", () => {
  const actual = jest.requireActual("../../../machine/credential/provider");
  return {
    ...actual,
    ItwCredentialIssuanceMachineContext: {
      ...actual.ItwCredentialIssuanceMachineContext,
      useActorRef: () => ({ send: mockCredentialSend })
    }
  };
});

describe("ItwIssuanceEidResultScreen", () => {
  // eslint-disable-next-line functional/no-let
  let navigationListeners: Record<string, () => void> = {};

  beforeEach(() => {
    jest.clearAllMocks();
    navigationListeners = {};
    mockAddListener.mockImplementation(
      (event: string, callback: () => void) => {
        navigationListeners = { ...navigationListeners, [event]: callback };
        return jest.fn();
      }
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("IT-Wallet (L3) success confirmations", () => {
    test.each([
      {
        name: "new activation with an empty wallet",
        contextOverrides: {},
        expectedTitle: "features.itWallet.issuance.eidResult.success.itw.title",
        expectedSubtitle:
          "features.itWallet.issuance.eidResult.success.itw.withoutDocuments.subtitle",
        expectedAction:
          "features.itWallet.issuance.eidResult.success.itw.withDocuments.primaryAction"
      },
      {
        name: "upgrade without documents to update, regardless of wallet contents",
        contextOverrides: { mode: "upgrade" as const },
        expectedTitle: "features.itWallet.issuance.eidResult.success.itw.title",
        expectedSubtitle:
          "features.itWallet.issuance.eidResult.success.itw.withoutDocuments.subtitle",
        expectedAction:
          "features.itWallet.issuance.eidResult.success.itw.withDocuments.primaryAction"
      },
      {
        name: "successful document upgrade while the wallet store is empty",
        contextOverrides: {
          mode: "upgrade" as const,
          credentialsToUpgrade: [{} as CredentialMetadata],
          failedCredentials: []
        },
        expectedTitle:
          "features.itWallet.issuance.eidResult.success.itw.withDocuments.title",
        expectedSubtitle:
          "features.itWallet.issuance.eidResult.success.itw.withDocuments.subtitle",
        expectedAction:
          "features.itWallet.issuance.eidResult.success.itw.withDocuments.primaryAction"
      }
    ] as const)(
      "renders the correct confirmation and opens the catalogue for $name",
      ({
        contextOverrides,
        expectedTitle,
        expectedSubtitle,
        expectedAction
      }) => {
        const { getByText, getAllByRole, queryByText, queryByTestId } =
          renderComponent("l3", contextOverrides);
        const primaryAction = I18n.t(expectedAction);

        expect(getByText(I18n.t(expectedTitle))).toBeTruthy();
        expect(getByText(I18n.t(expectedSubtitle))).toBeTruthy();
        expect(getAllByRole("button", { name: primaryAction })).toHaveLength(1);
        expect(
          queryByText(
            I18n.t(
              "features.itWallet.issuance.eidResult.success.secondaryAction"
            )
          )
        ).toBeNull();
        expect(
          queryByTestId("itwActivationSuccessFeedbackBannerTestID")
        ).toBeNull();

        fireEvent.press(getByText(primaryAction));

        expect(mockSend).toHaveBeenCalledTimes(1);
        expect(mockSend).toHaveBeenCalledWith({ type: "add-new-credential" });
        expect(trackAddFirstCredential).toHaveBeenCalledTimes(1);
        expect(trackBackToWallet).not.toHaveBeenCalled();
      }
    );
  });

  describe("IT-Wallet upgrade failures", () => {
    test.each([
      {
        name: "a failed document",
        credentialsToUpgrade: [{} as CredentialMetadata],
        failedCredentials: [{ credentialType: "EuropeanHealthInsuranceCard" }]
      },
      {
        name: "a partial document upgrade",
        credentialsToUpgrade: [
          {} as CredentialMetadata,
          {} as CredentialMetadata
        ],
        failedCredentials: [{ credentialType: "EuropeanHealthInsuranceCard" }]
      },
      {
        name: "multiple failed documents",
        credentialsToUpgrade: [
          {} as CredentialMetadata,
          {} as CredentialMetadata
        ],
        failedCredentials: [
          { credentialType: "EuropeanHealthInsuranceCard" },
          { credentialType: "MDL" }
        ]
      }
    ])(
      "keeps the existing result and wallet action for $name",
      ({ credentialsToUpgrade, failedCredentials }) => {
        const { getByText, queryByText } = renderComponent("l3", {
          mode: "upgrade",
          credentialsToUpgrade,
          failedCredentials: failedCredentials as Array<CredentialMetadata>
        });

        expect(
          getByText(
            I18n.t("features.itWallet.issuance.upgrade.failure.subtitle")
          )
        ).toBeTruthy();
        expect(
          queryByText(
            I18n.t(
              "features.itWallet.issuance.eidResult.success.itw.withDocuments.title"
            )
          )
        ).toBeNull();
        expect(
          queryByText(
            I18n.t("features.itWallet.issuance.eidResult.success.itw.title")
          )
        ).toBeNull();

        fireEvent.press(
          getByText(
            I18n.t("features.itWallet.issuance.upgrade.failure.primaryAction")
          )
        );

        expect(mockSend).toHaveBeenCalledWith({ type: "go-to-wallet" });
        expect(trackAddFirstCredential).not.toHaveBeenCalled();
      }
    );

    it("keeps the loading screen until document upgrades finish", () => {
      jest.spyOn(eidSelectors, "selectIsLoading").mockReturnValue(true);

      const { queryByText } = renderComponent("l3", {
        mode: "upgrade",
        credentialsToUpgrade: [{} as CredentialMetadata]
      });

      expect(LoadingScreenContent).toHaveBeenCalledWith(
        expect.objectContaining({
          title: I18n.t("features.itWallet.issuance.upgrade.loading.title"),
          subtitle: I18n.t(
            "features.itWallet.issuance.upgrade.loading.subtitle"
          )
        }),
        undefined
      );
      expect(
        queryByText(
          I18n.t(
            "features.itWallet.issuance.eidResult.success.itw.withDocuments.title"
          )
        )
      ).toBeNull();
      expect(mockSend).not.toHaveBeenCalled();
    });
  });

  describe("Documenti su IO (L2) flow", () => {
    it("keeps the original success copy regardless of the wallet content", () => {
      jest
        .spyOn(credentialsSelectors, "itwIsWalletEmptySelector")
        .mockReturnValue(true);

      const { getByText, queryByText } = renderComponent("l2");

      expect(
        getByText(I18n.t("features.itWallet.issuance.eidResult.success.title"))
      ).toBeTruthy();
      expect(
        getByText(
          I18n.t("features.itWallet.issuance.eidResult.success.subtitle")
        )
      ).toBeTruthy();
      expect(
        getByText(
          I18n.t("features.itWallet.issuance.eidResult.success.primaryAction")
        )
      ).toBeTruthy();
      expect(
        getByText(
          I18n.t("features.itWallet.issuance.eidResult.success.secondaryAction")
        )
      ).toBeTruthy();
      // The IT-Wallet specific copy must not appear in the L2 flow
      expect(
        queryByText(
          I18n.t("features.itWallet.issuance.eidResult.success.itw.title")
        )
      ).toBeNull();
    });

    it("tracks ITW_ID_V2 when returning to the wallet", () => {
      const { getByText } = renderComponent("l2");

      fireEvent.press(
        getByText(
          I18n.t("features.itWallet.issuance.eidResult.success.secondaryAction")
        )
      );

      expect(trackBackToWallet).toHaveBeenCalledWith({
        credential: "ITW_ID_V2",
        exit_page: ITW_ROUTES.ISSUANCE.EID_RESULT
      });
    });
  });

  // SIW-5129: the reissuance survey is reserved to Documenti su IO (L2) reissuance
  describe("reissuance flow", () => {
    it("renders the reissuance survey banner for Documenti su IO (L2)", () => {
      const { getByTestId } = renderComponent("l2", { mode: "reissuance" });
      expect(getByTestId("itwFeedbackBannerTestID")).toBeTruthy();
    });

    it("does not render the reissuance survey banner for IT-Wallet (L3)", () => {
      const { queryByTestId } = renderComponent("l3", { mode: "reissuance" });
      expect(queryByTestId("itwFeedbackBannerTestID")).toBeNull();
    });
  });

  // SIW-4993: IT-Wallet surveys must never leak into the Documenti su IO fallback flow
  it("does not render any survey banner for the Documenti su IO fallback issuance", () => {
    const { queryByTestId } = renderComponent("l2-fallback", {
      mode: "issuance"
    });
    expect(queryByTestId("itwFeedbackBannerTestID")).toBeNull();
    expect(
      queryByTestId("itwActivationSuccessFeedbackBannerTestID")
    ).toBeNull();
  });

  describe("credential-triggered flow", () => {
    beforeEach(() => {
      jest
        .spyOn(credentialsSelectors, "itwIsWalletEmptySelector")
        .mockReturnValue(false);
    });

    it("resumes the credential offer when the eID issuance was triggered by a credential offer", async () => {
      renderComponent("l3", {
        credentialType: "education_degree",
        credentialOfferUri: "openid-credential-offer://?credential_offer=abc"
      });

      await waitFor(() =>
        expect(mockNavigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
          screen: ITW_ROUTES.ISSUANCE.CREDENTIAL_OFFER_INTRO,
          params: {
            itwCredentialOfferUri:
              "openid-credential-offer://?credential_offer=abc"
          }
        })
      );
      expect(mockCredentialSend).not.toHaveBeenCalled();
    });

    it("starts the catalogue issuance when the eID issuance was triggered by a catalogue credential", async () => {
      renderComponent("l3", { credentialType: "education_degree" });

      await waitFor(() =>
        expect(mockCredentialSend).toHaveBeenCalledWith({
          type: "select-credential",
          mode: "issuance",
          credentialType: "education_degree"
        })
      );
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });

  describe("when the credential issuance flow is aborted", () => {
    beforeEach(() => {
      jest
        .spyOn(credentialsSelectors, "itwIsWalletEmptySelector")
        .mockReturnValue(false);
    });

    test.each([
      { name: "the catalogue", credentialOfferUri: undefined },
      {
        name: "a credential offer",
        credentialOfferUri: "openid-credential-offer://?credential_offer=abc"
      }
    ])(
      "navigates back to the wallet when the user returns to this screen from $name",
      async ({ credentialOfferUri }) => {
        renderComponent("l3", {
          credentialType: "education_degree",
          credentialOfferUri
        });

        await waitFor(() => expect(navigationListeners.blur).toBeDefined());

        act(() => {
          navigationListeners.blur();
          navigationListeners.focus();
        });

        expect(mockSend).toHaveBeenCalledWith({ type: "go-to-wallet" });
      }
    );

    it("does not navigate to the wallet on the first focus", async () => {
      renderComponent("l3", { credentialType: "education_degree" });

      await waitFor(() => expect(navigationListeners.focus).toBeDefined());

      act(() => {
        navigationListeners.focus();
      });

      expect(mockSend).not.toHaveBeenCalledWith({ type: "go-to-wallet" });
    });

    it("does not navigate to the wallet when the flow is not credential driven", async () => {
      renderComponent("l3");

      await waitFor(() => expect(navigationListeners.blur).toBeDefined());

      act(() => {
        navigationListeners.blur();
        navigationListeners.focus();
      });

      expect(mockSend).not.toHaveBeenCalledWith({ type: "go-to-wallet" });
    });
  });
});

const renderComponent = (
  level: EidIssuanceLevel,
  contextOverrides: Partial<Context> = {}
) => {
  const initialState = appReducer(undefined, applicationChangeState("active"));
  const initialSnapshot = createActor(itwEidIssuanceMachine, {
    input: {
      deps: testEidIssuanceDeps({
        store: testMachineStore({ getState: () => initialState })
      })
    }
  }).getSnapshot();
  const snapshot: typeof initialSnapshot = {
    ...initialSnapshot,
    context: {
      ...initialSnapshot.context,
      level,
      ...contextOverrides
    }
  };

  return renderScreenWithNavigationStoreContext<GlobalState>(
    () => (
      <ItwEidIssuanceMachineContext.Provider options={{ snapshot }}>
        <ItwIssuanceEidResultScreen />
      </ItwEidIssuanceMachineContext.Provider>
    ),
    ITW_ROUTES.ISSUANCE.EID_RESULT,
    {},
    createStore(appReducer, initialState as any)
  );
};
