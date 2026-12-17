import { TagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryBase";
import { TagEnum as SENDTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPN";
import { cleanup } from "@testing-library/react-native";
import { constUndefined } from "fp-ts/lib/function";
import { createStore } from "redux";

import { applicationChangeState } from "../../../../../store/actions/application";
import { backendStatusLoadSuccess } from "../../../../../store/actions/backendStatus";
import { appReducer } from "../../../../../store/reducers";
import { baseRawBackendStatus } from "../../../../../store/reducers/__mock__/backendStatus";
import * as appVersion from "../../../../../utils/appVersion";
import * as bottomSheet from "../../../../../utils/hooks/bottomSheet";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import * as analytics from "../../../analytics";
import { MESSAGES_ROUTES } from "../../../navigation/routes";
import {
  idlePreconditionStatusAction,
  scheduledPreconditionStatusAction,
  toIdlePayload,
  toScheduledPayload
} from "../../../store/actions/preconditions";
import { preconditionsContentSelector } from "../../../store/reducers/messagePrecondition";
import { Preconditions } from "../Preconditions";
import { PreconditionsFooterProps } from "../PreconditionsFooter";

jest.mock("../PreconditionsContent");

const mockDispatch = jest.fn();
jest.mock("react-redux", () => ({
  ...jest.requireActual<typeof import("react-redux")>("react-redux"),
  useDispatch: () => mockDispatch
}));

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

describe("Preconditions", () => {
  beforeEach(() => {
    jest.useFakeTimers({ doNotFake: ["queueMicrotask", "setImmediate"] });
  });

  afterEach(() => {
    cleanup();
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    jest.resetAllMocks();
    jest.restoreAllMocks();
  });
  it("should match snapshot with mocked components", () => {
    const component = renderComponent();
    expect(component.toJSON()).toMatchSnapshot();
  });
  test.each([
    {
      name: "an outdated SEND app",
      categoryTag: SENDTagEnum.PN,
      version: "1.0.0.0",
      content: "update",
      tracked: true
    },
    {
      name: "a regular message that requires an update",
      categoryTag: TagEnum.GENERIC,
      version: "2.0.0.0",
      content: "update",
      tracked: false
    },
    {
      name: "a supported regular message with a disclaimer",
      categoryTag: TagEnum.GENERIC,
      version: "3.0.0.0",
      content: "loading",
      tracked: true
    },
    {
      name: "a supported SEND app with a disclaimer",
      categoryTag: SENDTagEnum.PN,
      version: "2.0.0.0",
      content: "loading",
      tracked: true
    }
  ] as const)(
    "presents $content for $name with the expected disclaimer tracking",
    ({ categoryTag, version, content, tracked }) => {
      jest.spyOn(appVersion, "getAppVersion").mockReturnValue(version);
      const store = createTestStore();
      store.dispatch(
        backendStatusLoadSuccess({
          ...baseRawBackendStatus,
          config: {
            ...baseRawBackendStatus.config,
            pn: {
              ...baseRawBackendStatus.config.pn,
              min_app_version: { ios: "2.0.0.0", android: "2.0.0.0" }
            },
            messageDetails: {
              min_app_version: { ios: "3.0.0.0", android: "3.0.0.0" }
            }
          }
        })
      );
      store.dispatch(
        scheduledPreconditionStatusAction(
          toScheduledPayload("01J1PVGMXAZ2SGCQ4H3341MARC", categoryTag)
        )
      );
      mockDispatch.mockImplementation(store.dispatch);
      const track = jest
        .spyOn(analytics, "trackDisclaimerOpened")
        .mockImplementation(constUndefined);
      const present = jest.fn();
      mockBottomSheet(present);

      renderComponent(store);

      expect(present).toHaveBeenCalledTimes(1);
      expect(track.mock.calls).toEqual(tracked ? [[categoryTag]] : []);
      expect(preconditionsContentSelector(store.getState())).toBe(content);
    }
  );

  it("should provide 'PreconditionsFooter' with a navigation callback that navigates to the message router", () => {
    // eslint-disable-next-line functional/no-let
    let onNavigationCallback: (_messageId: string) => void = jest.fn();
    jest
      .spyOn(bottomSheet, "useIOBottomSheetModal")
      .mockImplementation(props => {
        onNavigationCallback = (props.footer?.props as PreconditionsFooterProps)
          ?.onNavigation;
        return {
          present: constUndefined,
          dismiss: constUndefined,
          dismissAll: constUndefined,
          bottomSheet: <></>
        };
      });

    renderComponent();

    expect(onNavigationCallback).toBeTruthy();

    const messageId = "01J1PVGMXAZ2SGCQ4H3341MARC";
    onNavigationCallback?.(messageId);

    expect(mockNavigate.mock.calls.length).toBe(1);
    expect(mockNavigate.mock.calls[0][0]).toStrictEqual(
      MESSAGES_ROUTES.MESSAGES_NAVIGATOR
    );
    expect(mockNavigate.mock.calls[0][1]).toStrictEqual({
      screen: MESSAGES_ROUTES.MESSAGE_ROUTER,
      params: {
        messageId,
        fromNotification: false
      }
    });
  });

  it("should provide 'PreconditionsFooter' with a dismiss callback that dispatches 'idlePreconditionStatusAction'", () => {
    // eslint-disable-next-line functional/no-let
    let onDismissCallback: (() => void) | undefined = jest.fn();
    jest
      .spyOn(bottomSheet, "useIOBottomSheetModal")
      .mockImplementation(props => {
        onDismissCallback = props.onDismiss;
        return {
          present: constUndefined,
          dismiss: constUndefined,
          dismissAll: constUndefined,
          bottomSheet: <></>
        };
      });

    renderComponent();

    expect(onDismissCallback).toBeTruthy();

    onDismissCallback?.();

    expect(mockDispatch.mock.calls.length).toBe(1);
    expect(mockDispatch.mock.calls[0][0]).toStrictEqual(
      idlePreconditionStatusAction(toIdlePayload())
    );
  });
  it("should provider the 'PreconditionsFooter' with the bottom sheet's 'dismiss' callback", () => {
    // eslint-disable-next-line functional/no-let
    let footerOnDismissCallback: (() => void) | undefined = jest.fn();
    const mockBottomSheetDismiss = jest.fn();
    jest
      .spyOn(bottomSheet, "useIOBottomSheetModal")
      .mockImplementation(props => {
        footerOnDismissCallback = (
          props.footer?.props as PreconditionsFooterProps
        )?.onDismiss;
        return {
          present: constUndefined,
          dismiss: mockBottomSheetDismiss,
          dismissAll: constUndefined,
          bottomSheet: <></>
        };
      });

    renderComponent();

    expect(footerOnDismissCallback).toBeTruthy();

    footerOnDismissCallback?.();

    expect(mockBottomSheetDismiss.mock.calls.length).toBe(1);
  });
});

const mockBottomSheet = (present: () => void) =>
  jest.spyOn(bottomSheet, "useIOBottomSheetModal").mockReturnValue({
    present,
    dismiss: constUndefined,
    bottomSheet: <></>
  });

const createTestStore = () => {
  const store = createStore(appReducer);
  store.dispatch(applicationChangeState("active"));
  return store;
};

const renderComponent = (store = createTestStore()) =>
  renderScreenWithNavigationStoreContext(
    () => <Preconditions />,
    MESSAGES_ROUTES.MESSAGES_HOME,
    {},
    store
  );
