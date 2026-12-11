import { act, fireEvent } from "@testing-library/react-native";
import I18n from "i18next";
import { createStore } from "redux";
import configureMockStore from "redux-mock-store";

import { mixpanelTrack } from "../../../../../mixpanel";
import * as NavigationService from "../../../../../navigation/NavigationService";
import ROUTES from "../../../../../navigation/routes";
import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { GlobalState } from "../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import * as lifecycleSelectors from "../../../lifecycle/store/selectors";
import { ITW_ROUTES } from "../../../navigation/routes";
import { itwCloseBanner } from "../../store/actions/banners";
import * as selectors from "../../store/selectors";
import { ItwWalletReadyBanner } from "../ItwWalletReadyBanner";

jest.mock("../../../../../mixpanel", () => ({
  mixpanelTrack: jest.fn()
}));

const mockNavigate = jest.fn();
jest.mock("../../../../../navigation/params/AppParamsList", () => ({
  useIONavigation: () => ({ navigate: mockNavigate })
}));

const expectedBannerProperties = {
  banner_id: "itwAddCredential",
  banner_page: "WALLET_HOME",
  banner_landing: "ITW_CARD_ONBOARDING",
  event_category: "UX"
};

describe("ItwWalletReadyBanner", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
    jest
      .spyOn(NavigationService, "useCurrentRouteName")
      .mockReturnValue(ROUTES.WALLET_HOME);
    jest
      .spyOn(selectors, "itwWalletReadyBannerIdSelector")
      .mockReturnValue("itwAddCredential");
  });

  it("should not render", () => {
    jest
      .spyOn(selectors, "itwShouldRenderWalletReadyBannerSelector")
      .mockReturnValue(false);

    const { queryByTestId } = renderComponent();
    expect(queryByTestId("itwWalletReadyBannerTestID")).toBeNull();
    expect(mixpanelTrack).not.toHaveBeenCalled();
  });

  test.each`
    isItWallet | titleKey                                                        | contentKey
    ${true}    | ${"features.itWallet.issuance.emptyWallet.readyBanner.title"}   | ${"features.itWallet.issuance.emptyWallet.readyBanner.content"}
    ${false}   | ${"features.itWallet.issuance.emptyWallet.readyBannerL2.title"} | ${"features.itWallet.issuance.emptyWallet.readyBannerL2.content"}
  `(
    "should render the expected banner when isItWallet is $isItWallet",
    ({ isItWallet, titleKey, contentKey }) => {
      jest
        .spyOn(selectors, "itwShouldRenderWalletReadyBannerSelector")
        .mockReturnValue(true);
      jest
        .spyOn(selectors, "itwShouldRenderNewItWalletSelector")
        .mockReturnValue(isItWallet);

      const component = renderComponent();
      const properties = {
        ...expectedBannerProperties,
        ...(isItWallet ? { banner_campaign: I18n.t(titleKey) } : {})
      };

      expect(component.getByText(I18n.t(titleKey))).toBeTruthy();
      expect(component.getByText(I18n.t(contentKey))).toBeTruthy();
      expect(component.toJSON()).toMatchSnapshot();
      expect(mixpanelTrack).toHaveBeenCalledTimes(1);
      expect(mixpanelTrack).toHaveBeenCalledWith("BANNER", {
        ...properties,
        event_type: "screen_view",
        flow: undefined
      });

      fireEvent.press(
        component.getByText(
          I18n.t("features.itWallet.issuance.emptyWallet.readyBanner.action")
        )
      );

      expect(mixpanelTrack).toHaveBeenCalledTimes(2);
      expect(mixpanelTrack).toHaveBeenLastCalledWith("TAP_BANNER", {
        ...properties,
        event_type: "action",
        flow: undefined
      });
      expect(mockNavigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
        screen: expectedBannerProperties.banner_landing,
        params: { entryPoint: ROUTES.WALLET_HOME }
      });
    }
  );

  test.each([
    {
      name: "empty wallet",
      bannerId: "itwAddCredential" as const,
      key: "readyBanner" as const
    },
    {
      name: "one document",
      bannerId: "itwCompleteWallet" as const,
      key: "completeBanner" as const
    }
  ])("tracks and closes the $name banner", ({ bannerId, key }) => {
    jest
      .spyOn(selectors, "itwShouldRenderWalletReadyBannerSelector")
      .mockReturnValue(true);
    jest
      .spyOn(selectors, "itwShouldRenderNewItWalletSelector")
      .mockReturnValue(true);
    jest
      .spyOn(selectors, "itwWalletReadyBannerIdSelector")
      .mockReturnValue(bannerId);
    jest
      .spyOn(lifecycleSelectors, "itwLifecycleIsITWalletValidSelector")
      .mockReturnValue(true);
    const component = renderComponent();
    const properties = {
      banner_id: bannerId,
      banner_page: ROUTES.WALLET_HOME,
      banner_landing: ITW_ROUTES.L3_ONBOARDING,
      banner_campaign: I18n.t(
        `features.itWallet.issuance.emptyWallet.${key}.title`
      ),
      event_category: "UX",
      flow: undefined
    };
    expect(
      component.getByText(
        I18n.t(`features.itWallet.issuance.emptyWallet.${key}.content`)
      )
    ).toBeTruthy();
    expect(mixpanelTrack).toHaveBeenLastCalledWith("BANNER", {
      ...properties,
      event_type: "screen_view"
    });
    fireEvent.press(
      component.getByText(
        I18n.t("features.itWallet.issuance.emptyWallet.readyBanner.action")
      )
    );
    expect(mixpanelTrack).toHaveBeenLastCalledWith("TAP_BANNER", {
      ...properties,
      event_type: "action"
    });
    expect(mockNavigate).toHaveBeenLastCalledWith(ITW_ROUTES.MAIN, {
      screen: ITW_ROUTES.L3_ONBOARDING,
      params: { entryPoint: ROUTES.WALLET_HOME }
    });
    fireEvent.press(component.getByLabelText(I18n.t("global.buttons.close")));
    expect(mixpanelTrack).toHaveBeenLastCalledWith("CLOSE_BANNER", {
      ...properties,
      event_type: "action"
    });
    expect(component.store.getActions()).toContainEqual(
      itwCloseBanner(bannerId)
    );
  });

  it("tracks the new variant while focused without duplicate impressions on unrelated updates", () => {
    jest
      .spyOn(selectors, "itwShouldRenderWalletReadyBannerSelector")
      .mockReturnValue(true);
    jest
      .spyOn(selectors, "itwShouldRenderNewItWalletSelector")
      .mockReturnValue(true);
    const idSelector = jest
      .spyOn(selectors, "itwWalletReadyBannerIdSelector")
      .mockReturnValue("itwAddCredential");
    const store = createStore(appReducer);
    renderScreenWithNavigationStoreContext(
      ItwWalletReadyBanner,
      ROUTES.WALLET_HOME,
      {},
      store
    );
    expect(mixpanelTrack).toHaveBeenCalledTimes(1);
    idSelector.mockReturnValue("itwCompleteWallet");
    void act(() => {
      store.dispatch(applicationChangeState("active"));
    });
    expect(mixpanelTrack).toHaveBeenCalledTimes(2);
    expect(mixpanelTrack).toHaveBeenLastCalledWith(
      "BANNER",
      expect.objectContaining({ banner_id: "itwCompleteWallet" })
    );
    void act(() => {
      store.dispatch(applicationChangeState("active"));
    });
    expect(mixpanelTrack).toHaveBeenCalledTimes(2);
  });
});

const renderComponent = () => {
  const globalState = appReducer(undefined, applicationChangeState("active"));

  const mockStore = configureMockStore<GlobalState>();
  const store: ReturnType<typeof mockStore> = mockStore(globalState);

  const result = renderScreenWithNavigationStoreContext<GlobalState>(
    ItwWalletReadyBanner,
    ROUTES.WALLET_HOME,
    {},
    store
  );
  return { ...result, store };
};
