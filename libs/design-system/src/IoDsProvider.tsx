import {
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import {
  AccessibilityInfo,
  Appearance,
  AppState,
  type ColorSchemeName,
  View
} from "react-native";
import Animated, {
  Easing,
  SequencedTransition,
  SlideInUp,
  SlideOutUp
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import type { ToastContext } from "./components/toast/context";
import type { Toast } from "./components/toast/types";

import { Dismissable } from "./components/templates";
import { ToastNotification } from "./components/toast/ToastNotification";
import { IoToastRef, useIOToast } from "./components/toast/useIOToast";
import { IoDsContext } from "./context/IoDsContext";
import { IoDimensions } from "./core";
import { type IoColorMode, IoColors } from "./core/tokens";
import { triggerHaptic } from "./functions";
import { isSwitchAccessEnabled } from "./native/switchAccess";
import { throttle } from "./utils/throttle";

/**
 * The maximum number of toasts that can be displayed at the same time. If the
 * number of toasts exceeds this number, the oldest one will be removed.
 */
export const MAX_TOAST_STACK_SIZE = 3;

/** The time in milliseconds that a toast notification will be displayed. */
export const TOAST_DURATION_TIME = 5000;

/** The time in milliseconds between two toast notifications. */
export const TOAST_THROTTLE_TIME = 500;

type ToastNotificationStackItem = Toast & { id: number };
type ToastNotificationStackItemProps = Pick<Dismissable, "onDismiss"> &
  ToastNotificationStackItem;

const ToastNotificationStackItem = ({
  onDismiss,
  ...toast
}: ToastNotificationStackItemProps) => (
  <Animated.View
    entering={SlideInUp.springify().damping(16).mass(0.9).stiffness(90)}
    exiting={SlideOutUp.duration(700).easing(Easing.inOut(Easing.exp))}
    layout={SequencedTransition.duration(500).delay(50)}
    style={{ paddingBottom: IoDimensions.gap.toast.items }}
  >
    <Dismissable onDismiss={onDismiss}>
      <ToastNotification {...toast} />
    </Dismissable>
  </Animated.View>
);

type Props = {
  isExperimentalEnabled?: boolean;
  isNewTypefaceEnabled?: boolean;
  theme?: ColorSchemeName;
};

export const IoDsProvider = ({
  children,
  isExperimentalEnabled,
  isNewTypefaceEnabled,
  theme
}: PropsWithChildren<Props>) => {
  const [isExperimental, setExperimental] = useState(
    isExperimentalEnabled ?? false
  );
  const [newTypefaceEnabled, setNewTypefaceEnabled] = useState(
    isNewTypefaceEnabled ?? true
  );
  const [currentTheme, setCurrentTheme] = useState<
    "unspecified" | ColorSchemeName
  >(theme ?? "unspecified");
  const [switchAccessEnabled, setSwitchAccessEnabled] = useState(false);
  const toastId = useRef(1);
  const [toasts, setToasts] = useState<
    ReadonlyArray<ToastNotificationStackItem>
  >([]);

  const resolvedTheme =
    currentTheme === "unspecified"
      ? (Appearance.getColorScheme() ?? "light")
      : currentTheme;
  const themeType: IoColorMode = resolvedTheme === "dark" ? "dark" : "light";
  const colors = themeType === "dark" ? IoColors.dark : IoColors.light;

  const setTheme = useCallback((newTheme: ColorSchemeName) => {
    setCurrentTheme(newTheme);
  }, []);

  useEffect(() => {
    const updateSwitchAccessState = () =>
      void isSwitchAccessEnabled().then(setSwitchAccessEnabled);

    void updateSwitchAccessState();
    const subscription = AppState.addEventListener("change", state => {
      if (state === "active") {
        void updateSwitchAccessState();
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const addToast = useCallback((toast: Toast): number => {
    const id = (toastId.current ?? 0) + 1;
    toastId.current = id;
    setToasts(prevToasts => {
      if (prevToasts.length >= MAX_TOAST_STACK_SIZE) {
        const mostRecentToasts = prevToasts.slice(0, -1);
        return [{ id, ...toast }, ...mostRecentToasts];
      }

      return [{ id, ...toast }, ...prevToasts];
    });

    setTimeout(() => {
      setToasts(prevToasts => prevToasts.filter(t => t.id !== id));
    }, TOAST_DURATION_TIME);

    if (toast.hapticFeedback) {
      triggerHaptic(toast.hapticFeedback);
    }

    AccessibilityInfo.announceForAccessibilityWithOptions(toast.message, {
      queue: true
    });

    return id;
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts(prevToasts => prevToasts.filter(t => t.id !== id));
  }, []);

  const removeAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const toast = useMemo<ToastContext>(
    () => ({
      addToast: throttle(addToast, TOAST_THROTTLE_TIME),
      removeToast: throttle(removeToast, TOAST_THROTTLE_TIME),
      removeAllToasts
    }),
    [addToast, removeToast, removeAllToasts]
  );

  const value = useMemo(
    () => ({
      isExperimental,
      setExperimental,
      newTypefaceEnabled,
      setNewTypefaceEnabled,
      themeType,
      colors,
      setTheme,
      switchAccessEnabled,
      toast
    }),
    [
      isExperimental,
      newTypefaceEnabled,
      themeType,
      colors,
      setTheme,
      switchAccessEnabled,
      toast
    ]
  );

  return (
    <IoDsContext.Provider value={value}>
      <InitializeToastRef />
      <SafeAreaView
        pointerEvents="box-none"
        style={{
          zIndex: 1000,
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          top: 0,
          overflow: "visible"
        }}
      >
        <View
          pointerEvents="box-none"
          style={{ padding: IoDimensions.padding.screen.default }}
        >
          {toasts.map(notification => (
            <ToastNotificationStackItem
              key={notification.id}
              {...notification}
              onDismiss={() => removeToast(notification.id)}
            />
          ))}
        </View>
      </SafeAreaView>
      {children}
    </IoDsContext.Provider>
  );
};

const InitializeToastRef = () => {
  const toast = useIOToast();
  IoToastRef.current = toast;
  return null;
};
