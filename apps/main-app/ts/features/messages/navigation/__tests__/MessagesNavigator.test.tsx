import {
  HeaderSecondLevel,
  IOThemeContextProvider
} from "@io-app/design-system";
import { Header as DefaultHeader } from "@react-navigation/elements";
import {
  CommonActions,
  NavigationAction,
  NavigationState,
  StackActions
} from "@react-navigation/native";
import {
  createStackNavigator,
  StackNavigationOptions
} from "@react-navigation/stack";
import {
  act,
  fireEvent,
  render,
  RenderResult,
  within
} from "@testing-library/react-native";
import I18n from "i18next";
import { Linking, View } from "react-native";
import { Provider } from "react-redux";
import { createStore, Store } from "redux";

import { TestInnerNavigationContainer } from "../../../../navigation/AppStackNavigator";
import * as linkingSubscription from "../../../../navigation/linkingSubscription";
import NavigationService, {
  navigationRef
} from "../../../../navigation/NavigationService";
import { AppParamsList } from "../../../../navigation/params/AppParamsList";
import ROUTES from "../../../../navigation/routes";
import { applicationChangeState } from "../../../../store/actions/application";
import { appReducer } from "../../../../store/reducers";
import { GlobalState } from "../../../../store/reducers/types";
import { PnStackNavigator } from "../../../pn/navigation/navigator";
import PN_ROUTES from "../../../pn/navigation/routes";
import { navigateToMessageDetailsAction } from "../../../pushNotifications/utils/navigation";
import { successGetMessageDataFor } from "../../__mocks__/messageData";
import {
  getMessageDataAction,
  SuccessGetMessageDataActionType
} from "../../store/actions";
import { MessagesStackNavigator } from "../MessagesNavigator";
import { MESSAGES_ROUTES } from "../routes";

const MESSAGE_ID = "01HGRNT85KP8TC5APFQWAA3HJK";
const aarParams = {
  firstTimeOpening: undefined,
  messageId: MESSAGE_ID,
  sendOpeningSource: "aar",
  sendUserType: "recipient",
  serviceId: successGetMessageDataFor(MESSAGE_ID).serviceId
};

const MockMainScreen = () => <View />;

const renderMessageNavigators = () => {
  jest
    .spyOn(linkingSubscription, "linkingSubscription")
    .mockImplementation(jest.fn());
  jest.spyOn(Linking, "getInitialURL").mockReturnValue(Promise.resolve(null));
  const store: Store<GlobalState> = createStore(
    appReducer,
    appReducer(undefined, applicationChangeState("active")) as any
  );
  const Stack = createStackNavigator<AppParamsList>();
  const renderResult = render(
    <Provider store={store}>
      <IOThemeContextProvider theme={"light"}>
        <TestInnerNavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen component={MockMainScreen} name={ROUTES.MAIN} />
            <Stack.Screen
              component={MessagesStackNavigator}
              name={MESSAGES_ROUTES.MESSAGES_NAVIGATOR}
            />
            <Stack.Screen component={PnStackNavigator} name={PN_ROUTES.MAIN} />
          </Stack.Navigator>
        </TestInnerNavigationContainer>
      </IOThemeContextProvider>
    </Provider>
  );
  return { ...renderResult, store };
};

const expectSingleMessageHeader = (
  { UNSAFE_getAllByType, UNSAFE_queryAllByType }: RenderResult,
  expectedRouteName: string,
  expectedActionLabels = [
    I18n.t("global.accessibility.contextualHelp.open.label"),
    I18n.t("global.buttons.back")
  ]
) => {
  expect(NavigationService.getCurrentRouteName()).toBe(expectedRouteName);
  expect(UNSAFE_queryAllByType(DefaultHeader)).toHaveLength(0);
  const headers = UNSAFE_getAllByType(HeaderSecondLevel);
  expect(headers).toHaveLength(1);
  const header = within(headers[0]);
  expectedActionLabels.forEach(label =>
    expect(header.getByLabelText(label)).toBeTruthy()
  );
};

const inboxParams = { messageId: MESSAGE_ID, fromNotification: false };
const pushNotificationAction = navigateToMessageDetailsAction({
  messageId: MESSAGE_ID,
  fromNotification: true
});
const greenPassData = successGetMessageDataFor(MESSAGE_ID, {
  isLegacyGreenPass: true
});

type Scenario = {
  action: NavigationAction;
  expectedContentTestID?: string;
  expectedRouteName: string;
  name: string;
  successData: SuccessGetMessageDataActionType;
};

