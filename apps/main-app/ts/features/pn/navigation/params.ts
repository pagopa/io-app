import { StackNavigationOptions } from "@react-navigation/stack";

import { SendAarCieCardReadingScreenRouteParams } from "../aar/screen/SendAarCieCardReadingScreen";
import { SendEngagementScreenNavigationParams } from "../aar/screen/SendEngagementScreen";
import { SendQRScanFlowScreenProps } from "../aar/screen/SendQRScanFlowScreen";
import { MessageAttachmentScreenRouteParams } from "../screens/MessageAttachmentScreen";
import { MessageDetailsScreenRouteParams } from "../screens/MessageDetailsScreen";
import { PaidPaymentScreenRouteParams } from "../screens/PaidPaymentScreen";
import PN_ROUTES from "./routes";

/** The screens of a SEND message, opened from the inbox or from an AAR */
export type PnMessageParamsList = {
  [PN_ROUTES.CANCELLED_MESSAGE_PAID_PAYMENT]: PaidPaymentScreenRouteParams;
  [PN_ROUTES.MESSAGE_ATTACHMENT]: MessageAttachmentScreenRouteParams;
  [PN_ROUTES.MESSAGE_DETAILS]: MessageDetailsScreenRouteParams;
};

export type PnParamsList = PnMessageParamsList & {
  // ENGAGEMENT BANNER
  [PN_ROUTES.ACTIVATION_BANNER_FLOW]: undefined;
  // SEND ENGAGEMENT
  [PN_ROUTES.ENGAGEMENT_SCREEN]: SendEngagementScreenNavigationParams;
  // SEND AAR FLOW
  [PN_ROUTES.QR_SCAN_FLOW]: SendQRScanFlowScreenProps;
  [PN_ROUTES.SEND_AAR_CIE_CAN_EDUCATIONAL]: AnimationParamType;
  [PN_ROUTES.SEND_AAR_CIE_CAN_INSERTION]: AnimationParamType;
  [PN_ROUTES.SEND_AAR_CIE_CARD_READING]: AnimationParamType &
    SendAarCieCardReadingScreenRouteParams;
  [PN_ROUTES.SEND_AAR_CIE_CARD_READING_EDUCATIONAL]: AnimationParamType;
  [PN_ROUTES.SEND_AAR_DELEGATION_PROPOSAL]: undefined;
  [PN_ROUTES.SEND_AAR_ERROR]: undefined;
  [PN_ROUTES.SEND_AAR_NFC_ACTIVATION]: undefined;
  [PN_ROUTES.SEND_ENGAGEMENT_ACTIVATION_ERROR]: undefined;
  [PN_ROUTES.SEND_ENGAGEMENT_ON_FIRST_APP_OPENING]: undefined;
};
type AnimationParamType =
  | Pick<StackNavigationOptions, "animationTypeForReplace">
  | undefined;
