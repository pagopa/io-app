import PN_ROUTES from "../../pn/navigation/routes";
import { MessageAttachmentScreenRouteParams as PnMessageAttachmentScreenRouteParams } from "../../pn/screens/MessageAttachmentScreen";
import { InboxMessageDetailsParams } from "../../pn/screens/MessageDetailsScreen";
import { PaidPaymentScreenRouteParams } from "../../pn/screens/PaidPaymentScreen";
import { MessageAttachmentScreenRouteParams } from "../screens/MessageAttachmentScreen";
import { MessageCalendarScreenRouteParams } from "../screens/MessageCalendarScreen";
import { MessageDetailsScreenRouteParams } from "../screens/MessageDetailsScreen";
import { MESSAGES_ROUTES } from "./routes";

export type MessagesParamsList = {
  [MESSAGES_ROUTES.MESSAGE_DETAIL]: MessageDetailsScreenRouteParams;
  [MESSAGES_ROUTES.MESSAGE_DETAIL_ATTACHMENT]: MessageAttachmentScreenRouteParams;
  [MESSAGES_ROUTES.MESSAGE_DETAIL_CALENDAR]: MessageCalendarScreenRouteParams;
  [PN_ROUTES.CANCELLED_MESSAGE_PAID_PAYMENT]: PaidPaymentScreenRouteParams;
  [PN_ROUTES.MESSAGE_ATTACHMENT]: PnMessageAttachmentScreenRouteParams;
  [PN_ROUTES.MESSAGE_DETAILS]: InboxMessageDetailsParams;
};
