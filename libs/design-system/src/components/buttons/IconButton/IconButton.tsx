import { GestureResponderEvent, Pressable } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedProps,
  useReducedMotion
} from "react-native-reanimated";

import { useIOColors } from "../../../context";
import { IOColors, IODimensions, IOOpacity } from "../../../core";
import { useScaleAnimation } from "../../../hooks";
import { useIOFontDynamicScale } from "../../../utils/accessibility";
import { WithTestID } from "../../../utils/types";
import {
  AnimatedIcon,
  AnimatedIconWithColorTransition,
  IOIcons,
  IOIconSizeScale
} from "../../icons";
import { iconButtonStyles } from "./styles";

export type IconButton = WithTestID<{
  accessibilityHint?: string;
  accessibilityLabel: string;
  /** Scales the button box with the font, like its icon. */
  allowScaleSize?: boolean;
  color?: "contrast" | "neutral" | "primary";
  disabled?: boolean;
  /**
   * Use for actions that start a JS stack transition: on Android the press
   * animation's commits reset the sliding card's transform, causing a flash.
   */
  disablePressAnimation?: boolean;
  icon: IOIcons;
  iconSize?: IOIconSizeScale;
  onPress: (event: GestureResponderEvent) => void;
  persistentColorMode?: boolean;
}>;

export const IconButton = ({
  color = "primary",
  persistentColorMode = false,
  icon,
  iconSize = 24,
  disabled = false,
  disablePressAnimation = false,
  onPress,
  accessibilityLabel,
  accessibilityHint,
  testID,
  allowScaleSize = false
}: IconButton) => {
  const colors = useIOColors();
  const { dynamicFontScale } = useIOFontDynamicScale();
  const scaledSize = IODimensions.size.iconButton.small * dynamicFontScale;
  const { progress, onPressIn, onPressOut, scaleAnimatedStyle } =
    useScaleAnimation("exaggerated");
  const reducedMotion = useReducedMotion();

  /* Legacy behavior: only `neutral` keeps the light colors */
  const iconColors = (
    persistentColorMode && color === "neutral" ? IOColors.light : colors
  ).component.iconButton[color].foreground;

  // Animate the <Icon> color prop
  const animatedColor = useAnimatedProps(() => {
    const iconColor = interpolateColor(
      progress.value,
      [0, 1],
      [iconColors.default, iconColors.pressed]
    );
    return { color: iconColor };
  });

  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={"button"}
      accessibilityState={{ disabled }}
      // Accessibility
      accessible={true}
      disabled={disabled}
      // Usability
      // Add a touchable area around the button
      hitSlop={8}
      // Events
      onPress={onPress}
      onPressIn={disablePressAnimation ? undefined : onPressIn}
      onPressOut={disablePressAnimation ? undefined : onPressOut}
      // Test
      testID={testID}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          iconButtonStyles.button,
          allowScaleSize
            ? { width: scaledSize, height: scaledSize }
            : iconButtonStyles.size,
          // TODO: split into `disabled && { opacity }` when snapshots can be updated (folded to avoid churn)
          disabled
            ? { opacity: IOOpacity.disabled }
            : !reducedMotion && scaleAnimatedStyle
        ]}
      >
        {!disabled ? (
          <AnimatedIconWithColorTransition
            allowFontScaling
            animatedProps={animatedColor}
            color={iconColors.default}
            name={icon}
            size={iconSize}
          />
        ) : (
          <AnimatedIcon
            allowFontScaling
            color={iconColors.disabled}
            name={icon}
            size={iconSize}
          />
        )}
      </Animated.View>
    </Pressable>
  );
};
