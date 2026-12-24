import { GestureResponderEvent, ViewStyle } from "react-native";
import {
  AnimatedStyle,
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle
} from "react-native-reanimated";

import { IoScaleEffect } from "../core";
import { useSpringPressProgressValue } from "../utils/hooks";

export const useScaleAnimation = (
  magnitude: IoScaleEffect = "slight"
): {
  onPressIn: (event: GestureResponderEvent) => void;
  onPressOut: (event: GestureResponderEvent) => void;
  isPressed: SharedValue<number>;
  progress: SharedValue<number>;
  scaleAnimatedStyle: AnimatedStyle<ViewStyle>;
} => {
  const { isPressed, progress, onPressIn, onPressOut } =
    useSpringPressProgressValue("button");

  // Scaling transformation applied when the button is pressed
  const animationScaleValue = IoScaleEffect[magnitude];

  const scaleAnimatedStyle = useAnimatedStyle(() => {
    // Scale down button slightly when pressed
    const scale = interpolate(
      progress.value,
      [0, 1],
      [1, animationScaleValue],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ scale }]
    };
  });

  return { isPressed, progress, onPressIn, onPressOut, scaleAnimatedStyle };
};
