import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { HeaderSecondLevel } from "@io-app/design-system";
import { useFocusEffect } from "@react-navigation/native";
import I18n from "i18next";
import {
  RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef
} from "react";

import { OperationResultScreenContent } from "../../../components/screens/OperationResultScreenContent";
import { useHardwareBackButtonWhenFocused } from "../../../hooks/useHardwareBackButton";
import { useOfflineToastGuard } from "../../../hooks/useOfflineToastGuard";
import { useStartSupportRequest } from "../../../hooks/useStartSupportRequest";
import {
  IOStackNavigationRouteProps,
  useIONavigation
} from "../../../navigation/params/AppParamsList";
import { useIODispatch, useIOSelector, useIOStore } from "../../../store/hooks";
import { useOnFirstRender } from "../../../utils/hooks/useOnFirstRender";
import { MessageLoader } from "../../messages/components/MessageDetail/MessageLoader";
import { MessagesParamsList } from "../../messages/navigation/params";
import {
  cancelPreviousAttachmentDownload,
  cancelQueuedPaymentUpdates,
  updatePaymentForMessage
} from "../../messages/store/actions";
import {
  SendOpeningSource,
  SendUserType
} from "../../pushNotifications/analytics";
import { profileFiscalCodeSelector } from "../../settings/common/store/selectors";
import {
  trackSendAarFailure,
  trackSendAarNotificationClosure
} from "../aar/analytics";
import { SendAarMessageDetailBottomSheetComponent } from "../aar/components/SendAarMessageDetailBottomSheetComponent";
import { terminateAarFlow } from "../aar/store/actions";
import { sendAarFlowStates } from "../aar/utils/stateUtils";
import { trackPNUxSuccess } from "../analytics";
import { MessageDetails } from "../components/MessageDetails";
import { PnParamsList } from "../navigation/params";
import PN_ROUTES from "../navigation/routes";
import {
  cancelPNPaymentStatusTracking,
  startPNPaymentStatusTracking
} from "../store/actions";
import {
  curriedSendMessageFromIdSelector,
  sendUserSelectedPaymentRptIdSelector
} from "../store/reducers";
import {
  doesSENDMessageIncludeF24,
  isSENDMessageCancelled,
  openingSourceIsAarMessage,
  paymentsFromSendMessage
} from "../utils";

// This screen handles the display of message details for both AAR and inbox SEND messages,
// thus making double route params and props necessary
export type AarMessageDetailsParams = {
  firstTimeOpening: boolean | undefined;
  messageId: string;
  sendOpeningSource: Extract<SendOpeningSource, "aar">;
  sendUserType: Extract<SendUserType, "mandatory" | "recipient">;
  serviceId: ServiceId;
};

export type InboxMessageDetailsParams = {
  messageId: string;
  sendOpeningSource: Extract<SendOpeningSource, "message">;
  sendUserType: Extract<SendUserType, "not_set">;
};

type MessageDetailsContentProps =
  | AarMessageDetailsParams
  | (InboxMessageDetailsParams &
      Pick<AarMessageDetailsParams, "firstTimeOpening" | "serviceId">);

type MessageDetailsRouteProps =
  | IOStackNavigationRouteProps<
      MessagesParamsList,
      typeof PN_ROUTES.MESSAGE_DETAILS
    >
  | IOStackNavigationRouteProps<PnParamsList, typeof PN_ROUTES.MESSAGE_DETAILS>;

const useCorrectHeader = (
  isAAr: boolean,
  aarBottomSheetRef: RefObject<(() => void) | undefined>,
  userType: SendUserType
) => {
  const { setOptions, goBack } = useIONavigation();
  const startSupportRequest = useOfflineToastGuard(useStartSupportRequest());

  // A layout effect replaces the header of the loading message before the
  // first frame of the message is drawn
  useLayoutEffect(() => {
    const aarAction: HeaderSecondLevel = {
      title: "",
      type: "singleAction",
      firstAction: {
        icon: "closeLarge",
        onPress: () => {
          trackSendAarNotificationClosure(userType);
          aarBottomSheetRef.current?.();
        },
        accessibilityLabel: I18n.t("global.buttons.close"),
        testID: "AAR_close_button"
      }
    };
    const supportRequestAction: HeaderSecondLevel = {
      type: "singleAction",
      title: "",
      firstAction: {
        icon: "help",
        onPress: startSupportRequest,
        accessibilityLabel: I18n.t(
          "global.accessibility.contextualHelp.open.label"
        ),
        testID: "support_close_button"
      },
      goBack,
      backAccessibilityLabel: I18n.t("global.buttons.back")
    };
    setOptions({
      header: () => (
        <HeaderSecondLevel {...(isAAr ? aarAction : supportRequestAction)} />
      ),
      headerShown: true
    });
  }, [
    aarBottomSheetRef,
    goBack,
    isAAr,
    setOptions,
    startSupportRequest,
    userType
  ]);
};

