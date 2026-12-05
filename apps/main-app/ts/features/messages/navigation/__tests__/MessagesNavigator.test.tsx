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
import { isGestureEnabled } from "../../../../utils/navigation";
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

// The options of the root routes, which are not focused leaves
const rootOptions = new Map<string, StackNavigationOptions>();

const renderMessageNavigators = () => {
  rootOptions.clear();
  jest
    .spyOn(linkingSubscription, "linkingSubscription")
    .mockImplementation(jest.fn());
  jest.spyOn(Linking, "getInitialURL").mockReturnValue(Promise.resolve(null));
  const store: Store<GlobalState> = createStore(
    appReducer,
    appReducer(undefined, applicationChangeState("active")) as any
  );
  const Stack = createStackNavigator<AppParamsList>();
  // As in `AuthenticatedStackNavigator`
  const renderResult = render(
    <Provider store={store}>
      <IOThemeContextProvider theme={"light"}>
        <TestInnerNavigationContainer>
          <Stack.Navigator
            screenLayout={({ children, options, route }) => {
              rootOptions.set(route.key, options);
              return children;
            }}
            screenOptions={{ gestureEnabled: false, headerShown: false }}
          >
            <Stack.Screen component={MockMainScreen} name={ROUTES.MAIN} />
            <Stack.Screen
              component={MessagesStackNavigator}
              name={MESSAGES_ROUTES.MESSAGES_NAVIGATOR}
              options={{ gestureEnabled: isGestureEnabled }}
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
      screen: MESSAGES_ROUTES.MESSAGE_DETAIL,
      params: inboxParams
    }),
    expectedContentTestID: "green-pass-button",
    expectedRouteName: MESSAGES_ROUTES.MESSAGE_DETAIL,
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

type SectionKey = keyof typeof sections;

type SectionScenario = {
  expectedRootRouteNames: ReadonlyArray<string>;
  expectedSectionNavigatorRouteNames: ReadonlyArray<string>;
  // The route closed by a swipe: the section itself when it is pushed above
  // the message, its navigator when it is the first of a new one
  expectedSwipedRouteName: string;
  messageNavigator: string;
  messageRouteName: string;
  name: string;
  openMessage: ReadonlyArray<NavigationAction>;
  sectionKey: SectionKey;
};

const inboxSectionScenario = (
  name: string,
  messageRouteName: string,
  openMessage: ReadonlyArray<NavigationAction>,
  sectionKey: SectionKey
): SectionScenario => ({
  expectedRootRouteNames: [ROUTES.MAIN, MESSAGES_ROUTES.MESSAGES_NAVIGATOR],
  expectedSectionNavigatorRouteNames: [
    messageRouteName,
    sections[sectionKey].route
  ],
  expectedSwipedRouteName: sections[sectionKey].route,
  messageNavigator: MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
  messageRouteName,
  name,
  openMessage,
  sectionKey
});

const aarSectionScenario = (
  name: string,
  sectionKey: SectionKey
): SectionScenario => ({
  expectedRootRouteNames: [
    ROUTES.MAIN,
    PN_ROUTES.MAIN,
    MESSAGES_ROUTES.MESSAGES_NAVIGATOR
  ],
  expectedSectionNavigatorRouteNames: [sections[sectionKey].route],
  expectedSwipedRouteName: MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
  messageNavigator: PN_ROUTES.MAIN,
  messageRouteName: PN_ROUTES.MESSAGE_DETAILS,
  name,
  openMessage: openAarMessage,
  sectionKey
});

const sectionScenarios: ReadonlyArray<SectionScenario> = [
  inboxSectionScenario(
    "attachment of a standard message",
    MESSAGES_ROUTES.MESSAGE_DETAIL,
    [
      CommonActions.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
        screen: MESSAGES_ROUTES.MESSAGE_DETAIL,
        params: inboxParams
      })
    ],
    "attachment"
  ),
  inboxSectionScenario(
    "attachment of a standard message opened from a push notification",
    MESSAGES_ROUTES.MESSAGE_DETAIL,
    [pushNotificationAction],
    "attachment"
  ),
  inboxSectionScenario(
    "attachment or F24 of a SEND message",
    PN_ROUTES.MESSAGE_DETAILS,
    [openSendMessageFromInbox],
    "sendAttachment"
  ),
  inboxSectionScenario(
    "paid payment of a SEND message",
    PN_ROUTES.MESSAGE_DETAILS,
    [openSendMessageFromInbox],
    "paidPayment"
  ),
  aarSectionScenario("attachment or F24 of an AAR message", "sendAttachment"),
  aarSectionScenario("paid payment of an AAR message", "paidPayment")
];

