import { StackActions } from "@react-navigation/native";
import { act, fireEvent } from "@testing-library/react-native";
import I18n from "i18next";
import { createStore } from "redux";

import { mixpanelTrack } from "../../../../../mixpanel";
import { navigationRef } from "../../../../../navigation/NavigationService";
import * as appParamsList from "../../../../../navigation/params/AppParamsList";
import ROUTES from "../../../../../navigation/routes";
import { applicationChangeState } from "../../../../../store/actions/application";
import { useIOSelector } from "../../../../../store/hooks";
import { appReducer } from "../../../../../store/reducers";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import { MESSAGES_ROUTES } from "../../../../messages/navigation/routes";
import {
  startProcessingMessageArchivingAction,
  toggleScheduledMessageArchivingAction
} from "../../../../messages/store/actions/archiving";
import { isArchivingDisabledSelector } from "../../../../messages/store/reducers/archiving";
import { itwIsBannerVisibleSelector } from "../../store/selectors/banners";
import { ItwUpgradeCredentialsBanner } from "../ItwUpgradeCredentialsBanner";

jest.mock("../../../../../mixpanel", () => ({
  mixpanelTrack: jest.fn()
}));

const isUpgradeBannerVisible = itwIsBannerVisibleSelector("upgradeCredentials");

const bannerProperties = {
  banner_id: "itwUpgradeCredentialsBanner",
  banner_page: "MESSAGES_HOME",
  banner_landing: "WALLET_HOME",
  banner_campaign: I18n.t("features.itWallet.issuance.upgrade.banner.title"),
  event_category: "UX",
  flow: undefined
};

const renderBanner = () => {
  const onDismiss = jest.fn();
  const store = createStore(appReducer);
  store.dispatch(applicationChangeState("active"));
  const screen = renderScreenWithNavigationStoreContext(
    function UpgradeBannerScreen() {
      return useIOSelector(isUpgradeBannerVisible) ? (
        <ItwUpgradeCredentialsBanner onDismiss={onDismiss} />
      ) : null;
    },
    MESSAGES_ROUTES.MESSAGES_HOME,
    {},
    store
  );
  return { onDismiss, screen, store };
};

describe("ItwUpgradeCredentialsBanner", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("tracks an impression in Messages", () => {
    renderBanner();

    expect(mixpanelTrack).toHaveBeenCalledTimes(1);
    expect(mixpanelTrack).toHaveBeenCalledWith("BANNER", {
      ...bannerProperties,
      event_type: "screen_view"
    });
  });

  it("tracks the banner again when the screen regains focus", async () => {
    renderBanner();

    act(() =>
      navigationRef.current?.dispatch(
        StackActions.push(MESSAGES_ROUTES.MESSAGES_HOME)
      )
    );
    await act(() => new Promise(resolve => setTimeout(resolve, 500)));
    act(() => navigationRef.current?.dispatch(StackActions.pop()));
    await act(() => new Promise(resolve => setTimeout(resolve, 500)));

    expect(mixpanelTrack).toHaveBeenCalledTimes(3);
  });

  test.each([
    { name: "opens Wallet when archiving is disabled", status: "disabled" },
    {
      name: "clears message selection before opening Wallet",
      status: "enabled"
    },
    { name: "blocks Wallet during bulk archiving", status: "processing" }
  ])("$name", ({ status }) => {
    const navigate = jest.fn();
    const useNavigation = appParamsList.useIONavigation;
    jest
      .spyOn(appParamsList, "useIONavigation")
      .mockImplementation(function useMockNavigation() {
        return { ...useNavigation(), navigate };
      });
    const { screen, store } = renderBanner();
    navigate.mockImplementation(() => {
      expect(isArchivingDisabledSelector(store.getState())).toBe(true);
    });

    act(() => {
      if (status !== "disabled") {
        store.dispatch(
          toggleScheduledMessageArchivingAction({
            fromInboxToArchive: true,
            messageId: "message-id"
          })
        );
      }
      if (status === "processing") {
        store.dispatch(startProcessingMessageArchivingAction());
      }
    });
    const archivingBeforeTap = store.getState().entities.messages.archiving;

    fireEvent.press(
      screen.getByRole("button", {
        name: I18n.t("features.itWallet.issuance.upgrade.banner.action")
      })
    );

    expect(mixpanelTrack).toHaveBeenCalledTimes(2);
    expect(mixpanelTrack).toHaveBeenLastCalledWith("TAP_BANNER", {
      ...bannerProperties,
      event_type: "action"
    });
    expect(isUpgradeBannerVisible(store.getState())).toBe(true);

    if (status === "processing") {
      expect(navigate).not.toHaveBeenCalled();
      expect(store.getState().entities.messages.archiving).toBe(
        archivingBeforeTap
      );
      return;
    }

    expect(navigate).toHaveBeenCalledWith(ROUTES.MAIN, {
      screen: ROUTES.WALLET_HOME,
      params: {}
    });
  });

  it("tracks and persists dismissal and notifies the picker", () => {
    const { onDismiss, screen, store } = renderBanner();
    const label = I18n.t("global.buttons.close");

    fireEvent.press(screen.getByRole("button", { name: label }));

    expect(isUpgradeBannerVisible(store.getState())).toBe(false);
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(
      store.getState().features.itWallet.banners.upgradeCredentials
        ?.dismissCount
    ).toBe(1);

    expect(screen.queryByRole("button", { name: label })).toBeNull();
    expect(mixpanelTrack).toHaveBeenCalledTimes(2);
    expect(mixpanelTrack).toHaveBeenLastCalledWith("CLOSE_BANNER", {
      ...bannerProperties,
      event_type: "action"
    });
  });
});
