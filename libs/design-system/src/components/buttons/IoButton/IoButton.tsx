import { ComponentProps, Ref, useCallback, useEffect, useRef } from "react";
import {
  AccessibilityRole,
  ColorValue,
  GestureResponderEvent,
  Platform,
  Pressable,
  PressableProps,
  StyleSheet,
  TextProps,
  TextStyle,
  View
} from "react-native";
import Animated, {
  LayoutAnimationConfig,
  useReducedMotion
} from "react-native-reanimated";

import { useIOColors } from "../../../context";
import {
  enterTransitionInnerContent,
  enterTransitionInnerContentSmall,
  exitTransitionInnerContent,
  IoDimensions,
  IoOpacity,
  IoTypography
} from "../../../core";
import { triggerHaptic } from "../../../functions";
import { useScaleAnimation } from "../../../hooks";
import { WithTestID } from "../../../utils/types";
import {
  AnimatedIcon,
  AnimatedIconWithColorTransition,
  IoIcons,
  IoIconSizeScale
} from "../../icons";
import { LoadingSpinner } from "../../loadingSpinner";
import { AnimatedIOText } from "../../typography";
import { useButtonAnimatedStyles } from "./useButtonAnimatedStyles";

export type IoButtonBlockSpecificProps = Omit<
  ComponentProps<typeof IoButton>,
  "numberOfLines" | "textAlign"
>;
export type IoButtonColor = "contrast" | "danger" | "primary";

export type IoButtonLinkSpecificProps = Omit<
  ComponentProps<typeof IoButton>,
  "fullWidth" | "loading"
>;

export type IoButtonProps = WithTestID<
  IoButtonSpecificProps &
    Pick<
      ComponentProps<typeof Pressable>,
      "accessibilityHint" | "accessibilityLabel" | "disabled"
    > & {
      /** @default button */
      accessibilityRole?: Extract<AccessibilityRole, "button" | "link">;
      /** @default primary */
      color?: IoButtonColor;
      /** @default false */
      fullWidth?: boolean;
      icon?: IoIcons;
      /** @default start */
      iconPosition?: "end" | "start";
      label: string;
      /** @default false */
      loading?: boolean;
      /** @default 1 */
      numberOfLines?: number;
      onPress: (event: GestureResponderEvent) => void;
      ref?: Ref<View>;
      /** @default auto */
      textAlign?: TextStyle["textAlign"];
    }
>;

export type IoButtonVariant = "link" | "outline" | "solid";

type IoButtonSpecificProps =
  | {
      fullWidth?: boolean;
      loading?: boolean;
      numberOfLines?: never;
      textAlign?: never;
      variant?: "outline" | "solid";
    }
  | {
      fullWidth?: never;
      loading?: never;
      numberOfLines?: TextProps["numberOfLines"];
      textAlign?: TextStyle["textAlign"];
      variant?: "link";
    };

// ---------------------------------------
// VISUAL ATTRIBUTES
// ---------------------------------------
const btnPadding = IoDimensions.padding.button;

const btnIconSizeMap: Record<IoButtonVariant, IoIconSizeScale> = {
  solid: IoDimensions.size.icon.button.default,
  outline: IoDimensions.size.icon.button.default,
  link: IoDimensions.size.icon.button.link
};

const btnBorderWidthMap: Record<IoButtonVariant, number> = {
  solid: 0,
  outline: IoDimensions.stroke.button.outline,
  link: 0
};

/* A radius on the link would crop its icon */
const btnBorderRadiusMap: Record<IoButtonVariant, number> = {
  solid: IoDimensions.radius.button,
  outline: IoDimensions.radius.button,
  link: 0
};

const btnPaddingHorizontalMap: Record<
  IoButtonVariant,
  Record<keyof typeof btnPadding, number>
> = {
  solid: btnPadding,
  outline: btnPadding,
  link: { default: 0, fullWidth: 0 }
};

/* The link has no fixed height: its label sets it */
const btnHeightMap: Record<IoButtonVariant, number | undefined> = {
  solid: IoDimensions.height.button,
  outline: IoDimensions.height.button,
  link: undefined
};

/* Extends the link label to the minimum touch area */
const btnLinkHitSlopVertical =
  (IoDimensions.size.touchTarget - IoTypography.buttonText.lineHeight) / 2;
const btnHitSlopMap: Record<IoButtonVariant, PressableProps["hitSlop"]> = {
  solid: undefined,
  outline: undefined,
  link: {
    top: btnLinkHitSlopVertical,
    right: btnPadding.default,
    bottom: btnLinkHitSlopVertical,
    left: btnPadding.default
  }
};

