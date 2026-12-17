import { MessageCategory } from "@io-app/api-types/generated/definitions/communication/MessageCategory";
import { TagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryBase";
import { TagEnum as SENDTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPN";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { act, fireEvent } from "@testing-library/react-native";
import I18n from "i18next";
import { AccessibilityInfo } from "react-native";
import { createStore } from "redux";

import { applicationChangeState } from "../../../../../store/actions/application";
import { backendStatusLoadSuccess } from "../../../../../store/actions/backendStatus";
import { appReducer } from "../../../../../store/reducers";
import { baseRawBackendStatus } from "../../../../../store/reducers/__mock__/backendStatus";
import { PaidReason } from "../../../../../store/reducers/entities/payments";
import { GlobalState } from "../../../../../store/reducers/types";
import * as appVersion from "../../../../../utils/appVersion";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import { MESSAGES_ROUTES } from "../../../navigation/routes";
import { toggleScheduledMessageArchivingAction } from "../../../store/actions/archiving";
import {
  scheduledPreconditionStatusAction,
  toScheduledPayload
} from "../../../store/actions/preconditions";
import { ArchivingStatus } from "../../../store/reducers/archiving";
import { UIMessage } from "../../../types";
import * as listItemMessage from "../DS/ListItemMessage";
import * as homeUtils from "../homeUtils";
import { WrappedListItemMessage } from "../WrappedListItemMessage";

const mockNavigate = jest.fn();
jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual<typeof import("@react-navigation/native")>(
    "@react-navigation/native"
  ),
  useNavigation: () => ({
    addListener: jest.fn(),
    navigate: mockNavigate
  })
}));
const mockDispatch = jest.fn();
jest.mock("react-redux", () => ({
  ...jest.requireActual<typeof import("react-redux")>("react-redux"),
  useDispatch: () => mockDispatch
}));

jest.mock("./../DS/ListItemMessage");

// eslint-disable-next-line functional/no-let
let mockIsAndroid = true;
jest.mock("../../../../../utils/platform", () => ({
  get isAndroid() {
    return mockIsAndroid;
  }
}));

