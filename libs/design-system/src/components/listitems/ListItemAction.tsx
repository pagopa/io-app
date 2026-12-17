import { ComponentProps, useCallback } from "react";
import { GestureResponderEvent, Pressable, View } from "react-native";
import Animated from "react-native-reanimated";

import { useIOColors } from "../../context";
import { IoDimensions } from "../../core";
import { triggerHaptic } from "../../functions";
import { useListItemAnimation } from "../../hooks";
import { useIOFontDynamicScale } from "../../utils/accessibility";
import { WithTestID } from "../../utils/types";
import { AnimatedIcon, IoIcons } from "../icons";
import { ButtonText } from "../typography/ButtonText";
import { IoListItemStyles } from "./styles";

export type ListItemAction = Pick<
  ComponentProps<typeof Pressable>,
  "accessibilityHint" | "accessibilityLabel" | "accessibilityRole"
> &
  WithTestID<{
    icon?: IoIcons;
    label: string;
    onPress: (event: GestureResponderEvent) => void;
    variant: "danger" | "primary";
  }>;

export const ListItemAction = ({
  variant,
  label,
  onPress,
  icon,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole = "button",
  testID
}: ListItemAction) => {
  const { onPressIn, onPressOut, scaleAnimatedStyle, backgroundAnimatedStyle } =
    useListItemAnimation();

  const handleOnPress = useCallback(
    (event: GestureResponderEvent) => {
      triggerHaptic("impactLight");
      onPress(event);
    },
    [onPress]
  );

  const listItemColors = useIOColors().component.listItem;

  const { dynamicFontScale, spacingScaleMultiplier } = useIOFontDynamicScale();

  const listItemAccessibilityLabel = accessibilityLabel || `${label}`;

  const foregroundColor = listItemColors.foreground.action[variant];

  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={listItemAccessibilityLabel}
      accessibilityRole={accessibilityRole}
      accessible={true}
      onPress={handleOnPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onTouchEnd={onPressOut}
      testID={testID}
    >
      <Animated.View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[IoListItemStyles.listItem, backgroundAnimatedStyle]}
      >
        <Animated.View
          style={[
            IoListItemStyles.listItemInner,
            {
              columnGap:
                IoDimensions.gap.listItem.default.leading *
                dynamicFontScale *
                spacingScaleMultiplier
            },
            scaleAnimatedStyle
          ]}
        >
          {icon && (
            <AnimatedIcon
              allowFontScaling
              color={foregroundColor}
              name={icon}
              size={IoDimensions.size.icon.listItem}
            />
          )}
          <View style={{ flexGrow: 1, flexShrink: 1 }}>
            <ButtonText color={foregroundColor}>{label}</ButtonText>
          </View>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
};
