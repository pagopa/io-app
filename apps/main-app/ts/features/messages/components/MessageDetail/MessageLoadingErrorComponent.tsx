import I18n from "i18next";
import { useEffect, useMemo } from "react";

import {
  OperationResultScreenContent,
  OperationResultScreenContentProps
} from "../../../../components/screens/OperationResultScreenContent";
import { useIOSelector } from "../../../../store/hooks";
import { GlobalState } from "../../../../store/reducers/types";
import { isTestEnv } from "../../../../utils/environment";
import { trackMessageNotFoundScreen } from "../../analytics";
import {
  MessageLoadingErrorVariant,
  messageLoadingErrorVariantSelector
} from "../../store/reducers/messageGetStatus";

export const MessageLoadingErrorComponent = ({
  onRetry,
  onCancel,
  messageId
}: {
  messageId: string;
  onCancel: () => void;
  onRetry: () => void;
}) => {
  const errorVariant = useIOSelector((state: GlobalState) =>
    messageLoadingErrorVariantSelector(state, messageId)
  );
  const errorMap = useMemo(
    () => getMessageLoadingErrorMap(onRetry, onCancel),
    [onRetry, onCancel]
  );
  const componentProps = errorMap[errorVariant];
  useEffect(() => {
    if (errorVariant === "messageNotFound") {
      trackMessageNotFoundScreen();
    }
  }, [errorVariant]);

  return <OperationResultScreenContent {...componentProps} isHeaderVisible />;
};

// -------------- Selector and utils for error handling --------------

const getMessageLoadingErrorMap = (
  onRetry: () => void,
  onCancel: () => void
): {
  [key in MessageLoadingErrorVariant]: OperationResultScreenContentProps;
} => ({
  messageNotFound: {
    pictogram: "empty",
    title: I18n.t("messageDetails.notFound.title"),
    subtitle: I18n.t("messageDetails.notFound.subtitle"),
    action: {
      label: I18n.t("global.buttons.close"),
      onPress: onCancel,
      testID: "messageLoadingError-close-button"
    }
  },
  thirdPartyError: {
    pictogram: "umbrella",
    title: I18n.t("messageDetails.remoteContentError.title"),
    subtitle: I18n.t("messageDetails.remoteContentError.body"),
    action: {
      label: I18n.t("global.buttons.retry"),
      onPress: onRetry,
      testID: "messageLoadingError-retry-button"
    },
    secondaryAction: {
      label: I18n.t("global.buttons.cancel"),
      onPress: onCancel,
      testID: "messageLoadingError-cancel-button"
    }
  },
  genericError: {
    pictogram: "umbrella",
    title: I18n.t("global.genericError"),
    action: {
      label: I18n.t("global.buttons.retry"),
      onPress: onRetry,
      testID: "messageLoadingError-retry-button"
    },
    secondaryAction: {
      label: I18n.t("global.buttons.cancel"),
      onPress: onCancel,
      testID: "messageLoadingError-cancel-button"
    }
  }
});
export const testable = isTestEnv
  ? {
      getMessageLoadingErrorMap
    }
  : undefined;
