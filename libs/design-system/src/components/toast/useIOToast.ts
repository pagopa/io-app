import { createRef, RefObject, useCallback, useMemo } from "react";

import { useIoDsContext } from "../../context/IoDsContext";
import { ToastOptions } from "./types";

export const useIOToast = () => {
  const { addToast, removeToast, removeAllToasts } = useIoDsContext().toast;

  const show = useCallback(
    (message: string, options: ToastOptions) => {
      addToast({ message, ...options });
    },
    [addToast]
  );

  const error = useCallback(
    (message: string) => {
      show(message, {
        variant: "error",
        icon: "errorFilled",
        hapticFeedback: "notificationError"
      });
    },
    [show]
  );

  const info = useCallback(
    (message: string) => {
      show(message, {
        variant: "info",
        icon: "infoFilled",
        hapticFeedback: "impactMedium"
      });
    },
    [show]
  );

  const success = useCallback(
    (message: string) => {
      show(message, {
        variant: "success",
        icon: "success",
        hapticFeedback: "notificationSuccess"
      });
    },
    [show]
  );

  const warning = useCallback(
    (message: string) => {
      show(message, {
        variant: "warning",
        icon: "warningFilled",
        hapticFeedback: "notificationWarning"
      });
    },
    [show]
  );

  return useMemo(
    () => ({
      show,
      error,
      info,
      success,
      warning,
      hide: removeToast,
      hideAll: removeAllToasts
    }),
    [show, error, info, success, warning, removeToast, removeAllToasts]
  );
};

export type IoToast = ReturnType<typeof useIOToast>;

export const IoToastRef = createRef<IoToast>() as RefObject<IoToast>;

export const IoToast: IoToast = {
  show: (message: string, options: ToastOptions) =>
    IoToastRef.current?.show(message, options),
  error: (message: string) => IoToastRef.current?.error(message),
  warning: (message: string) => IoToastRef.current?.warning(message),
  success: (message: string) => IoToastRef.current?.success(message),
  info: (message: string) => IoToastRef.current?.info(message),
  hideAll: () => IoToastRef.current?.hideAll(),
  hide: (id: number) => IoToastRef.current?.hide(id)
};
