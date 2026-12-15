import { MessageCategory } from "@io-app/api-types/generated/definitions/communication/MessageCategory";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import * as pot from "@pagopa/ts-commons/lib/pot";
import { FlashList } from "@shopify/flash-list";
import { act, fireEvent, render, within } from "@testing-library/react-native";
import I18n from "i18next";
import { createElement, ReactElement } from "react";
import { Platform, RefreshControlProps, View } from "react-native";
import { createStore } from "redux";

import { pageSize } from "../../../../../config";
import { applicationChangeState } from "../../../../../store/actions/application";
import { backendStatusLoadSuccess } from "../../../../../store/actions/backendStatus";
import { appReducer } from "../../../../../store/reducers";
import { baseRawBackendStatus } from "../../../../../store/reducers/__mock__/backendStatus";
import { mockAccessibilityInfo } from "../../../../../utils/testAccessibility";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import { itwShouldRenderUpgradeCredentialsBannerSelector } from "../../../../itwallet/common/store/selectors/upgrade";
import { LandingScreenBannerId } from "../../../../landingScreenMultiBanner/utils/landingScreenBannerMap";
import { MESSAGES_ROUTES } from "../../../navigation/routes";
import {
  loadNextPageMessages,
  reloadAllMessages
} from "../../../store/actions";
import { toggleScheduledMessageArchivingAction } from "../../../store/actions/archiving";
import { UIMessage } from "../../../types";
import { MessageListCategory } from "../../../types/messageListCategory";
import * as listItemMessage from "../DS/ListItemMessage";
import * as homeUtils from "../homeUtils";
import { MessageList } from "../MessageList";

const mockDispatch = jest.fn();
const upgradeBannerId = "ITW_UPGRADE_CREDENTIALS";

jest.mock("../../../../itwallet/common/store/selectors/upgrade", () => ({
  ...jest.requireActual<
    typeof import("../../../../itwallet/common/store/selectors/upgrade")
  >("../../../../itwallet/common/store/selectors/upgrade"),
  itwShouldRenderUpgradeCredentialsBannerSelector: jest.fn()
}));

jest.mock("react-redux", () => ({
  ...jest.requireActual<typeof import("react-redux")>("react-redux"),
  useDispatch: () => mockDispatch
}));

// Avoid Skottie errrors because the `jest` environment doesn't support it
jest.mock("../../../../../components/ui/AnimatedPictogram", () => ({
  AnimatedPictogram: () => null,
  IoAnimatedPictogramsAssets: {}
}));