const scenarios: ReadonlyArray<Scenario> = [
  {
    name: "standard message opened from the inbox",
    action: CommonActions.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
      screen: MESSAGES_ROUTES.MESSAGE_DETAIL,
      params: inboxParams
    }),
    expectedRouteName: MESSAGES_ROUTES.MESSAGE_DETAIL,
    successData: successGetMessageDataFor(MESSAGE_ID)
  },
  {
    name: "legacy green pass opened from the inbox",
    action: CommonActions.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
      screen: MESSAGES_ROUTES.MESSAGE_GREEN_PASS,
      params: inboxParams
    }),
    expectedContentTestID: "green-pass-button",
    expectedRouteName: MESSAGES_ROUTES.MESSAGE_GREEN_PASS,
    successData: greenPassData
  },
  {
    name: "SEND message opened from the inbox",
    action: CommonActions.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
      screen: PN_ROUTES.MESSAGE_DETAILS,
      params: {
        messageId: MESSAGE_ID,
        sendOpeningSource: "message",
        sendUserType: "not_set"
      }
    }),
    expectedRouteName: PN_ROUTES.MESSAGE_DETAILS,
    successData: successGetMessageDataFor(MESSAGE_ID, { isPNMessage: true })
  },
  {
    name: "standard message opened from a push notification",
    action: pushNotificationAction,
    expectedRouteName: MESSAGES_ROUTES.MESSAGE_DETAIL,
    successData: successGetMessageDataFor(MESSAGE_ID)
  },
  {
    name: "legacy green pass opened from a push notification",
    action: pushNotificationAction,
    expectedContentTestID: "green-pass-button",
    expectedRouteName: MESSAGES_ROUTES.MESSAGE_DETAIL,
    successData: greenPassData
  }
];

const openSendMessageFromInbox = CommonActions.navigate(
  MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
  {
    screen: PN_ROUTES.MESSAGE_DETAILS,
    params: {
      messageId: MESSAGE_ID,
      sendOpeningSource: "message",
      sendUserType: "not_set"
    }
  }
);
// As the AAR flow screens do
const openAarMessage = [
  CommonActions.navigate(PN_ROUTES.MAIN, {
    screen: PN_ROUTES.QR_SCAN_FLOW,
    params: { aarUrl: "https://example.com/aar" }
  }),
  StackActions.replace(PN_ROUTES.MESSAGE_DETAILS, aarParams)
];
// As `useAttachmentDownload` and `MessagePayments` do
const sections = {
  attachment: {
    route: MESSAGES_ROUTES.MESSAGE_DETAIL_ATTACHMENT,
    params: {
      messageId: MESSAGE_ID,
      serviceId: successGetMessageDataFor(MESSAGE_ID).serviceId,
      attachmentId: "1"
    }
  },
  sendAttachment: {
    route: PN_ROUTES.MESSAGE_ATTACHMENT,
    params: { messageId: MESSAGE_ID, attachmentId: "1" }
  },
  paidPayment: {
    route: PN_ROUTES.CANCELLED_MESSAGE_PAID_PAYMENT,
    params: { noticeCode: "012345678901234567" }
  }
};

type SectionScenario = {
  message: string;
  messageRouteName: string;
  navigator: string;
  openMessage: ReadonlyArray<NavigationAction>;
  section: string;
  sectionKey: keyof typeof sections;
};

const sectionScenarios: ReadonlyArray<SectionScenario> = [
  {
    message: "standard message",
    messageRouteName: MESSAGES_ROUTES.MESSAGE_DETAIL,
    navigator: MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
    openMessage: [
      CommonActions.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
        screen: MESSAGES_ROUTES.MESSAGE_DETAIL,
        params: inboxParams
      })
    ],
    section: "attachment",
    sectionKey: "attachment"
  },
  {
    message: "standard message opened from a push notification",
    messageRouteName: MESSAGES_ROUTES.MESSAGE_DETAIL,
    navigator: MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
    openMessage: [pushNotificationAction],
    section: "attachment",
    sectionKey: "attachment"
  },
  {
    message: "SEND message",
    messageRouteName: PN_ROUTES.MESSAGE_DETAILS,
    navigator: MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
    openMessage: [openSendMessageFromInbox],
    section: "attachment or F24",
    sectionKey: "sendAttachment"
  },
  {
    message: "SEND message",
    messageRouteName: PN_ROUTES.MESSAGE_DETAILS,
    navigator: MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
    openMessage: [openSendMessageFromInbox],
    section: "paid payment",
    sectionKey: "paidPayment"
  },
  {
    message: "AAR message",
    messageRouteName: PN_ROUTES.MESSAGE_DETAILS,
    navigator: PN_ROUTES.MAIN,
    openMessage: openAarMessage,
    section: "attachment or F24",
    sectionKey: "sendAttachment"
  },
  {
    message: "AAR message",
    messageRouteName: PN_ROUTES.MESSAGE_DETAILS,
    navigator: PN_ROUTES.MAIN,
    openMessage: openAarMessage,
    section: "paid payment",
    sectionKey: "paidPayment"
  }
];

