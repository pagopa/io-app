import { PropsWithChildren, ReactElement, useEffect } from "react";

import { useHeaderSecondLevel } from "../../../../hooks/useHeaderSecondLevel";
import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import ROUTES from "../../../../navigation/routes";
import { trackOpenMessageFromSuccessData } from "../../analytics";
import { useLoadMessageData } from "../../hooks/useLoadMessageData";
import { MESSAGES_ROUTES } from "../../navigation/routes";
import { SuccessGetMessageDataActionType } from "../../store/actions";
import { MessageRouterScreenErrorComponent } from "../MessageRouter/MessageRouterScreenErrorComponent";
import { MessageDetailsSkeleton } from "./MessageDetailsSkeleton";

type MessageLoaderProps = {
  children: (message: SuccessGetMessageDataActionType) => ReactElement;
  fromNotification: boolean;
  messageId: string;
};

/** The header of the message until it is loaded, then set by the message */
const MessagePlaceholder = ({ children }: PropsWithChildren) => {
  useHeaderSecondLevel({
    title: "",
    supportRequest: true
  });

  return children;
};

/**
 * Load the message shown by a screen, showing a skeleton while loading and an
 * error if it can't be loaded
 */
export const MessageLoader = ({
  children,
  fromNotification,
  messageId
}: MessageLoaderProps) => {
  const navigation = useIONavigation();
  const { status, retry } = useLoadMessageData(messageId, fromNotification);

  useEffect(() => {
    if (status.status === "blocked") {
      // Messages with preconditions are never shown from a push notification:
      // the user has to open them from the inbox, where preconditions are
      // shown first
      navigation.navigate(ROUTES.MAIN, {
        screen: MESSAGES_ROUTES.MESSAGES_HOME
      });
    } else if (status.status === "success") {
      trackOpenMessageFromSuccessData(status.successData, fromNotification);
    }
  }, [fromNotification, navigation, status]);

  if (status.status === "success") {
    return children(status.successData);
  }
  return (
    <MessagePlaceholder>
      {status.status === "error" ? (
        <MessageRouterScreenErrorComponent
          messageId={messageId}
          onCancel={navigation.goBack}
          onRetry={retry}
        />
      ) : (
        <MessageDetailsSkeleton />
      )}
    </MessagePlaceholder>
  );
};
