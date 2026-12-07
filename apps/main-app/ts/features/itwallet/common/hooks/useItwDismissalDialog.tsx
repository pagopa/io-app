import { useIsFocused } from "@react-navigation/core";
import I18n from "i18next";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

import { useHardwareBackButton } from "../../../../hooks/useHardwareBackButton";
import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import {
  trackItwDismissalAction,
  trackItwDismissalContext
} from "../../analytics";
import { ItwScreenFlowContext } from "../../analytics/utils/types";
import { useItwDisableGestureNavigation } from "./useItwDisableGestureNavigation";

type ItwDismissalDialogProps = {
  customLabels?: {
    body?: string;
    cancelLabel?: string;
    confirmLabel?: string;
    title?: string;
  };
  dismissalContext?: ItwScreenFlowContext;
  enabled?: boolean;
  handleDismiss?: () => void;
};

/**
 * Allows to show a dismissal dialog in which the user must confirm the desire
 * to close the current flow. This hook also handles the hardware back button to
 * show the dialog when the user presses the back button.
 *
 * @param handleDismiss - An optionalfunction that will be called when the user
 *   confirms the dismissal.
 * @param dismissalContext - An optional dismissal context to be used for
 *   analytics tracking.
 * @param enabled - If false, disables the internal hardware back handler.
 * @param customLabels - Optional object to override the default title, message,
 *   confirm button label, and cancel button label.
 * @returns A function that can be used to show the dialog
 */
export const useItwDismissalDialog = ({
  handleDismiss,
  dismissalContext,
  enabled = true,
  customLabels = {}
}: ItwDismissalDialogProps = {}) => {
  const navigation = useIONavigation();
  const [isDismissing, setIsDismissing] = useState(false);
  const isFocused = useIsFocused();

  const title =
    customLabels.title ?? I18n.t("features.itWallet.generic.alert.title");
  const body =
    customLabels.body ?? I18n.t("features.itWallet.generic.alert.body");
  const confirmLabel =
    customLabels.confirmLabel ??
    I18n.t("features.itWallet.generic.alert.confirm");
  const cancelLabel =
    customLabels.cancelLabel ??
    I18n.t("features.itWallet.generic.alert.cancel");

  const trackUserAction = (label: string) => {
    if (dismissalContext) {
      trackItwDismissalAction({
        ...dismissalContext,
        user_action: label
      });
    }
  };

  const show = () => {
    if (dismissalContext) {
      trackItwDismissalContext(dismissalContext);
    }

    Alert.alert(title, body, [
      {
        text: cancelLabel,
        style: "cancel",
        onPress: () => {
          trackUserAction(cancelLabel);
        }
      },
      {
        text: confirmLabel,
        style: "destructive",
        onPress: () => {
          trackUserAction(confirmLabel);
          setIsDismissing(true);
        }
      }
    ]);
  };

  // Gestures disabled when using dismissal dialogs.
  // TODO: Add proper handling for gesture navigation
  useItwDisableGestureNavigation(enabled);

  useHardwareBackButton(() => {
    if (enabled && isFocused) {
      show();
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (isDismissing) {
      // Reset first: `handleDismiss` is often an inline callback, so the effect
      // would otherwise run it again on every re-render it triggers.
      setIsDismissing(false);
      (handleDismiss || navigation.popToTop)();
    }
  }, [isDismissing, handleDismiss, navigation]);

  return { show };
};