describe("WrappedListItemMessage", () => {
  afterEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
    jest.restoreAllMocks();
  });

  [0, 1].forEach(index =>
    (["INBOX", "ARCHIVE", "SEARCH"] as const).forEach(source =>
      (
        [
          {
            tag: "PAYMENT",
            rptId: "00112233445566778899001122334"
          },
          {
            tag: "PAYMENT",
            rptId: "00112233445500000000000000000"
          },
          {
            tag: "LEGAL_MESSAGE"
          },
          {
            tag: "EU_COVID_CERT"
          },
          {
            tag: "GENERIC"
          },
          {
            tag: "PN"
          }
        ] as Array<MessageCategory>
      ).forEach(category =>
        [false, true].forEach(isRead =>
          [false, true].forEach(selectedForArchiviation =>
            it(`should match snapshot for message in ${source}, category ${JSON.stringify(
              category
            )}, read ${isRead}, selected for archiviation/unarchiviation ${selectedForArchiviation}`, () => {
              const message = generateMessage(
                category,
                category.tag === "PN",
                isRead
              );
              const component = renderComponent(
                index,
                message,
                selectedForArchiviation,
                source
              );
              expect(component.toJSON()).toMatchSnapshot();
            })
          )
        )
      )
    )
  );
  it("opens the message router when there is no minimum version or disclaimer", () => {
    const message = {
      ...generateMessage({ tag: "GENERIC" } as MessageCategory, false, true),
      id: "01J1PVGMXAZ2SGCQ4H3341MARC"
    };
    const component = renderComponent(0, message, false, "INBOX");
    expect(mockNavigate).toHaveBeenCalledTimes(0);
    fireEvent.press(component.getByTestId("wrapped_message_list_item_0"));
    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith(
      MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
      {
        screen: MESSAGES_ROUTES.MESSAGE_ROUTER,
        params: { messageId: message.id, fromNotification: false }
      }
    );
    expect(mockDispatch).not.toHaveBeenCalled();
  });
  it("should dispatch 'scheduledPreconditionStatusAction' when the message has preconditions", () => {
    const message = generateMessage(
      { tag: "PN" } as MessageCategory,
      true,
      true
    );
    const component = renderComponent(0, message, false, "INBOX");
    const pressable = component.getByTestId("wrapped_message_list_item_0");
    expect(pressable).toBeDefined();
    fireEvent.press(pressable);
    expect(mockNavigate.mock.calls.length).toBe(0);
    expect(mockDispatch.mock.calls.length).toBe(1);
    expect(mockDispatch.mock.calls[0][0]).toStrictEqual(
      scheduledPreconditionStatusAction(
        toScheduledPayload(message.id, message.category.tag)
      )
    );
  });
  const pressInboxMessage = (
    tag: SENDTagEnum | TagEnum,
    hasPrecondition: boolean,
    version: string
  ) => {
    jest.spyOn(appVersion, "getAppVersion").mockReturnValue(version);
    const message = {
      ...generateMessage({ tag } as MessageCategory, hasPrecondition, true),
      id: "01J1PVGMXAZ2SGCQ4H3341MARC"
    };
    const component = renderComponent(0, message, false, "INBOX");
    act(() => {
      component.store.dispatch(
        backendStatusLoadSuccess({
          ...baseRawBackendStatus,
          config: {
            ...baseRawBackendStatus.config,
            messageDetails: {
              min_app_version: { ios: "2.0.0.0", android: "2.0.0.0" }
            }
          }
        })
      );
    });

    fireEvent.press(component.getByTestId("wrapped_message_list_item_0"));
    return message;
  };

  test.each([
    { name: "without a disclaimer", hasPrecondition: false },
    { name: "with a disclaimer", hasPrecondition: true }
  ])(
    "schedules one sheet below the minimum for a regular inbox message $name",
    ({ hasPrecondition }) => {
      const message = pressInboxMessage(
        TagEnum.GENERIC,
        hasPrecondition,
        "1.0.0.0"
      );
      expect(mockNavigate).not.toHaveBeenCalled();
      expect(mockDispatch).toHaveBeenCalledTimes(1);
      expect(mockDispatch).toHaveBeenCalledWith(
        scheduledPreconditionStatusAction(
          toScheduledPayload(message.id, message.category.tag)
        )
      );
    }
  );
  test.each([
    {
      name: "a regular message at the minimum",
      tag: TagEnum.GENERIC,
      version: "2.0.0.0"
    },
    {
      name: "a SEND message below the regular minimum",
      tag: SENDTagEnum.PN,
      version: "1.0.0.0"
    }
  ])("opens the router for $name without a disclaimer", ({ tag, version }) => {
    const message = pressInboxMessage(tag, false, version);
    expect(mockDispatch).not.toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith(
      MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
      {
        screen: MESSAGES_ROUTES.MESSAGE_ROUTER,
        params: { messageId: message.id, fromNotification: false }
      }
    );
  });
  const commonAccessibilityTestCode = (
    isAndroid: boolean,
    screenReaderEnabled: boolean | undefined,
    shouldAnnounce: boolean,
    isLongTap: boolean
  ) => {
    mockIsAndroid = isAndroid;
    const mockAccessibilityLabelForMessageItem = jest
      .spyOn(homeUtils, "accessibilityLabelForMessageItem")
      .mockImplementation(() => "Mock announcement");
    const mockedAnnounceForAccessibility = jest
      .spyOn(AccessibilityInfo, "announceForAccessibility")
      .mockImplementation(jest.fn());
    const message = generateMessage(
      { tag: "GENERIC" } as MessageCategory,
      false,
      false
    );
    const component = renderComponent(
      0,
      message,
      true,
      "INBOX",
      screenReaderEnabled
    );

    const pressable = component.getByTestId("wrapped_message_list_item_0");
    if (isLongTap) {
      fireEvent(pressable, "onLongPress");
    } else {
      fireEvent.press(pressable);
    }

    if (shouldAnnounce) {
      expect(mockAccessibilityLabelForMessageItem.mock.calls.length).toBe(2);
      expect(mockAccessibilityLabelForMessageItem.mock.calls[0].length).toBe(3);
      expect(mockAccessibilityLabelForMessageItem.mock.calls[1][0]).toEqual(
        message
      );
      expect(mockAccessibilityLabelForMessageItem.mock.calls[1][1]).toBe(
        "INBOX"
      );
      expect(mockAccessibilityLabelForMessageItem.mock.calls[1][2]).toBe(false);

      expect(mockedAnnounceForAccessibility.mock.calls.length).toBe(1);
      expect(mockedAnnounceForAccessibility.mock.calls[0].length).toBe(1);
      expect(mockedAnnounceForAccessibility.mock.calls[0][0]).toBe(
        "Mock announcement"
      );
    } else {
      expect(mockAccessibilityLabelForMessageItem.mock.calls.length).toBe(1);

      expect(mockedAnnounceForAccessibility.mock.calls.length).toBe(0);
    }

    expect(mockDispatch.mock.calls.length).toBe(1);
    expect(mockDispatch.mock.calls[0].length).toBe(1);
    expect(mockDispatch.mock.calls[0][0]).toEqual(
      toggleScheduledMessageArchivingAction({
        messageId: message.id,
        fromInboxToArchive: true
      })
    );
  };
  [false, true].forEach(isAndroid =>
    [undefined, false, true].forEach(screenReaderEnabled => {
      it(`should ${
        screenReaderEnabled ? "" : "not "
      }announce accessibility and dispatch a toggle action, when long pressing a message on ${
        isAndroid ? "Android" : "iOS"
      }`, () =>
        commonAccessibilityTestCode(
          isAndroid,
          screenReaderEnabled,
          !!screenReaderEnabled,
          true
        ));
      it(`should ${
        screenReaderEnabled && isAndroid ? "" : "not "
      }announce accessibility and dispatch a toggle action, when tapping a message on ${
        isAndroid ? "Android" : "iOS"
      }`, () =>
        commonAccessibilityTestCode(
          isAndroid,
          screenReaderEnabled,
          !!screenReaderEnabled && isAndroid,
          false
        ));
    })
  );

  describe.each([
    { name: "Android", isAndroid: true },
    { name: "iOS", isAndroid: false }
  ])("$name switch navigation", ({ isAndroid }) => {
    beforeEach(() => {
      mockIsAndroid = isAndroid;
      jest
        .spyOn(listItemMessage, "ListItemMessage")
        .mockImplementation(
          jest.requireActual<typeof import("../DS/ListItemMessage")>(
            "../DS/ListItemMessage"
          ).ListItemMessage
        );
    });

    test.each([
      { name: "select for archiving", source: "INBOX", selected: false },
      { name: "deselect for archiving", source: "INBOX", selected: true },
      { name: "select for restoring", source: "ARCHIVE", selected: false },
      { name: "deselect for restoring", source: "ARCHIVE", selected: true }
    ] as const)(
      "should $name through the accessibility action",
      ({ source, selected }) => {
        const message = generateMessage({ tag: TagEnum.GENERIC }, false, false);
        const component = renderComponent(0, message, selected, source);
        mockDispatch.mockImplementation(component.store.dispatch);
        const item = component.getByTestId("wrapped_message_list_item_0");

        const label = I18n.t(
          selected
            ? "messages.accessibility.message.deselectAction"
            : "messages.accessibility.message.selectAction"
        );
        const actionName = isAndroid ? "longpress" : label;
        expect(item.props.accessibilityActions).toEqual([
          { name: actionName, label }
        ]);
        fireEvent(item, "accessibilityAction", {
          nativeEvent: { actionName }
        });

        expect(mockDispatch).toHaveBeenCalledTimes(1);
        expect(mockDispatch).toHaveBeenCalledWith(
          toggleScheduledMessageArchivingAction({
            messageId: message.id,
            fromInboxToArchive: source === "INBOX"
          })
        );
        const archiving =
          component.store.getState().entities.messages.archiving;
        const selectedMessages =
          source === "INBOX"
            ? archiving.fromInboxToArchive
            : archiving.fromArchiveToInbox;
        expect(selectedMessages).toEqual(new Set(selected ? [] : [message.id]));
        const updatedLabel = I18n.t(
          selected
            ? "messages.accessibility.message.selectAction"
            : "messages.accessibility.message.deselectAction"
        );
        expect(
          component.getByTestId("wrapped_message_list_item_0").props
            .accessibilityActions
        ).toEqual([
          {
            name: isAndroid ? "longpress" : updatedLabel,
            label: updatedLabel
          }
        ]);
        expect(mockNavigate).not.toHaveBeenCalled();
      }
    );

    test.each([
      { name: "search results", source: "SEARCH", status: "disabled" },
      { name: "archiving in progress", source: "INBOX", status: "processing" },
      { name: "restoring in progress", source: "ARCHIVE", status: "processing" }
    ] as const)(
      "should not expose selection for $name",
      ({ source, status }) => {
        const message = generateMessage({ tag: TagEnum.GENERIC }, false, false);
        const component = renderComponent(
          0,
          message,
          false,
          source,
          false,
          status
        );
        const item = component.getByTestId("wrapped_message_list_item_0");

        expect(item.props.accessibilityActions).toBeUndefined();
        expect(item.props.onAccessibilityAction).toBeUndefined();
        fireEvent(item, "longPress");
        expect(mockDispatch).not.toHaveBeenCalled();
        expect(mockNavigate).not.toHaveBeenCalled();
      }
    );
  });
});

