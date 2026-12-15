import * as pot from "@pagopa/ts-commons/lib/pot";
import { act, fireEvent } from "@testing-library/react-native";
import * as O from "fp-ts/lib/Option";
import I18n from "i18next";
import { ReactElement } from "react";
import { Action, Store } from "redux";
import configureMockStore from "redux-mock-store";
import { getType } from "typesafe-actions";

import * as HARDWARE_BACK_BUTTON from "../../../../hooks/useHardwareBackButton";
import { applicationChangeState } from "../../../../store/actions/application";
import { appReducer } from "../../../../store/reducers";
import { GlobalState } from "../../../../store/reducers/types";
import { reproduceSequence } from "../../../../utils/tests";
import { renderScreenWithNavigationStoreContext } from "../../../../utils/testWrapper";
import { message_1 } from "../../../messages/__mocks__/message";
import { successGetMessageDataFor } from "../../../messages/__mocks__/messageData";
import { service_1 } from "../../../messages/__mocks__/messages";
import {
  loadMessageById,
  loadMessageDetails,
  loadThirdPartyMessage,
  SuccessGetMessageDataActionType
} from "../../../messages/store/actions";
import {
  toUIMessage,
  toUIMessageDetails
} from "../../../messages/store/reducers/transformers";
import { ATTACHMENT_CATEGORY } from "../../../messages/types/attachmentCategory";
import {
  SendOpeningSource,
  SendUserType
} from "../../../pushNotifications/analytics";
import { loadServiceDetail } from "../../../services/details/store/actions/details";
import * as commonSelectors from "../../../settings/common/store/selectors";
import { thirdPartyMessage } from "../../__mocks__/pnMessage";
import * as AAR_ANALYTICS from "../../aar/analytics";
import { terminateAarFlow } from "../../aar/store/actions";
import { sendAarFlowStates } from "../../aar/utils/stateUtils";
import { sendAarMockStateFactory } from "../../aar/utils/testUtils";
import * as SEND_ANALYTICS from "../../analytics";
import PN_ROUTES from "../../navigation/routes";
import { startPNPaymentStatusTracking } from "../../store/actions";
import * as REDUCERS from "../../store/reducers";
import { PNMessage } from "../../store/types/types";
import { MessageDetailsScreen } from "../MessageDetailsScreen";

const mockDispatch = jest.fn();
jest.mock("react-redux", () => ({
  ...jest.requireActual<typeof import("react-redux")>("react-redux"),
  useDispatch: () => mockDispatch
}));

jest.mock("../../components/MessageDetails");

const mockLoadedMessage = jest.fn();
jest.mock("../../../messages/components/MessageDetail/MessageLoader", () => ({
  MessageLoader: ({
    children
  }: {
    children: (message: SuccessGetMessageDataActionType) => ReactElement;
  }) => children(mockLoadedMessage())
}));
jest.mock("../../aar/components/SendAarMessageDetailBottomSheetComponent");

const sendOpeningSources: ReadonlyArray<SendOpeningSource> = [
  "aar",
  "message",
  "not_set"
];
const sendUserTypes: ReadonlyArray<SendUserType> = [
  "mandatory",
  "not_set",
  "recipient"
];

const getMockCurriedSelector = (response: PNMessage | undefined) =>
  jest
    .fn()
    .mockImplementation(
      (_id: string) =>
        ((_state: GlobalState) => response) as unknown as ReturnType<
          typeof REDUCERS.curriedSendMessageFromIdSelector
        >
    );