export const IoButton = ({
  variant = "solid",
  color = "primary",
  label,
  fullWidth = false,
  disabled = false,
  loading = false,
  numberOfLines = 1,
  textAlign = "auto",
  icon,
  iconPosition = "start",
  onPress,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole = "button",
  ref,
  testID
}: IoButtonProps) => {
  const colors = useIOColors();
  const buttonColors = colors.component.button[variant][color];
  const { isPressed, progress, onPressIn, onPressOut, scaleAnimatedStyle } =
    useScaleAnimation();
  // On Android, show the pressed colors without waiting for the scale spring.
  const colorProgress = Platform.OS === "android" ? isPressed : progress;
  const { buttonAnimatedStyle, labelAnimatedStyle, iconColorAnimatedStyle } =
    useButtonAnimatedStyles(variant, buttonColors, colorProgress);
  const reducedMotion = useReducedMotion();

  const isLinkButton = variant === "link";

  // ---------------------------------------
  // VISUAL ATTRIBUTES
  // ---------------------------------------
  const btnWidth = fullWidth ? "fullWidth" : "default";
  const btnIconSize = btnIconSizeMap[variant];
  const btnBorderWidth = btnBorderWidthMap[variant];
  const btnPaddingHorizontal = btnPaddingHorizontalMap[variant][btnWidth];
  const btnBorderRadius = btnBorderRadiusMap[variant];

  const colorState = disabled ? "disabled" : "default";
  const backgroundColor: ColorValue = buttonColors.background[colorState];
  // Label & Icons colors
  const foregroundColor: ColorValue = buttonColors.foreground[colorState];

  // ---------------------------------------
  // BUTTON INNER LOGIC
  // ---------------------------------------

  /* Prevent the component from triggering the `isEntering' transition
         on the on the first render. Solution from this discussion:
         https://github.com/software-mansion/react-native-reanimated/discussions/2513
      */
  const isMounted = useRef<boolean>(false);

  useEffect(() => {
    isMounted.current = true;
  }, []);

  const handleOnPress = useCallback(
    (event: GestureResponderEvent) => {
      /* Don't call `onPress` if the button is
          in loading state */
      if (loading) {
        return;
      }
      triggerHaptic("impactLight");
      onPress(event);
    },
    [loading, onPress]
  );

  // ---------------------------------------
  // BUTTON INNER CONTENT
  // ---------------------------------------
  const renderButtonContent = () => (
    <>
      {loading && (
        <LayoutAnimationConfig skipExiting>
          <Animated.View
            entering={
              isMounted.current ? enterTransitionInnerContentSmall : undefined
            }
            exiting={exitTransitionInnerContent}
            style={styles.buttonInner}
          >
            <LoadingSpinner color={foregroundColor} />
          </Animated.View>
        </LayoutAnimationConfig>
      )}

      {!loading && (
        <Animated.View
          entering={isMounted.current ? enterTransitionInnerContent : undefined}
          style={[
            styles.buttonInner,
            { columnGap: IoDimensions.gap.button.icon },
            iconPosition === "end" && { flexDirection: "row-reverse" }
          ]}
        >
          {icon &&
            (!disabled ? (
              <AnimatedIconWithColorTransition
                allowFontScaling
                animatedProps={iconColorAnimatedStyle}
                name={icon}
                size={btnIconSize}
              />
            ) : (
              <AnimatedIcon
                allowFontScaling
                color={buttonColors.foreground.disabled}
                name={icon}
                size={btnIconSize}
              />
            ))}
          <AnimatedIOText
            accessibilityElementsHidden
            accessible={false}
            ellipsizeMode="tail"
            importantForAccessibility="no-hide-descendants"
            lineHeight={
              isLinkButton ? IoTypography.buttonText.lineHeight : undefined
            }
            numberOfLines={numberOfLines}
            size={IoTypography.buttonText.size}
            style={[
              { textAlign },
              disabled
                ? { color: buttonColors.foreground.disabled }
                : { color: buttonColors.foreground.default },
              !disabled && labelAnimatedStyle
            ]}
            weight={"Semibold"}
          >
            {label}
          </AnimatedIOText>
        </Animated.View>
      )}
    </>
  );

  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      // Using || operator because empty string is not an accepted value
      accessibilityLabel={accessibilityLabel || label}
      accessibilityRole={accessibilityRole}
      accessibilityState={{
        busy: loading,
        disabled: disabled || false
      }}
      accessible={true}
      disabled={disabled}
      hitSlop={btnHitSlopMap[variant]}
      onPress={handleOnPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      ref={ref}
      style={
        isLinkButton
          ? styles.pressableLink
          : fullWidth
            ? styles.pressableFullWidth
            : styles.pressableDefault
      }
      testID={testID}
    >
      <Animated.View
        style={[
          styles.button,
          /* Prevent Reanimated from overriding background colors
                if button is disabled */
          !disabled && !reducedMotion && scaleAnimatedStyle,
          !disabled && buttonAnimatedStyle,
          {
            paddingHorizontal: btnPaddingHorizontal
          },
          {
            height: btnHeightMap[variant],
            backgroundColor,
            borderWidth: btnBorderWidth,
            borderRadius: btnBorderRadius,
            borderColor: foregroundColor
          },
          disabled
            ? {
                opacity: IoOpacity.disabled
              }
            : {}
        ]}
      >
        {renderButtonContent()}
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressableDefault: { flexShrink: 1, alignSelf: "auto" },
  pressableFullWidth: { flexShrink: 0, alignSelf: "stretch" },
  pressableLink: { alignSelf: "flex-start" },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    textAlignVertical: "center", // Prop supported on Android only
    borderCurve: "continuous",
    overflow: "hidden"
  },
  buttonInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
  }
});
