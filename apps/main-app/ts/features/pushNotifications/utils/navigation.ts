import { CommonActions } from "@react-navigation/native";

import { MESSAGES_ROUTES } from "../../messages/navigation/routes";
import { MessageDetailsScreenRouteParams } from "../../messages/screens/MessageDetailsScreen";

/**
 * Open a new Messages navigator containing only the message screen. This
 * replaces any existing navigation state within the Messages navigator, thus
 * avoiding edge cases where the previous message's state would interfere with
 * the new one. SEND messages can't be opened from push notifications, so the
 * message is shown as a standard one.
 */
export const navigateToMessageDetailsAction = (
  params: MessageDetailsScreenRouteParams
) =>
  CommonActions.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
    state: {
      routes: [{ name: MESSAGES_ROUTES.MESSAGE_DETAIL, params }]
    }
  });
