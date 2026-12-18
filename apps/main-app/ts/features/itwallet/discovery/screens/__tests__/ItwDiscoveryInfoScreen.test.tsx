import { fireEvent, within } from "@testing-library/react-native";
import I18n from "i18next";
import configureMockStore from "redux-mock-store";

import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { GlobalState } from "../../../../../store/reducers/types";
import { ITW_PRIVACY_URL, ITW_TOS_URL } from "../../../../../urls";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import * as urlUtils from "../../../../../utils/url";
import * as identificationSelectors from "../../../identification/common/store/selectors";
import { EidIssuanceLevel } from "../../../machine/eid/context";
import { itwEidIssuanceMachine } from "../../../machine/eid/machine";
import { ItwEidIssuanceMachineContext } from "../../../machine/eid/provider";
import { testEidIssuanceDeps } from "../../../machine/utils/testDeps";
import { ITW_ROUTES } from "../../../navigation/routes";
import {
  ItwDiscoveryInfoScreen,
  ItwDiscoveryInfoScreenProps
} from "../ItwDiscoveryInfoScreen";

jest.unmock("@io-app/design-system");

describe("ItwDiscoveryInfoScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render ItwDiscoveryInfoComponent for level l3", () => {
    jest
      .spyOn(identificationSelectors, "itwHasNfcFeatureSelector")
      .mockReturnValue(true);
    const { getByTestId } = renderComponent("l3");
    expect(getByTestId("itwDiscoveryInfoComponentTestID")).toBeTruthy();
  });

  it("should render both IT-Wallet actions in the fixed footer for level l3", () => {
    jest
      .spyOn(identificationSelectors, "itwHasNfcFeatureSelector")
      .mockReturnValue(true);
    const { getByTestId } = renderComponent("l3");
    const footer = within(
      getByTestId("itwDiscoveryInfoComponentTestID-actions")
    );

    expect(
      footer.getByLabelText(
        I18n.t("features.itWallet.discovery.screen.itw.actions.primary")
      )
    ).toBeTruthy();
    expect(
      footer.getByLabelText(
        I18n.t("features.itWallet.discovery.screen.itw.actions.secondary")
      )
    ).toBeTruthy();
  });

  test.each([
    {
      name: "privacy policy",
      label: "Informativa Privacy",
      url: ITW_PRIVACY_URL
    },
    {
      name: "terms of service",
      label: "Termini e Condizioni d'uso",
      url: ITW_TOS_URL
    }
  ])("should open the IT-Wallet $name link for level l3", ({ label, url }) => {
    jest
      .spyOn(identificationSelectors, "itwHasNfcFeatureSelector")
      .mockReturnValue(true);
    const openWebUrlSpy = jest
      .spyOn(urlUtils, "openWebUrl")
      .mockImplementation(jest.fn());
    const { getByText } = renderComponent("l3");

    const link = getByText(label);
    expect(link.props.accessibilityRole).toBe("link");

    fireEvent.press(link);
    expect(openWebUrlSpy).toHaveBeenCalledWith(url, expect.any(Function));
  });

  it("should render ItwNfcNotSupportedComponent for level l3 when NFC is not supported", () => {
    jest
      .spyOn(identificationSelectors, "itwHasNfcFeatureSelector")
      .mockReturnValue(false);
    const { getByTestId } = renderComponent("l3");
    expect(getByTestId("itwnfcNotSupportedComponentTestID")).toBeTruthy();
  });

  it("should render ItwDiscoveryInfoFallbackComponent for level l2-fallback", () => {
    const { getByTestId } = renderComponent("l2-fallback");
    expect(getByTestId("itwDiscoveryInfoFallbackComponentTestID")).toBeTruthy();
  });

  test.each([undefined, "l2"] as const)(
    "should render ItwDiscoveryInfoLegacyComponent for level %s",
    level => {
      const { getByTestId } = renderComponent(level);
      expect(getByTestId("itwDiscoveryInfoLegacyComponentTestID")).toBeTruthy();
    }
  );
});

const renderComponent = (level: EidIssuanceLevel | undefined) => {
  const globalState = appReducer(undefined, applicationChangeState("active"));
  const mockStore = configureMockStore<GlobalState>();
  const store: ReturnType<typeof mockStore> = mockStore(globalState);

  const WrappedComponent = (props: ItwDiscoveryInfoScreenProps) => {
    const logic = itwEidIssuanceMachine.provide({
      actions: {
        onInit: jest.fn(),
        navigateToTosScreen: () => undefined,
        trackIntroScreen: jest.fn()
      }
    });

    return (
      <ItwEidIssuanceMachineContext.Provider
        logic={logic}
        options={{ input: { deps: testEidIssuanceDeps() } }}
      >
        <ItwDiscoveryInfoScreen {...props} />
      </ItwEidIssuanceMachineContext.Provider>
    );
  };

  return renderScreenWithNavigationStoreContext<GlobalState>(
    WrappedComponent,
    ITW_ROUTES.DISCOVERY.INFO,
    { level },
    store
  );
};
