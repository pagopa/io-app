import { useCallback } from "react";
import { GestureResponderEvent } from "react-native";
import {
  SharedValue,
  useDerivedValue,
  useSharedValue,
  withSpring
} from "react-native-reanimated";

import { IoSpringValues } from "../../core";

export const useSpringPressProgressValue = (
  springValue: IoSpringValues = "button"
): {
  onPressIn: (event: GestureResponderEvent) => void;
  onPressOut: (event: GestureResponderEvent) => void;
  isPressed: SharedValue<number>;
  progress: SharedValue<number>;
} => {
  const isPressed: SharedValue<number> = useSharedValue(0);

  const progress = useDerivedValue(() =>
    withSpring(isPressed.value, IoSpringValues[springValue])
  );

  const onPressIn = useCallback(() => {
    isPressed.value = 1;
  }, [isPressed]);
  const onPressOut = useCallback(() => {
    isPressed.value = 0;
  }, [isPressed]);

  return { isPressed, onPressIn, onPressOut, progress };
};
