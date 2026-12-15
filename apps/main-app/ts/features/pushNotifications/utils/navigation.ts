import { CommonActions } from "@react-navigation/native";

import { MESSAGES_ROUTES } from "../../messages/navigation/routes";
import { MessageDetailsScreenRouteParams } from "../../messages/screens/MessageDetailsScreen";

/**
 * Show only the message screen in the Messages navigator, replacing its state
 * so that a previous message can't interfere with the new one. SEND messages
 * can't be opened from push notifications, so the message is shown as a
 * standard one.
 */
export const navigateToMessageDetailsAction = (
  params: MessageDetailsScreenRouteParams
) =>
  CommonActions.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
    state: {
      routes: [{ name: MESSAGES_ROUTES.MESSAGE_DETAIL, params }]
    }
  });
