import I18n from "i18next";

import { OperationResultScreenContent } from "../../../components/screens/OperationResultScreenContent";
import { useHeaderSecondLevel } from "../../../hooks/useHeaderSecondLevel";
import {
  IOStackNavigationRouteProps,
  useIONavigation
} from "../../../navigation/params/AppParamsList";
import { MessageLoader } from "../components/MessageDetail/MessageLoader";
import { MessagesParamsList } from "../navigation/params";

type MessageGreenPassScreenProps = IOStackNavigationRouteProps<
  MessagesParamsList,
  "MESSAGE_GREEN_PASS"
>;

export const MessageGreenPassContent = () => {
  const navigation = useIONavigation();

  useHeaderSecondLevel({
    title: "",
    supportRequest: true
  });

  return (
    <OperationResultScreenContent
      action={{
        label: I18n.t("features.greenPass.button"),
        onPress: navigation.goBack,
        testID: "green-pass-button"
      }}
      isHeaderVisible
      pictogram="attention"
      title={I18n.t("features.greenPass.title")}
    />
  );
};

export const MessageGreenPassScreen = ({
  route
}: MessageGreenPassScreenProps) => (
  <MessageLoader
    fromNotification={route.params.fromNotification}
    messageId={route.params.messageId}
  >
    {() => <MessageGreenPassContent />}
  </MessageLoader>
);
