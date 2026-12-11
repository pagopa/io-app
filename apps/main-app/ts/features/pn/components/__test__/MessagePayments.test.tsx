import { PaymentFaultV2Enum } from "@io-app/api-types/generated/definitions/communication/PaymentFaultV2";
import { PaymentInfoResponse } from "@io-app/api-types/generated/definitions/communication/PaymentInfoResponse";
import { NotificationPaymentInfo } from "@io-app/api-types/generated/definitions/pn/NotificationPaymentInfo";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { fireEvent } from "@testing-library/react-native";
import { createStore } from "redux";

import { remoteError, remoteReady } from "../../../../common/model/RemoteValue";
import * as IO_NAV from "../../../../navigation/params/AppParamsList";
import { applicationChangeState } from "../../../../store/actions/application";
import { appReducer } from "../../../../store/reducers";
import { GlobalState } from "../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../utils/testWrapper";
import { MESSAGES_ROUTES } from "../../../messages/navigation/routes";
import { toSpecificMessagePaymentError } from "../../../messages/types/paymentErrors";
import PN_ROUTES from "../../navigation/routes";
import { MessagePayments } from "../MessagePayments";

const globalMessageId = "01HTFFDYS8VQ779EA4M5WB9YWA";
const globalMaxVisiblePaymentCount = 5;
const globalDueDate = new Date(2099, 4, 2, 1, 1, 1);
const generatePayablePayment = (rptId: string, amount: number) =>
  ({
    rptId,
    amount,
    dueDate: globalDueDate,
    description: "hendrerit orci id dolor consectetur"
  }) as PaymentInfoResponse;
const notificationPaymentInfosFromPaymentIds = (paymentIds: Array<string>) =>
  paymentIds.map(
    payment =>
      ({
        creditorTaxId: payment.substring(0, 11),
        noticeCode: payment.substring(11)
      }) as NotificationPaymentInfo
  );

