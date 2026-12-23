import { TagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPN";
import { RemoteContentDetails } from "@io-app/api-types/generated/definitions/communication/RemoteContentDetails";
import { ThirdPartyMessageWithContent } from "@io-app/api-types/generated/definitions/communication/ThirdPartyMessageWithContent";
import { ServiceDetails } from "@io-app/api-types/generated/definitions/services/ServiceDetails";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import * as pot from "@pagopa/ts-commons/lib/pot";
import { readableReport } from "@pagopa/ts-commons/lib/reporters";
import { call, delay, put, race, select, take } from "typed-redux-saga/macro";
import { ActionType, isActionOf } from "typesafe-actions";

import { isTestEnv } from "../../../utils/environment";
import { isFIMSLink } from "../../fims/singleSignOn/utils";
import { trackPNPushOpened } from "../../pn/analytics";
import { getServiceDetails } from "../../services/common/saga/getServiceDetails";
import {
  trackMessageDataLoadFailure,
  trackMessageDataLoadInboxSyncTimeout,
  trackMessageDataLoadPending,
  trackMessageDataLoadRequest,
  trackMessageDataLoadSuccess,
  trackRemoteContentMessageDecodingWarning
} from "../analytics";
import {
  cancelGetMessageDataAction,
  getMessageDataAction,
  loadMessageById,
  loadMessageDetails,
  loadThirdPartyMessage,
  RequestGetMessageDataActionType,
  upsertMessageStatusAttributes
} from "../store/actions";
import {
  scheduledPreconditionStatusAction,
  toScheduledPayload
} from "../store/actions/preconditions";
import {
  allPaginatedSelector,
  isLoadingOrUpdatingInbox
} from "../store/reducers/allPaginated";
import { messageDetailsByIdSelector } from "../store/reducers/detailsById";
import { MessageGetStatusFailurePhaseType } from "../store/reducers/messageGetStatus";
import { messageRequiresAppUpdateSelector } from "../store/reducers/messagePrecondition";
import { getPaginatedMessageById } from "../store/reducers/paginatedById";
import { thirdPartyFromIdSelector } from "../store/reducers/thirdPartyById";
import { UIMessage, UIMessageDetails } from "../types";
import { extractContentFromMessageSources } from "../utils";
import {
  ctasFromLocalizedCTAs,
  localizedCTAsFromFrontMatter
} from "../utils/ctas";

const INBOX_SYNC_POLL_INTERVAL_MS = 500;
const MAX_INBOX_SYNC_RETRIES = 10;

export function* handleLoadMessageData(
  action: ActionType<typeof getMessageDataAction.request>
) {
  yield* race({
    polling: call(loadMessageData, action.payload),
    cancelAction: take(cancelGetMessageDataAction)
  });
}

function* commonFailureHandling(
  phase: MessageGetStatusFailurePhaseType,
  loadingStartedFromPushNotification: boolean,
  blockedFromPushNotificationOpt: boolean | undefined = undefined
) {
  yield* call(
    trackMessageDataLoadFailure,
    loadingStartedFromPushNotification,
    phase
  );
  yield* put(
    getMessageDataAction.failure({ blockedFromPushNotificationOpt, phase })
  );
}

function* dispatchSuccessAction(
  paginatedMessage: UIMessage,
  messageDetails: UIMessageDetails,
  thirdPartyMessage: ThirdPartyMessageWithContent | undefined
) {
  const isPNMessageCategory = paginatedMessage.category.tag === TagEnum.PN;
  const containsPayment = isPNMessageCategory
    ? undefined
    : messageDetails.paymentData !== undefined;

  const attachmentCount =
    thirdPartyMessage?.third_party_message.attachments?.length ?? 0;

  const serviceId = paginatedMessage.serviceId;
  const hasFIMSCTA = computeHasFIMSCTA(
    messageDetails,
    serviceId,
    thirdPartyMessage
  );

  const isFCIMessage = paginatedMessage.serviceName === "Firma con IO";
  const hasFCICTA = isFCIMessage
    ? computeHasFCICTA(messageDetails, serviceId, thirdPartyMessage)
    : false;
  const fciMessageType: "not_set" | "request" | "result" = isFCIMessage
    ? hasFCICTA
      ? "request"
      : "result"
    : "not_set";
  const fciResult: "failure" | "not_set" | "success" =
    isFCIMessage && !hasFCICTA
      ? attachmentCount > 0
        ? "success"
        : "failure"
      : "not_set";

  yield* put(
    getMessageDataAction.success({
      containsAttachments: attachmentCount > 0,
      containsPayment,
      createdAt: paginatedMessage.createdAt,
      fciMessageType,
      fciResult,
      firstTimeOpening: !paginatedMessage.isRead,
      hasFIMSCTA,
      hasRemoteContent: !!thirdPartyMessage,
      isLegacyGreenPass: !!messageDetails.euCovidCertificate?.authCode,
      isPNMessage: isPNMessageCategory,
      messageId: paginatedMessage.id,
      organizationFiscalCode: paginatedMessage.organizationFiscalCode,
      organizationName: paginatedMessage.organizationName,
      serviceId: paginatedMessage.serviceId,
      serviceName: paginatedMessage.serviceName
    })
  );
}

function* getMessageDetails(messageId: string) {
  const initialMessageDetailsPot = yield* select(
    messageDetailsByIdSelector,
    messageId
  );
  if (
    !pot.isSome(initialMessageDetailsPot) ||
    pot.isError(initialMessageDetailsPot)
  ) {
    yield* put(loadMessageDetails.request({ id: messageId }));

    const outputAction = yield* take([
      loadMessageDetails.success,
      loadMessageDetails.failure
    ]);
    if (isActionOf(loadMessageDetails.failure, outputAction)) {
      return undefined;
    }

    const finalMessageDetailsPot = yield* select(
      messageDetailsByIdSelector,
      messageId
    );
    return pot.toUndefined(finalMessageDetailsPot);
  }

  return pot.toUndefined(initialMessageDetailsPot);
}

function* getPaginatedMessage(messageId: string) {
  const initialMessagePot = yield* select(getPaginatedMessageById, messageId);
  if (!pot.isSome(initialMessagePot) || pot.isError(initialMessagePot)) {
    yield* put(loadMessageById.request({ id: messageId }));

    const outputAction = yield* take([
      loadMessageById.success,
      loadMessageById.failure
    ]);
    if (isActionOf(loadMessageById.failure, outputAction)) {
      return undefined;
    }

    const finalMessagePot = yield* select(getPaginatedMessageById, messageId);
    return pot.toUndefined(finalMessagePot);
  }

  return pot.toUndefined(initialMessagePot);
}

function* getThirdPartyDataMessage(
  messageId: string,
  isPNMessage: boolean,
  service: ServiceDetails,
  tag: string
) {
  // Third party data may change anytime, so we must retrieve them on every request

  yield* put(
    loadThirdPartyMessage.request({
      id: messageId,
      serviceId: service.id,
      tag
    })
  );

  const outputAction = yield* take([
    loadThirdPartyMessage.success,
    loadThirdPartyMessage.failure
  ]);
  if (isActionOf(loadThirdPartyMessage.failure, outputAction)) {
    return undefined;
  }

  const thirdPartyMessagePot = yield* select(
    thirdPartyFromIdSelector,
    messageId
  );

  const thirdPartyMessageOrUndefined = pot.toUndefined(thirdPartyMessagePot);
  yield* call(
    decodeAndTrackThirdPartyMessageDetailsIfNeeded,
    isPNMessage,
    thirdPartyMessageOrUndefined,
    service,
    tag
  );

  return thirdPartyMessageOrUndefined;
}

function* loadMessageData({
  messageId,
  fromPushNotification
}: RequestGetMessageDataActionType) {
  trackMessageDataLoadRequest(fromPushNotification);

  // Wait to avoid a late list response overwriting the local read status,
  // but don't block message access indefinitely if the list request was cancelled.
  // eslint-disable-next-line functional/no-let
  let retries = 0;
  while (yield* select(isLoadingOrUpdatingInbox)) {
    if (retries >= MAX_INBOX_SYNC_RETRIES) {
      const { inbox } = yield* select(allPaginatedSelector);
      trackMessageDataLoadInboxSyncTimeout(
        fromPushNotification,
        inbox.lastRequest
      );
      break;
    }

    trackMessageDataLoadPending(fromPushNotification);
    yield* delay(INBOX_SYNC_POLL_INTERVAL_MS);
    retries += 1;
  }

  // Make sure that we have the basic message details
  const paginatedMessage = yield* call(getPaginatedMessage, messageId);
  if (!paginatedMessage) {
    yield* call(
      commonFailureHandling,
      "paginatedMessage",
      fromPushNotification
    );
    return;
  }

  const requiresAppUpdate = yield* select(
    messageRequiresAppUpdateSelector,
    paginatedMessage.category.tag
  );
  if (requiresAppUpdate) {
    yield* call(
      commonFailureHandling,
      "updateRequired",
      fromPushNotification,
      true
    );
    // Like SEND preconditions, push opens return to Messages Home without a prompt.
    if (!fromPushNotification) {
      yield* put(
        scheduledPreconditionStatusAction(
          toScheduledPayload(messageId, paginatedMessage.category.tag)
        )
      );
    }
    return;
  }

  // Make sure that we have the service details
  const serviceId = paginatedMessage.serviceId;
  const serviceDetails = yield* call(getServiceDetails, serviceId);
  if (!serviceDetails) {
    yield* call(commonFailureHandling, "serviceDetails", fromPushNotification);
    return;
  }

  // Make sure that we have the message details
  const messageDetails = yield* call(getMessageDetails, messageId);
  if (!messageDetails) {
    yield* call(commonFailureHandling, "messageDetails", fromPushNotification);
    return;
  }

  // If coming from a push notification, we must not show the message details
  // when there are messages preconditions that have to be accepted by the user
  // before reading the message's details. PN is a special case where there
  // are always preconditions and we cannot rely on the `hasPrecondition` flag
  // due to compatibility with older messages
  const isPNMessage = paginatedMessage.category.tag === "PN";
  if (
    fromPushNotification &&
    (isPNMessage || paginatedMessage.hasPrecondition)
  ) {
    if (isPNMessage) {
      trackPNPushOpened();
    }
    yield* call(
      commonFailureHandling,
      "preconditions",
      fromPushNotification,
      true
    );
    return;
  }

  // Make sure to download the third party data if the message has them
  // (PN is always a third party message so in that case make sure to
  // download it regardless of what is in messageDetails)
  const shouldDownloadThirdPartyData =
    messageDetails.hasThirdPartyData || isPNMessage;
  const thirdPartyMessageDetails = shouldDownloadThirdPartyData
    ? yield* call(
        getThirdPartyDataMessage,
        messageId,
        isPNMessage,
        serviceDetails,
        paginatedMessage.category.tag
      )
    : undefined;
  if (shouldDownloadThirdPartyData && !thirdPartyMessageDetails) {
    yield* call(
      commonFailureHandling,
      "thirdPartyMessageDetails",
      fromPushNotification
    );
    return;
  }

  const messageReadCheckSucceded = yield* call(
    setMessageReadIfNeeded,
    paginatedMessage
  );
  if (!messageReadCheckSucceded) {
    yield* call(
      commonFailureHandling,
      "readStatusUpdate",
      fromPushNotification
    );
    return;
  }

  trackMessageDataLoadSuccess(fromPushNotification);
  yield* call(
    dispatchSuccessAction,
    paginatedMessage,
    messageDetails,
    thirdPartyMessageDetails
  );
}

function* setMessageReadIfNeeded(paginatedMessage: UIMessage) {
  const userHadReadMessage = paginatedMessage.isRead;
  if (!userHadReadMessage) {
    yield* put(
      upsertMessageStatusAttributes.request({
        message: paginatedMessage,
        update: { tag: "reading" }
      })
    );

    const outputAction = yield* take([
      upsertMessageStatusAttributes.success,
      upsertMessageStatusAttributes.failure
    ]);
    if (isActionOf(upsertMessageStatusAttributes.failure, outputAction)) {
      return undefined;
    }
  }

  return true;
}

const decodeAndTrackThirdPartyMessageDetailsIfNeeded = (
  isPNMessage: boolean,
  thirdPartyMessageOrUndefined: ThirdPartyMessageWithContent | undefined,
  service: ServiceDetails,
  tag: string
) => {
  if (isPNMessage) {
    return;
  }

  const messageDetails =
    thirdPartyMessageOrUndefined?.third_party_message.details;
  if (messageDetails === undefined) {
    return;
  }

  const decodedDetails = RemoteContentDetails.decode(messageDetails);

  if ("left" in decodedDetails) {
    trackRemoteContentMessageDecodingWarning(
      service.id,
      service.name,
      service.organization.name,
      service.organization.fiscal_code,
      tag,
      readableReport(decodedDetails.left)
    );
  }
};

const computeHasFIMSCTA = (
  messageDetails: UIMessageDetails,
  serviceId: ServiceId,
  thirdPartyMessage: ThirdPartyMessageWithContent | undefined
) => {
  const markdownWithCTAs = extractContentFromMessageSources(
    (messageContent: RemoteContentDetails | UIMessageDetails) =>
      messageContent.markdown,
    messageDetails,
    thirdPartyMessage
  );
  const localizedCTAs = localizedCTAsFromFrontMatter(
    markdownWithCTAs,
    serviceId
  );
  const ctas = ctasFromLocalizedCTAs(localizedCTAs, serviceId);
  if (ctas != null && isFIMSLink(ctas.cta_1.action)) {
    return true;
  }
  if (ctas?.cta_2 != null && isFIMSLink(ctas.cta_2.action)) {
    return true;
  }
  return false;
};

const computeHasFCICTA = (
  messageDetails: UIMessageDetails,
  serviceId: ServiceId,
  thirdPartyMessage: ThirdPartyMessageWithContent | undefined
) => {
  const markdownWithCTAs = extractContentFromMessageSources(
    (messageContent: RemoteContentDetails | UIMessageDetails) =>
      messageContent.markdown,
    messageDetails,
    thirdPartyMessage
  );
  const localizedCTAs = localizedCTAsFromFrontMatter(
    markdownWithCTAs,
    serviceId
  );
  const ctas = ctasFromLocalizedCTAs(localizedCTAs, serviceId);

  const isFCILink = (href: string): boolean => {
    const upperHref = href.toUpperCase();
    return upperHref.includes("FCI_MAIN") || upperHref.includes("/FCI/");
  };

  if (ctas != null && isFCILink(ctas.cta_1.action)) {
    return true;
  }
  if (ctas?.cta_2 != null && isFCILink(ctas.cta_2.action)) {
    return true;
  }
  return false;
};

export const testable = isTestEnv
  ? {
      commonFailureHandling,
      computeHasFIMSCTA,
      decodeAndTrackThirdPartyMessageDetailsIfNeeded,
      dispatchSuccessAction,
      getMessageDetails,
      getPaginatedMessage,
      getThirdPartyDataMessage,
      loadMessageData,
      setMessageReadIfNeeded
    }
  : undefined;
