import { MessageCategory } from "@io-app/api-types/generated/definitions/communication/MessageCategory";
import { TagEnum as BaseTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryBase";
import { TagEnum as PNTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPN";
import { NavigatorScreenParams } from "@react-navigation/native";
import { useCallback } from "react";

import { useIONavigation } from "../../../navigation/params/AppParamsList";
import PN_ROUTES from "../../pn/navigation/routes";
import { trackMessageRouterScreen } from "../analytics";
import { MessagesParamsList } from "../navigation/params";
import { MESSAGES_ROUTES } from "../navigation/routes";

const messageScreenParams = (
  messageId: string,
  categoryTag: MessageCategory["tag"]
): NavigatorScreenParams<MessagesParamsList> => {
  switch (categoryTag) {
    case BaseTagEnum.EU_COVID_CERT:
      return {
        screen: MESSAGES_ROUTES.MESSAGE_GREEN_PASS,
        params: { messageId, fromNotification: false }
      };
    case PNTagEnum.PN:
      return {
        screen: PN_ROUTES.MESSAGE_DETAILS,
        params: {
          messageId,
          sendOpeningSource: "message",
          sendUserType: "not_set"
        }
      };
    default:
      return {
        screen: MESSAGES_ROUTES.MESSAGE_DETAIL,
        params: { messageId, fromNotification: false }
      };
  }
};

/** Open a message from the inbox, in the screen of its category, which loads it */
export const useOpenMessage = () => {
  const navigation = useIONavigation();

  return useCallback(
    (messageId: string, categoryTag: MessageCategory["tag"]) => {
      trackMessageRouterScreen();
      navigation.navigate(
        MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
        messageScreenParams(messageId, categoryTag)
      );
    },
    [navigation]
  );
};