const MessageDetailsContent = (props: MessageDetailsContentProps) => {
  const dispatch = useIODispatch();
  // Be aware that when this screen displays an AAR message, messageId and IUN have
  // the same value. When displaying SEND's notifications via IO Messages, messageId
  // and IUN have differente values
  const {
    messageId,
    serviceId,
    firstTimeOpening,
    sendOpeningSource,
    sendUserType
  } = props;
  const aarBottomSheetRef = useRef<() => void>(undefined);

  const currentFiscalCode = useIOSelector(profileFiscalCodeSelector);
  const sendMessageFromIdSelector = useMemo(
    () => curriedSendMessageFromIdSelector(messageId),
    [messageId]
  );
  const sendMessageOrUndefined = useIOSelector(sendMessageFromIdSelector);

  const isAarMessage = openingSourceIsAarMessage(sendOpeningSource);
  const fiscalCodeOrUndefined = isAarMessage ? undefined : currentFiscalCode;
  const payments = paymentsFromSendMessage(
    fiscalCodeOrUndefined,
    sendMessageOrUndefined
  );
  const paymentsCount = payments?.length ?? 0;
  const androidBackButtonCallback = useCallback(() => {
    if (isAarMessage) {
      trackSendAarNotificationClosure(sendUserType);
      aarBottomSheetRef.current?.();
      return true;
    }
    return false;
  }, [isAarMessage, sendUserType]);

  useHardwareBackButtonWhenFocused(androidBackButtonCallback);
  useCorrectHeader(isAarMessage, aarBottomSheetRef, sendUserType);

  // useEffect for payment tracking and resource dealloaction
  useEffect(() => {
    dispatch(
      startPNPaymentStatusTracking({
        openingSource: sendOpeningSource,
        userType: sendUserType,
        messageId
      })
    );
    return () => {
      dispatch(cancelPreviousAttachmentDownload());
      dispatch(cancelQueuedPaymentUpdates({ messageId }));
      dispatch(cancelPNPaymentStatusTracking({ messageId }));
      if (isAarMessage) {
        dispatch(
          terminateAarFlow({
            messageId,
            currentFlowState: sendAarFlowStates.displayingNotificationData
          })
        );
      }
    };
  }, [dispatch, isAarMessage, messageId, sendOpeningSource, sendUserType]);

  // useEffect for analytics tracking
  useOnFirstRender(() => {
    if (sendMessageOrUndefined != null) {
      const isCancelled = isSENDMessageCancelled(sendMessageOrUndefined);
      const containsF24 = doesSENDMessageIncludeF24(sendMessageOrUndefined);

      trackPNUxSuccess(
        paymentsCount,
        firstTimeOpening,
        isCancelled,
        containsF24,
        sendOpeningSource,
        sendUserType
      );
    } else if (isAarMessage) {
      trackSendAarFailure(
        "Show Notification",
        "Screen rendering with undefined SEND message",
        undefined
      );
    }
  });

  // useFocusEffect to track and update an user-selected payment
  const store = useIOStore();
  useFocusEffect(
    useCallback(() => {
      const globalState = store.getState();
      const paymentToCheckRptId = sendUserSelectedPaymentRptIdSelector(
        globalState,
        sendMessageOrUndefined
      );
      if (paymentToCheckRptId) {
        dispatch(
          updatePaymentForMessage.request({
            messageId,
            paymentId: paymentToCheckRptId,
            serviceId
          })
        );
      }
    }, [dispatch, messageId, sendMessageOrUndefined, serviceId, store])
  );

  if (sendMessageOrUndefined == null) {
    return (
      <OperationResultScreenContent
        isHeaderVisible={isAarMessage}
        pictogram="umbrella"
        subtitle={I18n.t("features.pn.details.loadError.body")}
        title={I18n.t("features.pn.details.loadError.title")}
      />
    );
  }

  return (
    <>
      <MessageDetails
        firstTimeOpening={firstTimeOpening}
        message={sendMessageOrUndefined}
        messageId={messageId}
        payments={payments}
        sendOpeningSource={sendOpeningSource}
        sendUserType={sendUserType}
        serviceId={serviceId}
      />
      {isAarMessage && (
        <SendAarMessageDetailBottomSheetComponent
          aarBottomSheetRef={aarBottomSheetRef}
          sendUserType={sendUserType}
        />
      )}
    </>
  );
};

export const MessageDetailsScreen = ({ route }: MessageDetailsRouteProps) => {
  const { params } = route;
  if (params.sendOpeningSource === "aar") {
    return <MessageDetailsContent {...params} />;
  }
  return (
    <MessageLoader fromNotification={false} messageId={params.messageId}>
      {({ firstTimeOpening, serviceId }) => (
        <MessageDetailsContent
          {...params}
          firstTimeOpening={firstTimeOpening}
          serviceId={serviceId}
        />
      )}
    </MessageLoader>
  );
};
