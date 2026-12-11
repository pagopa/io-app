import { StackNavigationOptions } from "@react-navigation/stack";

import { SendAarCieCardReadingScreenRouteParams } from "../aar/screen/SendAarCieCardReadingScreen";
import { SendEngagementScreenNavigationParams } from "../aar/screen/SendEngagementScreen";
import { SendQRScanFlowScreenProps } from "../aar/screen/SendQRScanFlowScreen";
import { AarMessageDetailsParams } from "../screens/MessageDetailsScreen";
import PN_ROUTES from "./routes";

export type PnParamsList = {
  // ENGAGEMENT BANNER
  [PN_ROUTES.ACTIVATION_BANNER_FLOW]: undefined;
  // SEND ENGAGEMENT
  [PN_ROUTES.ENGAGEMENT_SCREEN]: SendEngagementScreenNavigationParams;
  // SEND AAR MESSAGE
  [PN_ROUTES.MESSAGE_DETAILS]: AarMessageDetailsParams;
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
