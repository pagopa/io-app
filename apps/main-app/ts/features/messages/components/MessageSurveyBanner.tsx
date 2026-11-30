import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { Banner, VSpacer } from "@io-app/design-system";
import * as pot from "@pagopa/ts-commons/lib/pot";
import I18n from "i18next";

import { useIOSelector } from "../../../store/hooks";
import { messageSurveyBannerUriSelector } from "../../../store/reducers/backendStatus/remoteConfig";
import { booleanToYesNo } from "../../../utils/analytics";
import { isTestEnv } from "../../../utils/environment";
import { openWebUrl } from "../../../utils/url";
import { PNMessage } from "../../pn/store/types/types";
import {
  SendOpeningSource,
  SendUserType
} from "../../pushNotifications/analytics";
import { serviceDetailsByIdSelector } from "../../services/details/store/selectors";
import { messageDetailsByIdSelector } from "../store/reducers/detailsById";
import { hasAttachmentsSelector } from "../store/reducers/thirdPartyById";
import { UIMessage, UIMessageDetails } from "../types";

const MessageKind = {
  STANDARD: "STANDARD",
  PAYMENT: "PAYMENT",
  SEND: "SEND",
  REMOTE_CONTENT: "REMOTE_CONTENT",
  ATTACHMENT: "ATTACHMENT"
} as const;

type BaseParameters = {
  messageType: MessageKind;
  organizationFiscalCode: string;
  sendingDate: string;
  serviceId: ServiceId;
};

type MessageKind = (typeof MessageKind)[keyof typeof MessageKind];

type QualtricsParameters =
  | SendQualtricsParameters
  | StandardQualtricsParameters;

type SendQualtricsParameters = BaseParameters & {
  firstTimeOpening: "unknown" | StandardFirstTimeOpening;
  messageType: typeof MessageKind.SEND;
  openingSource: "aar" | "message";
  sendUser: "mandatory" | "recipient";
};

type StandardFirstTimeOpening = "no" | "yes";

type StandardMessageKind = Exclude<MessageKind, typeof MessageKind.SEND>;

type StandardQualtricsParameters = BaseParameters & {
  firstTimeOpening: StandardFirstTimeOpening;
  messageType: StandardMessageKind;
};

export const StandardMessageSurveyBanner = ({
  firstTimeOpening,
  message
}: {
  firstTimeOpening: boolean;
  message: UIMessage;
}) => {
  const messageDetailsPot = useIOSelector(state =>
    messageDetailsByIdSelector(state, message.id)
  );
  const hasAttachments = useIOSelector(state =>
    hasAttachmentsSelector(state, message.id)
  );
  const messageDetails = pot.toUndefined(messageDetailsPot);

  if (messageDetails === undefined) {
    return null;
  }

  return (
    <MessageSurveyBanner
      firstTimeOpening={booleanToYesNo(firstTimeOpening)}
      messageType={messageKindFromStandardMessage(
        message,
        messageDetails,
        hasAttachments
      )}
      organizationFiscalCode={message.organizationFiscalCode}
      sendingDate={message.createdAt.toISOString()}
      serviceId={message.serviceId}
    />
  );
};

export const SendMessageSurveyBanner = ({
  firstTimeOpening,
  message,
  sendOpeningSource,
  sendUserType,
  serviceId
}: {
  firstTimeOpening: boolean | undefined;
  message: PNMessage;
  sendOpeningSource: SendOpeningSource;
  sendUserType: SendUserType;
  serviceId: ServiceId;
}) => {
  const serviceDetails = useIOSelector(state =>
    serviceDetailsByIdSelector(state, serviceId)
  );
  const organizationFiscalCode = serviceDetails?.organization.fiscal_code;

  if (organizationFiscalCode === undefined) {
    return null;
  }

  return (
    <MessageSurveyBanner
      firstTimeOpening={
        firstTimeOpening !== undefined
          ? booleanToYesNo(firstTimeOpening)
          : "unknown"
      }
      messageType={MessageKind.SEND}
      openingSource={sendOpeningSource === "aar" ? "aar" : "message"}
      organizationFiscalCode={organizationFiscalCode}
      sendingDate={message.created_at.toISOString()}
      sendUser={sendUserType === "mandatory" ? "mandatory" : "recipient"}
      serviceId={serviceId}
    />
  );
};

const MessageSurveyBanner = (props: QualtricsParameters) => {
  const qualtricsUri = useIOSelector(messageSurveyBannerUriSelector);

  if (qualtricsUri === undefined) {
    return null;
  }

  const url = encodeQualtricsParameters(qualtricsUri, props);

  return (
    <>
      <VSpacer size={16} />
      <Banner
        action={I18n.t("messageDetails.surveyBanner.action")}
        color="neutral"
        content={I18n.t("messageDetails.surveyBanner.content")}
        onPress={() => openWebUrl(url)}
        pictogramName="feedback"
        testID="message-survey-banner"
      />
    </>
  );
};

// ------------------------------ UTILS ----------------------------

const messageKindFromStandardMessage = (
  message: UIMessage,
  messageDetails: UIMessageDetails,
  hasAttachments: boolean
): StandardMessageKind => {
  if (messageDetails.hasRemoteContent) {
    return MessageKind.REMOTE_CONTENT;
  }
  if (hasAttachments) {
    return MessageKind.ATTACHMENT;
  }
  if (
    message.category.tag === "PAYMENT" ||
    messageDetails.paymentData !== undefined
  ) {
    return MessageKind.PAYMENT;
  }

  return MessageKind.STANDARD;
};

const orderQualtricsParameters = (params: QualtricsParameters) => {
  if (params.messageType === MessageKind.SEND) {
    return {
      organizationFiscalCode: params.organizationFiscalCode,
      serviceId: params.serviceId,
      sendingDate: params.sendingDate,
      messageType: params.messageType,
      firstTimeOpening: params.firstTimeOpening,
      openingSource: params.openingSource,
      sendUser: params.sendUser
    };
  }
  return {
    organizationFiscalCode: params.organizationFiscalCode,
    serviceId: params.serviceId,
    sendingDate: params.sendingDate,
    messageType: params.messageType,
    firstTimeOpening: params.firstTimeOpening
  };
};

const encodeQualtricsParameters = (
  qualtricsUrl: string,
  params: QualtricsParameters
): string => {
  // Serialize with an explicit, stable key order so the encoded payload does
  // not depend on the caller's prop/object key insertion order.
  const orderedParams = orderQualtricsParameters(params);

  const parametersBase64Url = Buffer.from(
    JSON.stringify(orderedParams),
    "utf8"
  ).toString("base64url");

  return `${qualtricsUrl}?Q_EED=${parametersBase64Url}`;
};

export const testable = isTestEnv
  ? {
      MessageKind,
      messageKindFromStandardMessage,
      encodeQualtricsParameters,
      MessageSurveyBanner
    }
  : undefined;