describe("MessagePayments", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });
  it("should match snapshot when cancelled, without payments, without cancelled-completed-payments", () => {
    const initialState = globalState();
    const component = renderComponent(
      globalMessageId,
      true,
      [],
      [],
      initialState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when cancelled with payments without completed payments", () => {
    const initialState = globalState();
    const paymentIds = [
      "01234567890012345678912345610",
      "01234567890012345678912345620",
      "01234567890012345678912345630",
      "01234567890012345678912345640",
      "01234567890012345678912345650",
      "01234567890012345678912345660",
      "01234567890012345678912345670"
    ];
    const paymentsState: GlobalState = {
      ...initialState,
      entities: {
        ...initialState.entities,
        messages: {
          ...initialState.entities.messages,
          payments: {
            ...initialState.entities.messages.payments,
            paymentStatusListById: {
              ...initialState.entities.messages.payments.paymentStatusListById,
              [globalMessageId]: {
                [paymentIds[0]]: remoteReady(
                  generatePayablePayment(paymentIds[0], 199)
                ),
                [paymentIds[1]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_ANNULLATO
                  )
                ),
                [paymentIds[2]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCADUTO
                  )
                ),
                [paymentIds[3]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_IN_CORSO
                  )
                ),
                [paymentIds[4]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_DUPLICATO
                  )
                ),
                [paymentIds[5]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCONOSCIUTO
                  )
                ),
                [paymentIds[6]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.GENERIC_ERROR
                  )
                )
              }
            }
          }
        }
      }
    };
    const payments = notificationPaymentInfosFromPaymentIds(paymentIds);
    const component = renderComponent(
      globalMessageId,
      true,
      payments,
      [],
      paymentsState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when cancelled, without payments, with cancelled-completed-payments", () => {
    const initialState = globalState();
    const paymentIds = [
      "01234567890012345678912345610",
      "01234567890012345678912345620",
      "01234567890012345678912345630",
      "01234567890012345678912345640",
      "01234567890012345678912345650",
      "01234567890012345678912345660",
      "01234567890012345678912345670"
    ];
    const component = renderComponent(
      globalMessageId,
      true,
      [],
      paymentIds,
      initialState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when cancelled, with payments, with cancelled-completed-payments", () => {
    const messageId = "01HTFFDYS8VQ779EA4M5WB9YWA";
    const initialState = globalState();
    const paymentIds = [
      "01234567890012345678912345610",
      "01234567890012345678912345620",
      "01234567890012345678912345630",
      "01234567890012345678912345640",
      "01234567890012345678912345650",
      "01234567890012345678912345660",
      "01234567890012345678912345670"
    ];
    const paymentsState: GlobalState = {
      ...initialState,
      entities: {
        ...initialState.entities,
        messages: {
          ...initialState.entities.messages,
          payments: {
            ...initialState.entities.messages.payments,
            paymentStatusListById: {
              ...initialState.entities.messages.payments.paymentStatusListById,
              [messageId]: {
                [paymentIds[0]]: remoteReady(
                  generatePayablePayment(paymentIds[0], 199)
                ),
                [paymentIds[1]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_ANNULLATO
                  )
                ),
                [paymentIds[2]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCADUTO
                  )
                ),
                [paymentIds[3]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_IN_CORSO
                  )
                ),
                [paymentIds[4]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_DUPLICATO
                  )
                ),
                [paymentIds[5]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCONOSCIUTO
                  )
                ),
                [paymentIds[6]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.GENERIC_ERROR
                  )
                )
              }
            }
          }
        }
      }
    };
    const payments = notificationPaymentInfosFromPaymentIds(paymentIds);
    const component = renderComponent(
      globalMessageId,
      true,
      payments,
      paymentIds,
      paymentsState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when not cancelled, without payments, without cancelled-completed-payments", () => {
    const initialState = globalState();
    const component = renderComponent(
      globalMessageId,
      false,
      [],
      [],
      initialState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when not cancelled, without payments, with cancelled-completed-payments", () => {
    const initialState = globalState();
    const paymentIds = [
      "01234567890012345678912345610",
      "01234567890012345678912345620",
      "01234567890012345678912345630",
      "01234567890012345678912345640",
      "01234567890012345678912345650",
      "01234567890012345678912345660",
      "01234567890012345678912345670"
    ];
    const component = renderComponent(
      globalMessageId,
      false,
      [],
      paymentIds,
      initialState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when not cancelled, with one payable payment, with cancelled-completed-payments", () => {
    const initialState = globalState();
    const paymentIds = ["01234567890012345678912345610"];
    const paymentsState: GlobalState = {
      ...initialState,
      entities: {
        ...initialState.entities,
        messages: {
          ...initialState.entities.messages,
          payments: {
            ...initialState.entities.messages.payments,
            paymentStatusListById: {
              ...initialState.entities.messages.payments.paymentStatusListById,
              [globalMessageId]: {
                [paymentIds[0]]: remoteReady(
                  generatePayablePayment(paymentIds[0], 199)
                )
              }
            }
          }
        }
      }
    };
    const payments = notificationPaymentInfosFromPaymentIds(paymentIds);
    const component = renderComponent(
      globalMessageId,
      false,
      payments,
      paymentIds,
      paymentsState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when not cancelled, with one payable payment, without cancelled-completed-payments", () => {
    const initialState = globalState();
    const paymentIds = ["01234567890012345678912345610"];
    const paymentsState: GlobalState = {
      ...initialState,
      entities: {
        ...initialState.entities,
        messages: {
          ...initialState.entities.messages,
          payments: {
            ...initialState.entities.messages.payments,
            paymentStatusListById: {
              ...initialState.entities.messages.payments.paymentStatusListById,
              [globalMessageId]: {
                [paymentIds[0]]: remoteReady(
                  generatePayablePayment(paymentIds[0], 199)
                )
              }
            }
          }
        }
      }
    };
    const payments = notificationPaymentInfosFromPaymentIds(paymentIds);
    const component = renderComponent(
      globalMessageId,
      false,
      payments,
      [],
      paymentsState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when not cancelled, with five (max-visible-payments) payable payments, with cancelled-completed-payments", () => {
    const initialState = globalState();
    const paymentIds = [
      "01234567890012345678912345610",
      "01234567890012345678912345620",
      "01234567890012345678912345630",
      "01234567890012345678912345640",
      "01234567890012345678912345650"
    ];
    const paymentsState: GlobalState = {
      ...initialState,
      entities: {
        ...initialState.entities,
        messages: {
          ...initialState.entities.messages,
          payments: {
            ...initialState.entities.messages.payments,
            paymentStatusListById: {
              ...initialState.entities.messages.payments.paymentStatusListById,
              [globalMessageId]: {
                [paymentIds[0]]: remoteReady(
                  generatePayablePayment(paymentIds[0], 199)
                ),
                [paymentIds[1]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_ANNULLATO
                  )
                ),
                [paymentIds[2]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCADUTO
                  )
                ),
                [paymentIds[3]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_IN_CORSO
                  )
                ),
                [paymentIds[4]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_DUPLICATO
                  )
                )
              }
            }
          }
        }
      }
    };
    const payments = notificationPaymentInfosFromPaymentIds(paymentIds);
    const component = renderComponent(
      globalMessageId,
      false,
      payments,
      paymentIds,
      paymentsState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when not cancelled, with five (max-visible-payments) payable payments, without cancelled-completed-payments", () => {
    const initialState = globalState();
    const paymentIds = [
      "01234567890012345678912345610",
      "01234567890012345678912345620",
      "01234567890012345678912345630",
      "01234567890012345678912345640",
      "01234567890012345678912345650"
    ];
    const paymentsState: GlobalState = {
      ...initialState,
      entities: {
        ...initialState.entities,
        messages: {
          ...initialState.entities.messages,
          payments: {
            ...initialState.entities.messages.payments,
            paymentStatusListById: {
              ...initialState.entities.messages.payments.paymentStatusListById,
              [globalMessageId]: {
                [paymentIds[0]]: remoteReady(
                  generatePayablePayment(paymentIds[0], 199)
                ),
                [paymentIds[1]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_ANNULLATO
                  )
                ),
                [paymentIds[2]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCADUTO
                  )
                ),
                [paymentIds[3]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_IN_CORSO
                  )
                ),
                [paymentIds[4]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_DUPLICATO
                  )
                )
              }
            }
          }
        }
      }
    };
    const payments = notificationPaymentInfosFromPaymentIds(paymentIds);
    const component = renderComponent(
      globalMessageId,
      false,
      payments,
      [],
      paymentsState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when not cancelled, with more-than-five (max-visible-payments) payable payments, with cancelled-completed-payments", () => {
    const initialState = globalState();
    const paymentIds = [
      "01234567890012345678912345610",
      "01234567890012345678912345620",
      "01234567890012345678912345630",
      "01234567890012345678912345640",
      "01234567890012345678912345650",
      "01234567890012345678912345660",
      "01234567890012345678912345670"
    ];
    const paymentsState: GlobalState = {
      ...initialState,
      entities: {
        ...initialState.entities,
        messages: {
          ...initialState.entities.messages,
          payments: {
            ...initialState.entities.messages.payments,
            paymentStatusListById: {
              ...initialState.entities.messages.payments.paymentStatusListById,
              [globalMessageId]: {
                [paymentIds[0]]: remoteReady(
                  generatePayablePayment(paymentIds[0], 199)
                ),
                [paymentIds[1]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_ANNULLATO
                  )
                ),
                [paymentIds[2]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCADUTO
                  )
                ),
                [paymentIds[3]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_IN_CORSO
                  )
                ),
                [paymentIds[4]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_DUPLICATO
                  )
                ),
                [paymentIds[5]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCONOSCIUTO
                  )
                ),
                [paymentIds[6]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.GENERIC_ERROR
                  )
                )
              }
            }
          }
        }
      }
    };
    const payments = notificationPaymentInfosFromPaymentIds(paymentIds);
    const component = renderComponent(
      globalMessageId,
      false,
      payments,
      paymentIds,
      paymentsState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when not cancelled, with more-than-five (max-visible-payments) payable payments, without cancelled-completed-payments", () => {
    const initialState = globalState();
    const paymentIds = [
      "01234567890012345678912345610",
      "01234567890012345678912345620",
      "01234567890012345678912345630",
      "01234567890012345678912345640",
      "01234567890012345678912345650",
      "01234567890012345678912345660",
      "01234567890012345678912345670"
    ];
    const paymentsState: GlobalState = {
      ...initialState,
      entities: {
        ...initialState.entities,
        messages: {
          ...initialState.entities.messages,
          payments: {
            ...initialState.entities.messages.payments,
            paymentStatusListById: {
              ...initialState.entities.messages.payments.paymentStatusListById,
              [globalMessageId]: {
                [paymentIds[0]]: remoteReady(
                  generatePayablePayment(paymentIds[0], 199)
                ),
                [paymentIds[1]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_ANNULLATO
                  )
                ),
                [paymentIds[2]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCADUTO
                  )
                ),
                [paymentIds[3]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_IN_CORSO
                  )
                ),
                [paymentIds[4]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_DUPLICATO
                  )
                ),
                [paymentIds[5]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.PAA_PAGAMENTO_SCONOSCIUTO
                  )
                ),
                [paymentIds[6]]: remoteError(
                  toSpecificMessagePaymentError(
                    PaymentFaultV2Enum.GENERIC_ERROR
                  )
                )
              }
            }
          }
        }
      }
    };
    const payments = notificationPaymentInfosFromPaymentIds(paymentIds);
    const component = renderComponent(
      globalMessageId,
      false,
      payments,
      [],
      paymentsState
    );
    expect(component.toJSON()).toMatchSnapshot();
  });
  it.each([
    {
      name: "a payment of the message",
      payments: notificationPaymentInfosFromPaymentIds([
        "01234567890012345678912345610"
      ]),
      expectedCreditorTaxId: "01234567890"
    },
    {
      name: "no payment of the message",
      payments: [],
      expectedCreditorTaxId: undefined
    }
  ])(
    "should open the paid payment in the Messages navigator when the completed payment matches $name",
    ({ payments, expectedCreditorTaxId }) => {
      const mockNavigate = jest.fn();
      jest.spyOn(IO_NAV, "useIONavigation").mockReturnValue({
        navigate: mockNavigate
      } as unknown as ReturnType<typeof IO_NAV.useIONavigation>);
      const noticeCode = "012345678912345610";
      const { getByTestId } = renderComponent(
        globalMessageId,
        true,
        payments,
        [noticeCode],
        globalState()
      );

      fireEvent.press(getByTestId("PnCancelledPaymentModulePaymentNotice"));

      expect(mockNavigate).toHaveBeenCalledWith(
        MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
        {
          screen: PN_ROUTES.CANCELLED_MESSAGE_PAID_PAYMENT,
          params: { noticeCode, creditorTaxId: expectedCreditorTaxId }
        }
      );
    }
  );
});

const globalState = (): GlobalState =>
  appReducer(undefined, applicationChangeState("active"));

const renderComponent = (
  messageId: string,
  isCancelled: boolean,
  payments: Array<NotificationPaymentInfo>,
  completedPayments: Array<string>,
  initialState: GlobalState,
  maxVisiblePaymentCount: number = globalMaxVisiblePaymentCount
) => {
  const store = createStore(appReducer, initialState as any);
  const mockPresentPaymentsBottomSheetRef = {
    current: () => undefined
  };

  return renderScreenWithNavigationStoreContext(
    () => (
      <MessagePayments
        completedPaymentNoticeCodes={completedPayments}
        isCancelled={isCancelled}
        maxVisiblePaymentCount={maxVisiblePaymentCount}
        messageId={messageId}
        payments={payments}
        presentPaymentsBottomSheetRef={mockPresentPaymentsBottomSheetRef}
        sendOpeningSource={"message"}
        sendUserType={"recipient"}
        serviceId={"01J5X3DFDZJ9AJ6CW89WY8QS4N" as ServiceId}
      />
    ),
    PN_ROUTES.MESSAGE_DETAILS,
    {},
    store
  );
};