const generateMessage = (
  category: MessageCategory,
  hasPrecondition: boolean,
  isRead: boolean
): UIMessage => ({
  createdAt: new Date(1990, 0, 2, 3, 4),
  id: "message-id",
  isArchived: false,
  isRead,
  organizationName: "Organization name",
  organizationFiscalCode: "RGNFSCCDO",
  serviceId: "01HYFJYTXYHPJTNKP60MRCYRMV" as ServiceId,
  serviceName: "Service name",
  title: "Message title",
  category,
  hasPrecondition
});

const renderComponent = (
  index: number,
  message: UIMessage,
  isArchiving: boolean,
  source: "ARCHIVE" | "INBOX" | "SEARCH",
  screenReaderEnabled = false,
  archivingStatus: ArchivingStatus = isArchiving ? "enabled" : "disabled"
) => {
  const paymentId = "00112233445566778899001122334";
  const initialState = appReducer(undefined, applicationChangeState("active"));
  const stateWithPayment = {
    ...initialState,
    entities: {
      ...initialState.entities,
      messages: {
        ...initialState.entities.messages,
        archiving: {
          ...initialState.entities.messages.archiving,
          status: archivingStatus,
          fromInboxToArchive: new Set(
            isArchiving && source !== "ARCHIVE" ? [message.id] : []
          ),
          fromArchiveToInbox: new Set(
            isArchiving && source === "ARCHIVE" ? [message.id] : []
          )
        }
      },
      paymentByRptId: {
        ...initialState.entities.paymentByRptId,
        [paymentId]: {
          kind: "COMPLETED",
          transactionId: undefined
        } satisfies PaidReason
      }
    },
    preferences: {
      ...initialState.preferences,
      screenReaderEnabled
    }
  } as GlobalState;
  const store = createStore(appReducer, stateWithPayment as any);
  const component = renderScreenWithNavigationStoreContext(
    () => (
      <WrappedListItemMessage index={index} message={message} source={source} />
    ),
    MESSAGES_ROUTES.MESSAGES_HOME,
    {},
    store
  );
  return { ...component, store };
};
