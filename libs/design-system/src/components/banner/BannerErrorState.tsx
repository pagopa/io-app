import { RefObject } from "react";
import {
  AccessibilityRole,
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  View
} from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

import { useIOColors } from "../../context";
import { IoDimensions } from "../../core";
import { useScaleAnimation } from "../../hooks";
import { WithTestID } from "../../utils/types";
import { IoButton } from "../buttons";
import { Icon, IoIcons } from "../icons";
import { VStack } from "../layout";
import { Body } from "../typography";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignContent: "center",
    borderRadius: IoDimensions.radius.banner,
    borderCurve: "continuous",
    padding: IoDimensions.padding.banner
  }
});

/* Component Types */

export type BannerErrorStateProps = BannerErrorStateActionProps &
  BaseBannerErrorStateProps;

type BannerErrorStateActionProps =
  | {
      accessibilityRole?: AccessibilityRole;
      actionText?: never;
      onPress?: never;
    }
  | {
      accessibilityRole?: never;
      actionText?: string;
      onPress: (event: GestureResponderEvent) => void;
    };

type BaseBannerErrorStateProps = WithTestID<{
  accessibilityHint?: string;
  // A11y related props
  accessibilityLabel?: string;
  icon?: IoIcons;
  label: string;
  viewRef?: RefObject<View>;
}>;

export const BannerErrorState = ({
  viewRef,
  icon = "warningFilled",
  label,
  actionText,
  onPress,
  accessibilityHint,
  accessibilityLabel,
  testID
}: BannerErrorStateProps) => {
  const { onPressIn, onPressOut, scaleAnimatedStyle } =
    useScaleAnimation("medium");

  /* The `neutral` `Banner` */
  const bannerColors = useIOColors().component.banner;
  const foregroundColor = bannerColors.foreground.content;
  const backgroundStyle = { backgroundColor: bannerColors.background.neutral };

  const renderMainBlock = () => (
    <View
      accessibilityHint={accessibilityHint}
      // A11y related props
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={actionText !== undefined ? "button" : undefined}
      accessible={true}
      style={{
        flex: 1,
        alignItems: "center",
        gap: IoDimensions.gap.banner.action
      }}
    >
      <VStack
        space={IoDimensions.gap.banner.leading}
        style={{ alignItems: "center" }}
      >
        {icon && (
          <Icon
            color={foregroundColor}
            name={icon}
            size={IoDimensions.size.icon.banner}
          />
        )}
        {label && (
          <Body color={foregroundColor} style={{ textAlign: "center" }}>
            {label}
          </Body>
        )}
      </VStack>
      {actionText && (
        /* Disable pointer events to avoid
            pressed state on the button */
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          pointerEvents="none"
        >
          <IoButton
            color="primary"
            label={actionText}
            onPress={onPress}
            variant="link"
          />
        </View>
      )}
    </View>
  );

  const PressableContent = () => (
    <Pressable
      accessible={false}
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      ref={viewRef}
      testID={testID}
    >
      <Animated.View
        style={[styles.container, backgroundStyle, scaleAnimatedStyle]}
      >
        {renderMainBlock()}
      </Animated.View>
    </Pressable>
  );

  const StaticComponent = () => (
    <View
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={"text"}
      // A11y related props
      accessible={false}
      ref={viewRef}
      style={[styles.container, backgroundStyle]}
      testID={testID}
    >
      {renderMainBlock()}
    </View>
  );

  return (
    <Animated.View
      entering={FadeIn.duration(150)}
      exiting={FadeOut.duration(150)}
    >
      {actionText ? <PressableContent /> : <StaticComponent />}
    </Animated.View>
  );
};
