import { PnMessageParamsList } from "../../pn/navigation/params";
import { MessageAttachmentScreenRouteParams } from "../screens/MessageAttachmentScreen";
import { MessageCalendarScreenRouteParams } from "../screens/MessageCalendarScreen";
import { MessageDetailsScreenRouteParams } from "../screens/MessageDetailsScreen";
import { MESSAGES_ROUTES } from "./routes";

export type MessagesParamsList = PnMessageParamsList & {
  [MESSAGES_ROUTES.MESSAGE_DETAIL]: MessageDetailsScreenRouteParams;
  [MESSAGES_ROUTES.MESSAGE_DETAIL_ATTACHMENT]: MessageAttachmentScreenRouteParams;
  [MESSAGES_ROUTES.MESSAGE_DETAIL_CALENDAR]: MessageCalendarScreenRouteParams;
  [MESSAGES_ROUTES.MESSAGE_GREEN_PASS]: MessageDetailsScreenRouteParams;
};
