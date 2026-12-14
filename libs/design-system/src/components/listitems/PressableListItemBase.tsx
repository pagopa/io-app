import { ComponentProps, PropsWithChildren, useCallback } from "react";
import { GestureResponderEvent, Pressable } from "react-native";
import Animated from "react-native-reanimated";

import { IoDimensions } from "../../core";
import { triggerHaptic } from "../../functions";
import { useListItemAnimation } from "../../hooks";
import { WithTestID } from "../../utils/types";
import { IoListItemStyles } from "./styles";

export type PressableListItemBaseProps = WithTestID<
  Pick<
    ComponentProps<typeof Pressable>,
    | "accessibilityHint"
    | "accessibilityLabel"
    | "accessibilityRole"
    | "accessibilityState"
    | "onPress"
  >
>;

export const PressableListItemBase = ({
  onPress,
  testID,
  children,
  accessibilityRole,
  ...props
}: PropsWithChildren<PressableListItemBaseProps>) => {
  const { onPressIn, onPressOut, scaleAnimatedStyle, backgroundAnimatedStyle } =
    useListItemAnimation();

  const handleOnPress = useCallback(
    (event: GestureResponderEvent) => {
      if (onPress) {
        triggerHaptic("impactLight");
        onPress(event);
      }
    },
    [onPress]
  );

  return (
    <Pressable
      accessibilityRole={accessibilityRole || "button"}
      accessible={true}
      onPress={handleOnPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onTouchEnd={onPressOut}
      testID={testID}
      {...props}
    >
      <Animated.View
        style={[IoListItemStyles.listItem, backgroundAnimatedStyle]}
      >
        <Animated.View
          style={[
            IoListItemStyles.listItemInner,
            { columnGap: IoDimensions.gap.listItem.default.leading },
            scaleAnimatedStyle
          ]}
        >
          {children}
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
};