describe("MessageDetailsScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  sendOpeningSources.forEach(sendOpeningSource => {
    sendUserTypes.forEach(sendUserType => {
      it(`should match the snapshot when there is an error${
        sendOpeningSource === "aar" ? " and dispatch trackSendAarFailure" : ""
      } (opening source ${sendOpeningSource}, user type ${sendUserType})`, () => {
        const spiedOnMockedTrackSendAarFailure = jest
          .spyOn(AAR_ANALYTICS, "trackSendAarFailure")
          .mockImplementation();
        const sequenceOfActions: ReadonlyArray<Action> = [
          applicationChangeState("active")
        ];

        const id = message_1.id;
        const state: GlobalState = reproduceSequence(
          {
            entities: {
              messages: {
                thirdPartyById: {
                  [id]: pot.some({ third_party_message: {} })
                }
              }
            }
          } as unknown as GlobalState,
          appReducer,
          sequenceOfActions
        );
        const mockStore = configureMockStore<GlobalState>();
        const store: Store<GlobalState> = mockStore(state);

        const { component } = renderComponent(
          store,
          false,
          sendOpeningSource,
          sendUserType
        );
        expect(component).toMatchSnapshot();

        if (sendOpeningSource === "aar") {
          expect(spiedOnMockedTrackSendAarFailure.mock.calls.length).toBe(1);
          expect(spiedOnMockedTrackSendAarFailure.mock.calls[0].length).toBe(3);
          expect(spiedOnMockedTrackSendAarFailure.mock.calls[0][0]).toBe(
            "Show Notification"
          );
          expect(spiedOnMockedTrackSendAarFailure.mock.calls[0][1]).toBe(
            "Screen rendering with undefined SEND message"
          );
        } else {
          expect(spiedOnMockedTrackSendAarFailure.mock.calls.length).toBe(0);
        }
      });

      it(`should match the snapshot when everything went fine and not dispatch trackSendAarFailure (opening source ${sendOpeningSource}, user type ${sendUserType})`, () => {
        const spiedOnMockedTrackSendAarFailure = jest
          .spyOn(AAR_ANALYTICS, "trackSendAarFailure")
          .mockImplementation();
        jest
          .spyOn(commonSelectors, "profileFiscalCodeSelector")
          .mockImplementation(_state => "DifferentFromTaxId");
        const sequenceOfActions: ReadonlyArray<Action> = [
          applicationChangeState("active"),
          loadMessageById.success(toUIMessage(message_1)),
          loadServiceDetail.success(service_1),
          loadMessageDetails.success(toUIMessageDetails(message_1)),
          loadThirdPartyMessage.success({
            id: message_1.id,
            content: { kind: "TPM", ...thirdPartyMessage }
          })
        ];

        const state: GlobalState = reproduceSequence(
          {} as GlobalState,
          appReducer,
          sequenceOfActions
        );
        const mockStore = configureMockStore<GlobalState>();
        const store: Store<GlobalState> = mockStore(state);

        const { component } = renderComponent(
          store,
          false,
          sendOpeningSource,
          sendUserType
        );
        expect(component).toMatchSnapshot();

        expect(spiedOnMockedTrackSendAarFailure.mock.calls.length).toBe(0);
      });

      [false, true].forEach(firstTimeOpening =>
        [0, 1].forEach(paymentCount =>
          [false, true].forEach(isCancelled =>
            [false, true].forEach(containsF24 => {
              const fakeProfileFiscalCode = "XXXYYY99Z00A123B";
              const sendMessage = {
                notificationStatusHistory: [],
                isCancelled,
                recipients:
                  paymentCount > 0
                    ? [{ taxId: fakeProfileFiscalCode, payment: {} }]
                    : [],
                attachments: containsF24
                  ? [
                      {
                        category: ATTACHMENT_CATEGORY.F24
                      }
                    ]
                  : []
              } as unknown as PNMessage;
              [undefined, sendMessage].forEach(sendMessageOrUndefined =>
                [false, true].forEach(isDelegate => {
                  it(`should ${
                    sendMessageOrUndefined != null ? "" : "not "
                  }call 'trackPNUxSuccess' with proper parameters (message ${
                    sendMessageOrUndefined != null ? "defined" : "undefined"
                  } opening source ${sendOpeningSource} user type ${sendUserType} firstTimeOpening ${firstTimeOpening} paymentCount ${paymentCount} isCancelled ${isCancelled} containsF24 ${containsF24} isDelegate ${isDelegate})`, () => {
                    jest
                      .spyOn(commonSelectors, "profileFiscalCodeSelector")
                      .mockImplementation(_state => fakeProfileFiscalCode);
                    jest
                      .spyOn(REDUCERS, "curriedSendMessageFromIdSelector")
                      .mockImplementation(
                        getMockCurriedSelector(sendMessageOrUndefined)
                      );
                    const spiedOnMockedTrackPNExSuccess = jest
                      .spyOn(SEND_ANALYTICS, "trackPNUxSuccess")
                      .mockImplementation();

                    const globalState = appReducer(
                      undefined,
                      applicationChangeState("active")
                    );
                    const mockStore = configureMockStore<GlobalState>();
                    const store: Store<GlobalState> = mockStore(globalState);

                    renderComponent(
                      store,
                      firstTimeOpening,
                      sendOpeningSource,
                      sendUserType
                    );

                    if (sendMessageOrUndefined != null) {
                      expect(
                        spiedOnMockedTrackPNExSuccess.mock.calls.length
                      ).toBe(1);
                      expect(
                        spiedOnMockedTrackPNExSuccess.mock.calls[0].length
                      ).toBe(6);
                      expect(
                        spiedOnMockedTrackPNExSuccess.mock.calls[0][0]
                      ).toBe(paymentCount);
                      expect(
                        spiedOnMockedTrackPNExSuccess.mock.calls[0][1]
                      ).toBe(firstTimeOpening);
                      expect(
                        spiedOnMockedTrackPNExSuccess.mock.calls[0][2]
                      ).toBe(isCancelled);
                      expect(
                        spiedOnMockedTrackPNExSuccess.mock.calls[0][3]
                      ).toBe(containsF24);
                      expect(
                        spiedOnMockedTrackPNExSuccess.mock.calls[0][4]
                      ).toBe(sendOpeningSource);
                      expect(
                        spiedOnMockedTrackPNExSuccess.mock.calls[0][5]
                      ).toBe(sendUserType);
                    } else {
                      expect(
                        spiedOnMockedTrackPNExSuccess.mock.calls.length
                      ).toBe(0);
                    }
                  });
                })
              );
            })
          )
        )
      );

      it(`should dispatch startPNPaymentStatusTracking (opening source ${sendOpeningSource}, user type ${sendUserType})`, () => {
        const state = {
          entities: {
            messages: {
              thirdPartyById: {}
            }
          },
          features: {
            connectivityStatus: {},
            ingress: {},
            itWallet: {
              issuance: {
                integrityKeyTag: undefined
              }
            },
            pn: {
              aarFlow:
                sendOpeningSource === "aar"
                  ? sendAarMockStateFactory.displayingNotificationData()
                  : sendAarMockStateFactory.none()
            }
          },
          remoteConfig: O.none,
          profile: pot.none
        } as GlobalState;
        const mockStore = configureMockStore<GlobalState>();
        const store: Store<GlobalState> = mockStore(state);

        renderComponent(store, false, sendOpeningSource, sendUserType);

        expect(mockDispatch.mock.calls.length).toBe(1);
        expect(mockDispatch.mock.calls[0].length).toBe(1);
        expect(mockDispatch.mock.calls[0][0]).toEqual(
          startPNPaymentStatusTracking({
            openingSource: sendOpeningSource,
            userType: sendUserType,
            messageId: message_1.id
          })
        );
      });

      it(`should ${
        sendOpeningSource === "aar" ? "" : "not "
      }call trackSendAarNotificationClosure with proper parameters upon pressing the android back button (opening source ${sendOpeningSource}, user type ${sendUserType})`, () => {
        const baseState = appReducer(
          undefined,
          applicationChangeState("active")
        );
        const mockStore = configureMockStore<GlobalState>();
        const store: Store<GlobalState> = mockStore(baseState);

        const sendMessage = {
          attachments: [],
          created_at: new Date(),
          iun: "A IUN",
          notificationStatusHistory: [],
          recipients: [],
          subject: "A subject"
        } as unknown as PNMessage;

        jest
          .spyOn(commonSelectors, "profileFiscalCodeSelector")
          .mockImplementation(_state => "XXXYYY99Z88W777I");
        jest
          .spyOn(REDUCERS, "curriedSendMessageFromIdSelector")
          .mockImplementation(getMockCurriedSelector(sendMessage));
        const spiedOnMockedTrackSendAarNotificationClosure = jest
          .spyOn(AAR_ANALYTICS, "trackSendAarNotificationClosure")
          .mockImplementation();
        const spiedOnMockedUseHardwareBackButtonWhenFocused = jest
          .spyOn(HARDWARE_BACK_BUTTON, "useHardwareBackButtonWhenFocused")
          .mockImplementation();

        renderComponent(store, false, sendOpeningSource, sendUserType);
        const { calls: backButtonCalls = [] } =
          spiedOnMockedUseHardwareBackButtonWhenFocused.mock;

        expect(backButtonCalls.length).toBe(1);
        expect(backButtonCalls[0].length).toBe(1);
        expect(backButtonCalls[0][0]).toBeDefined();

        const useHardwareBackButtonCallback = backButtonCalls[0][0];
        expect(typeof useHardwareBackButtonCallback).toBe("function");
        const result = useHardwareBackButtonCallback();

        const { calls: notificationClosureCalls = [] } =
          spiedOnMockedTrackSendAarNotificationClosure.mock;
        if (sendOpeningSource === "aar") {
          expect(notificationClosureCalls.length).toBe(1);
          expect(notificationClosureCalls[0].length).toBe(1);
          expect(notificationClosureCalls[0][0]).toBe(sendUserType);
          expect(result).toBe(true);
        } else {
          expect(notificationClosureCalls.length).toBe(0);
          expect(result).toBe(false);
        }

        spiedOnMockedUseHardwareBackButtonWhenFocused.mockRestore();
      });

      it(`should ${
        sendOpeningSource === "aar" ? "" : "not "
      }call trackSendAarNotificationClosure with proper parameters upon pressing the header's close button (opening source ${sendOpeningSource}, user type ${sendUserType})`, () => {
        const baseState = appReducer(
          undefined,
          applicationChangeState("active")
        );
        const mockStore = configureMockStore<GlobalState>();
        const store: Store<GlobalState> = mockStore(baseState);

        const sendMessage = {
          attachments: [],
          created_at: new Date(),
          iun: "A IUN",
          notificationStatusHistory: [],
          recipients: [],
          subject: "A subject"
        } as unknown as PNMessage;

        jest
          .spyOn(commonSelectors, "profileFiscalCodeSelector")
          .mockImplementation(_state => "XXXYYY99Z88W777I");
        jest
          .spyOn(REDUCERS, "curriedSendMessageFromIdSelector")
          .mockImplementation(getMockCurriedSelector(sendMessage));
        const spiedOnMockedTrackSendAarNotificationClosure = jest
          .spyOn(AAR_ANALYTICS, "trackSendAarNotificationClosure")
          .mockImplementation();

        const { component } = renderComponent(
          store,
          false,
          sendOpeningSource,
          sendUserType
        );

        if (sendOpeningSource === "aar") {
          const headerCloseButton = component.getByTestId("AAR_close_button");
          fireEvent.press(headerCloseButton);

          expect(
            spiedOnMockedTrackSendAarNotificationClosure.mock.calls.length
          ).toBe(1);
          expect(
            spiedOnMockedTrackSendAarNotificationClosure.mock.calls[0].length
          ).toBe(1);
          expect(
            spiedOnMockedTrackSendAarNotificationClosure.mock.calls[0][0]
          ).toBe(sendUserType);
        } else {
          component.getByTestId("support_close_button");
          component.getByLabelText(I18n.t("global.buttons.back"));

          expect(
            spiedOnMockedTrackSendAarNotificationClosure.mock.calls.length
          ).toBe(0);
        }
      });
    });
  });

  it("should attach the correct flow state to terminateAarFlow on page unmount", () => {
    const baseState = appReducer(undefined, applicationChangeState("active"));
    const mockStore = configureMockStore<GlobalState>();
    const store: Store<GlobalState> = mockStore(baseState);

    const { component } = renderComponent(store, false, "aar", "mandatory");

    expect(mockDispatch).not.toHaveBeenCalledWith(
      terminateAarFlow({
        messageId: message_1.id,
        currentFlowState: sendAarFlowStates.displayingNotificationData
      })
    );

    act(component.unmount);

    const allTerminateAarFlowCalls = mockDispatch.mock.calls.filter(
      call => call[0]?.type === getType(terminateAarFlow)
    );
    expect(allTerminateAarFlowCalls.length).toBe(1);
    expect(mockDispatch).toHaveBeenCalledWith(
      terminateAarFlow({
        messageId: message_1.id,
        currentFlowState: sendAarFlowStates.displayingNotificationData
      })
    );
  });

  it.each([
    { name: "a message opened from the inbox", source: "message", loads: true },
    { name: "an AAR message", source: "aar", loads: false }
  ] as const)("should load $name only if needed", ({ loads, source }) => {
    const baseState = appReducer(undefined, applicationChangeState("active"));
    const store: Store<GlobalState> =
      configureMockStore<GlobalState>()(baseState);

    renderComponent(
      store,
      false,
      source,
      source === "aar" ? "mandatory" : "not_set"
    );

    expect(mockLoadedMessage.mock.calls.length > 0).toBe(loads);
  });
});

const renderComponent = (
  store: Store<GlobalState>,
  firstTimeOpening: boolean,
  sendOpeningSource: SendOpeningSource,
  sendUserType: SendUserType
) => {
  const { id, sender_service_id } = message_1;
  mockLoadedMessage.mockReturnValue(
    successGetMessageDataFor(id, {
      firstTimeOpening,
      serviceId: sender_service_id
    })
  );

  return {
    component: renderScreenWithNavigationStoreContext<GlobalState>(
      MessageDetailsScreen,
      PN_ROUTES.MESSAGE_DETAILS,
      {
        firstTimeOpening,
        messageId: id,
        serviceId: sender_service_id,
        sendOpeningSource,
        sendUserType
      },
      store
    )
  };
};