describe("MessageList", () => {
  beforeEach(() => {
    mockDispatch.mockReset();
    jest.restoreAllMocks();
    mockAccessibilityInfo(false);
  });
  test.each<{
    category: MessageListCategory;
    eligible: boolean;
    name: string;
    priorityOrder: Array<LandingScreenBannerId>;
    visible: boolean;
  }>([
    {
      name: "eligible inbox",
      category: "INBOX",
      eligible: true,
      priorityOrder: [upgradeBannerId],
      visible: true
    },
    {
      name: "ineligible inbox",
      category: "INBOX",
      eligible: false,
      priorityOrder: [upgradeBannerId],
      visible: false
    },
    {
      name: "eligible archive",
      category: "ARCHIVE",
      eligible: true,
      priorityOrder: [upgradeBannerId],
      visible: false
    },
    {
      name: "eligible inbox without the upgrade banner in the remote order",
      category: "INBOX",
      eligible: true,
      priorityOrder: [],
      visible: false
    },
    {
      name: "eligible inbox with a higher-priority banner",
      category: "INBOX",
      eligible: true,
      priorityOrder: ["OS_DISMISSION_REMINDER", upgradeBannerId],
      visible: false
    }
  ])(
    "sets the upgrade banner visibility for the $name",
    ({ category, eligible, priorityOrder, visible }) => {
      jest
        .mocked(itwShouldRenderUpgradeCredentialsBannerSelector)
        .mockReturnValue(eligible);
      jest.spyOn(Platform, "Version", "get").mockReturnValue("26.0");

      const component = renderComponent(
        category,
        undefined,
        undefined,
        priorityOrder
      );
      const bannerAction = component.queryByRole("button", {
        name: I18n.t("features.itWallet.issuance.upgrade.banner.action")
      });

      expect(!!bannerAction).toBe(visible);
      if (priorityOrder[0] === "OS_DISMISSION_REMINDER") {
        expect(
          component.getByTestId("osDismissionBannerContainer")
        ).toBeTruthy();
      }
    }
  );
  test.each<MessageListCategory>(["INBOX", "ARCHIVE"])(
    "renders section tabs inside the scrollable %s list header",
    category => {
      const component = renderComponent(
        category,
        <View testID="section_tabs" />
      );
      const list = component.getByTestId(
        `message_list_${category.toLowerCase()}`
      );

      expect(within(list).getByTestId("section_tabs")).toBeTruthy();
      expect(list.props.stickyHeaderIndices).toBeUndefined();
    }
  );
  it("animates inbox message cells when the banner height changes", () => {
    const component = renderComponent("INBOX");
    const cellRenderer =
      component.UNSAFE_root.findByType(FlashList).props.CellRendererComponent;
    expect(cellRenderer).toBeDefined();

    const onLayout = jest.fn();
    const style = { position: "absolute" as const };
    const cell = render(
      createElement(cellRenderer, { index: 0, onLayout, style })
    );

    expect(cell.UNSAFE_root.props.onLayout).toBe(onLayout);
    expect(cell.UNSAFE_root.props.style).toBe(style);
    expect(
      renderComponent("ARCHIVE").UNSAFE_root.findByType(FlashList).props
        .CellRendererComponent
    ).toBeUndefined();
  });
  test.each<MessageListCategory>(["INBOX", "ARCHIVE"])(
    "updates the selected row in %s",
    category => {
      const renderRow = jest
        .spyOn(listItemMessage, "ListItemMessage")
        .mockImplementation(() => <View />);
      const message: UIMessage = {
        id: "message-1",
        category: { tag: "GENERIC" } as MessageCategory,
        createdAt: new Date(2026, 0, 1),
        hasPrecondition: false,
        isArchived: category === "ARCHIVE",
        isRead: false,
        organizationFiscalCode: "00000000000",
        organizationName: "Organization",
        serviceId: "service-1" as ServiceId,
        serviceName: "Service",
        title: "Message"
      };
      const component = renderComponent(
        category,
        <View testID="section_tabs" />,
        [message]
      );
      expect(renderRow).toHaveBeenCalled();
      renderRow.mockClear();

      act(() => {
        component.store.dispatch(
          toggleScheduledMessageArchivingAction({
            messageId: message.id,
            fromInboxToArchive: category === "INBOX"
          })
        );
      });

      expect(renderRow).toHaveBeenCalled();
      expect(renderRow.mock.lastCall?.[0].selected).toBe(true);
    }
  );
  it("should dispatch 'loadNextPageMessages.request' when output from 'getLoadNextPageMessagesActionIfNeeded' is not undefined", () => {
    const expectedCategory: MessageListCategory = "INBOX";
    const expectedAction = loadNextPageMessages.request({
      pageSize,
      cursor: "01J0B4PFPP24MBX6K8ZYQXXBDW",
      filter: { getArchived: false },
      fromUserAction: false
    });
    jest
      .spyOn(homeUtils, "getLoadNextPageMessagesActionIfAllowed")
      .mockImplementation((_state, category) =>
        category === expectedCategory ? expectedAction : undefined
      );

    const component = renderComponent(expectedCategory);
    const messageList = component.getByTestId("message_list_inbox");
    expect(messageList).toBeTruthy();

    fireEvent(messageList, "endReached", { distanceFromEnd: 0 });

    expect(mockDispatch.mock.calls.length).toBe(1);
    expect(mockDispatch.mock.calls[0][0]).toStrictEqual(expectedAction);
  });
  it("should not dispatch 'loadNextPageMessages.request' when output from 'getLoadNextPageMessagesActionIfNeeded' is undefined", () => {
    const expectedCategory: MessageListCategory = "INBOX";
    const unexpectedAction = loadNextPageMessages.request({
      pageSize,
      cursor: "01J0B4PFPP24MBX6K8ZYQXXBDW",
      filter: { getArchived: true },
      fromUserAction: false
    });
    jest
      .spyOn(homeUtils, "getLoadNextPageMessagesActionIfAllowed")
      .mockImplementation((_state, category) =>
        category === expectedCategory ? undefined : unexpectedAction
      );

    const component = renderComponent(expectedCategory);
    const messageList = component.getByTestId("message_list_inbox");
    expect(messageList).toBeTruthy();

    fireEvent(messageList, "endReached", { distanceFromEnd: 0 });

    expect(mockDispatch.mock.calls.length).toBe(0);
  });
  it("should dispatch 'reloadAllMessages.request' when output from 'getReloadAllMessagesActionForRefreshIfAllowed' is not undefined, INBOX", () => {
    const expectedCategory: MessageListCategory = "INBOX";
    const expectedAction = reloadAllMessages.request({
      pageSize,
      filter: { getArchived: false },
      fromUserAction: false
    });
    jest
      .spyOn(homeUtils, "getReloadAllMessagesActionForRefreshIfAllowed")
      .mockImplementation((_state, category) =>
        category === expectedCategory ? expectedAction : undefined
      );

    const component = renderComponent(expectedCategory);
    const messageList = component.getByTestId("message_list_inbox");
    expect(messageList).toBeTruthy();

    const { refreshControl } = messageList.props;
    expect(refreshControl).toBeTruthy();

    const { onRefresh } = refreshControl.props as RefreshControlProps;
    expect(onRefresh).toBeTruthy();

    onRefresh!();

    expect(mockDispatch.mock.calls.length).toBe(1);
    expect(mockDispatch.mock.calls[0][0]).toStrictEqual(expectedAction);
  });
  it("should dispatch 'reloadAllMessages.request' when output from 'getReloadAllMessagesActionForRefreshIfAllowed' is not undefined, ARCHIVE", () => {
    const expectedCategory: MessageListCategory = "ARCHIVE";
    const expectedAction = reloadAllMessages.request({
      pageSize,
      filter: { getArchived: true },
      fromUserAction: false
    });
    jest
      .spyOn(homeUtils, "getReloadAllMessagesActionForRefreshIfAllowed")
      .mockImplementation((_state, category) =>
        category === expectedCategory ? expectedAction : undefined
      );

    const component = renderComponent(expectedCategory);
    const messageList = component.getByTestId("message_list_archive");
    expect(messageList).toBeTruthy();

    const { refreshControl } = messageList.props;
    expect(refreshControl).toBeTruthy();

    const { onRefresh } = refreshControl.props as RefreshControlProps;
    expect(onRefresh).toBeTruthy();

    onRefresh!();

    expect(mockDispatch.mock.calls.length).toBe(1);
    expect(mockDispatch.mock.calls[0][0]).toStrictEqual(expectedAction);
  });
  it("should not dispatch 'reloadAllMessages.request' when output from 'getReloadAllMessagesActionForRefreshIfAllowed' is undefined", () => {
    const expectedCategory: MessageListCategory = "INBOX";
    const expectedAction = reloadAllMessages.request({
      pageSize,
      filter: { getArchived: false },
      fromUserAction: false
    });
    jest
      .spyOn(homeUtils, "getReloadAllMessagesActionForRefreshIfAllowed")
      .mockImplementation((_state, category) =>
        category === expectedCategory ? undefined : expectedAction
      );

    const component = renderComponent(expectedCategory);
    const messageList = component.getByTestId("message_list_inbox");
    expect(messageList).toBeTruthy();

    const { refreshControl } = messageList.props;
    expect(refreshControl).toBeTruthy();

    const { onRefresh } = refreshControl.props as RefreshControlProps;
    expect(onRefresh).toBeTruthy();

    onRefresh!();

    expect(mockDispatch.mock.calls.length).toBe(0);
  });
  it("should have the refresh control set", () => {
    const expectedCategory: MessageListCategory = "INBOX";
    const component = renderComponent(expectedCategory);
    const messageList = component.getByTestId("message_list_inbox");
    expect(messageList).toBeTruthy();

    const { refreshControl } = messageList.props;
    expect(refreshControl).toBeTruthy();

    expect(
      (refreshControl.props as RefreshControlProps).onRefresh
    ).toBeTruthy();
  });
});

