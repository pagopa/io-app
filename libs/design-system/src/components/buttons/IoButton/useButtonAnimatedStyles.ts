import {
  interpolateColor,
  SharedValue,
  useAnimatedProps,
  useAnimatedStyle
} from "react-native-reanimated";

import type { IoColorTheme } from "../../../core";
import type { IoButtonColor, IoButtonVariant } from "./IoButton";

type IoButtonColors =
  IoColorTheme["component"]["button"][IoButtonVariant][IoButtonColor];

export const useButtonAnimatedStyles = (
  variant: IoButtonVariant,
  buttonColors: IoButtonColors,
  progress: SharedValue<number>
) => {
  // Interpolate animation values from `isPressed` values
  const pressedAnimationStyle = useAnimatedStyle(() => {
    // `link` variant doesn't need this animated style
    if (variant === "link") {
      return {};
    }

    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      [buttonColors.background.default, buttonColors.background.pressed]
    );

    const borderColor = interpolateColor(
      progress.value,
      [0, 1],
      [buttonColors.foreground.default, buttonColors.foreground.pressed]
    );

    return variant === "outline"
      ? { backgroundColor, borderColor }
      : { backgroundColor };
  });

  const pressedColorLabelAnimationStyle = useAnimatedStyle(() => ({
    color: interpolateColor(
      progress.value,
      [0, 1],
      [buttonColors.foreground.default, buttonColors.foreground.pressed]
    )
  }));

  const iconColorAnimatedStyle = useAnimatedProps(() => ({
    color: interpolateColor(
      progress.value,
      [0, 1],
      [buttonColors.foreground.default, buttonColors.foreground.pressed]
    )
  }));

  return {
    buttonAnimatedStyle: pressedAnimationStyle,
    labelAnimatedStyle: pressedColorLabelAnimationStyle,
    iconColorAnimatedStyle
  };
};