const aarFlowScenarios = [
  {
    name: "QR scan flow above an AAR error",
    firstScreen: { screen: PN_ROUTES.SEND_AAR_ERROR },
    nextScreen: {
      screen: PN_ROUTES.QR_SCAN_FLOW,
      params: { aarUrl: "https://example.com/aar" }
    }
  },
  {
    name: "AAR error above a QR scan flow",
    firstScreen: {
      screen: PN_ROUTES.QR_SCAN_FLOW,
      params: { aarUrl: "https://example.com/aar" }
    },
    nextScreen: { screen: PN_ROUTES.SEND_AAR_ERROR }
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
      expect(getByTestId("messageLoadingError-retry-button")).toBeTruthy();
      expectSingleMessageHeader(renderResult, expectedRouteName);

      fireEvent.press(getByTestId("messageLoadingError-retry-button"));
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
    "should open the $name in a swipeable card that goes back to the message",
    ({
      expectedRootRouteNames,
      expectedSectionNavigatorRouteNames,
      expectedSwipedRouteName,
      messageNavigator,
      messageRouteName,
      openMessage,
      sectionKey
    }) => {
      const section = sections[sectionKey];
      renderMessageNavigators();
      const navigate = startNavigationWithFakeTimers();

      openMessage.forEach(navigate);
      navigate(
        CommonActions.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
          screen: section.route,
          params: section.params
        })
      );

      expect(rootRouteNames()).toEqual(expectedRootRouteNames);
      expect(navigatorRouteNames(MESSAGES_ROUTES.MESSAGES_NAVIGATOR)).toEqual(
        expectedSectionNavigatorRouteNames
      );
      expect(NavigationService.getCurrentRouteName()).toBe(section.route);
      expect(swipedRouteName()).toBe(expectedSwipedRouteName);

      navigate(CommonActions.goBack());

      expect(NavigationService.getCurrentRouteName()).toBe(messageRouteName);
      expect(navigatorRouteNames(messageNavigator)).toEqual([messageRouteName]);
    }
  );

  it.each(aarFlowScenarios)(
    "should not allow a swipe on the $name",
    ({ firstScreen, nextScreen }) => {
      renderMessageNavigators();
      const navigate = startNavigationWithFakeTimers();

      navigate(CommonActions.navigate(PN_ROUTES.MAIN, firstScreen));
      navigate(CommonActions.navigate(PN_ROUTES.MAIN, nextScreen));

      expect(rootRouteNames()).toEqual([ROUTES.MAIN, PN_ROUTES.MAIN]);
      expect(navigatorRouteNames(PN_ROUTES.MAIN)).toEqual([
        firstScreen.screen,
        nextScreen.screen
      ]);
      expect(swipedRouteName()).toBeUndefined();
    }
  );
});

// Lets each transition end before the next one
const startNavigationWithFakeTimers = () => {
  jest.useFakeTimers();
  return (action: NavigationAction) => {
    act(() => {
      NavigationService.dispatchNavigationAction(action);
    });
    act(() => {
      jest.runAllTimers();
    });
  };
};

const rootRouteNames = () =>
  navigationRef.current?.getRootState().routes.map(({ name }) => name);

// The topmost one, as a navigator opened from another one can be above it
const navigatorRouteNames = (navigator: string) =>
  (
    navigationRef.current
      ?.getRootState()
      .routes.filter(({ name }) => name === navigator)
      .pop()?.state as NavigationState | undefined
  )?.routes.map(({ name }) => name);

const isSwipeEnabled = (options: StackNavigationOptions | undefined) =>
  // The stack navigator enables it on iOS when not set
  options?.gestureEnabled !== false;

/**
 * The route closed by a swipe, if any: the focused card of the innermost stack
 * which allows it, as the first card of a stack never does
 */
const swipedRouteName = () => {
  const rootState = navigationRef.current?.getRootState();
  if (rootState === undefined) {
    return undefined;
  }
  const rootRoute = rootState.routes[rootState.index];
  const nestedState = rootRoute.state as NavigationState | undefined;
  if (
    nestedState !== undefined &&
    nestedState.index > 0 &&
    isSwipeEnabled(
      navigationRef.current?.getCurrentOptions() as
        | StackNavigationOptions
        | undefined
    )
  ) {
    return nestedState.routes[nestedState.index].name;
  }
  if (rootState.index > 0 && isSwipeEnabled(rootOptions.get(rootRoute.key))) {
    return rootRoute.name;
  }
  return undefined;
};