const renderComponent = (
  category: MessageListCategory,
  header?: ReactElement,
  messages?: Array<UIMessage>,
  priorityOrder?: Array<LandingScreenBannerId>
) => {
  const initialState = appReducer(undefined, applicationChangeState("active"));
  const collectionKey = category === "INBOX" ? "inbox" : "archive";
  const state = {
    ...initialState,
    entities: {
      ...initialState.entities,
      messages: {
        ...initialState.entities.messages,
        allPaginated: {
          ...initialState.entities.messages.allPaginated,
          ...(messages
            ? {
                [collectionKey]: {
                  ...initialState.entities.messages.allPaginated[collectionKey],
                  data: pot.some({ page: messages })
                }
              }
            : {})
        }
      }
    }
  };
  const store = createStore(appReducer, state as any);
  if (priorityOrder) {
    store.dispatch(
      backendStatusLoadSuccess({
        ...baseRawBackendStatus,
        config: {
          ...baseRawBackendStatus.config,
          landing_banners: { priority_order: priorityOrder },
          min_supported_os: { ios: "999", android: "999" }
        }
      })
    );
  }

  return {
    ...renderScreenWithNavigationStoreContext(
      () => <MessageList category={category} NavigationBar={header} />,
      MESSAGES_ROUTES.MESSAGES_HOME,
      {},
      store
    ),
    store
  };
};