describe("message navigators", () => {
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it.each(scenarios)(
    "should always show a single message header in the same screen for a $name",
    ({ action, expectedContentTestID, expectedRouteName, successData }) => {
      const renderResult = renderMessageNavigators();
      const { getByTestId, queryByTestId, store } = renderResult;

      act(() => {
        NavigationService.dispatchNavigationAction(action);
      });
      expect(getByTestId("message-details-skeleton")).toBeTruthy();
      expectSingleMessageHeader(renderResult, expectedRouteName);

      act(() => {
        store.dispatch(
          getMessageDataAction.failure({ phase: "messageDetails" })
        );
      });
      expect(getByTestId("messageRouterError-retry-button")).toBeTruthy();
      expectSingleMessageHeader(renderResult, expectedRouteName);

      fireEvent.press(getByTestId("messageRouterError-retry-button"));
      expect(getByTestId("message-details-skeleton")).toBeTruthy();
      expectSingleMessageHeader(renderResult, expectedRouteName);

      act(() => {
        store.dispatch(getMessageDataAction.success(successData));
      });
      expect(navigatorRouteNames(MESSAGES_ROUTES.MESSAGES_NAVIGATOR)).toEqual([
        expectedRouteName
      ]);
      expect(queryByTestId("message-details-skeleton")).toBeNull();
      if (expectedContentTestID) {
        expect(getByTestId(expectedContentTestID)).toBeTruthy();
      }
      expectSingleMessageHeader(renderResult, expectedRouteName);
    }
  );

  it("should show the SEND message of an AAR flow with a single header", () => {
    const renderResult = renderMessageNavigators();

    act(() => {
      NavigationService.dispatchNavigationAction(
        CommonActions.navigate(PN_ROUTES.MAIN, {
          screen: PN_ROUTES.SEND_AAR_ERROR
        })
      );
    });
    // As the AAR flow screens do
    act(() => {
      NavigationService.dispatchNavigationAction(
        StackActions.replace(PN_ROUTES.MESSAGE_DETAILS, aarParams)
      );
    });

    expect(navigatorRouteNames(PN_ROUTES.MAIN)).toEqual([
      PN_ROUTES.MESSAGE_DETAILS
    ]);
    expectSingleMessageHeader(renderResult, PN_ROUTES.MESSAGE_DETAILS, [
      I18n.t("global.buttons.close")
    ]);
  });

  it.each(sectionScenarios)(
    "should go back to the $message with a swipe from the $section",
    ({ messageRouteName, navigator, openMessage, sectionKey }) => {
      const section = sections[sectionKey];
      renderMessageNavigators();

      jest.useFakeTimers();
      // Lets each transition end before the next one
      const navigate = (action: NavigationAction) => {
        act(() => {
          NavigationService.dispatchNavigationAction(action);
        });
        act(() => {
          jest.runAllTimers();
        });
      };

      openMessage.forEach(navigate);
      navigate(CommonActions.navigate(section.route, section.params));

      expect(navigatorRouteNames(navigator)).toEqual([
        messageRouteName,
        section.route
      ]);
      expect(isSwipeBackEnabled()).toBe(true);

      navigate(CommonActions.goBack());

      expect(navigatorRouteNames(navigator)).toEqual([messageRouteName]);
    }
  );
});

// The stack navigator enables the swipe on iOS when not set
const isSwipeBackEnabled = () =>
  (
    navigationRef.current?.getCurrentOptions() as
      | StackNavigationOptions
      | undefined
  )?.gestureEnabled !== false;

const navigatorRouteNames = (navigator: string) =>
  (
    navigationRef.current
      ?.getRootState()
      .routes.find(({ name }) => name === navigator)?.state as
      | NavigationState
      | undefined
  )?.routes.map(({ name }) => name);
