import { ComponentProps, ReactNode, useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";

import { useIOColors } from "../../context";
import { IoDimensions, IoOpacity, IoTypography } from "../../core";
import { triggerHaptic } from "../../functions";
import { useListItemAnimation } from "../../hooks";
import { useIOFontDynamicScale } from "../../utils/accessibility";
import { WithTestID } from "../../utils/types";
import { Icon, IoIcons } from "../icons";
import { HSpacer, VSpacer, VStack } from "../layout";
import { IoLogoPaymentType, LogoPayment } from "../logos";
import { Radio } from "../radio/Radio";
import { IoSkeleton } from "../skeleton";
import { BodySmall, H6 } from "../typography";
import { IoSelectionListItemStyles } from "./styles";

type ListItemRadioGraphicProps =
  | { icon: IoIcons; paymentLogo?: never; uri?: never }
  | { icon?: never; paymentLogo: IoLogoPaymentType; uri?: never }
  | { icon?: never; paymentLogo?: never; uri: string };

type ListItemRadioLoadingProps =
  | {
      loadingAccessibilityLabel?: never;
      skeletonDescription?: never;
      skeletonIcon?: never;
      state?: false;
    }
  | {
      loadingAccessibilityLabel?: string;
      skeletonDescription?: boolean;
      skeletonIcon?: boolean;
      state: true;
    };

type ListItemRadioProps = Pick<
  ComponentProps<typeof Pressable>,
  "accessibilityHint" | "accessibilityLabel" | "disabled" | "onPress"
> &
  Props;

type Props = WithTestID<{
  description?: ReactNode | string;
  label: string;
  loadingProps?: ListItemRadioLoadingProps;
  onValueChange?: (newValue: boolean) => void;
  selected: boolean;
  startImage?: ListItemRadioGraphicProps;
}>;

const styles = StyleSheet.create({
  imageSize: {
    width: IoDimensions.size.icon.selection,
    height: IoDimensions.size.icon.selection,
    resizeMode: "contain"
  }
});

/**
 * `ListItemRadio` component with the automatic state management that uses a
 * {@link AnimatedCheckBox} The toggleValue change when a `onPress` event is
 * received and dispatch the `onValueChange`.
 *
 * @class
 * @param props
 */
export const ListItemRadio = ({
  label,
  description,
  startImage,
  selected,
  disabled,
  onValueChange,
  accessibilityLabel,
  accessibilityHint,
  loadingProps,
  testID
}: ListItemRadioProps) => {
  const [toggleValue, setToggleValue] = useState(selected ?? false);
  const { dynamicFontScale, spacingScaleMultiplier, hugeFontEnabled } =
    useIOFontDynamicScale();
  const { onPressIn, onPressOut, scaleAnimatedStyle, backgroundAnimatedStyle } =
    useListItemAnimation();
  const listItemColors = useIOColors().component.listItem;

  const toggleRadioItem = () => {
    triggerHaptic("impactLight");
    setToggleValue(!toggleValue);
    if (onValueChange !== undefined) {
      onValueChange(!toggleValue);
    }
  };

  const disabledStyle = { opacity: disabled ? IoOpacity.disabled : 1 };

  const SkeletonDescriptionLines = () => (
    <VStack space={IoDimensions.gap.skeleton.items}>
      <IoSkeleton
        height={IoTypography.bodySmall.size}
        radius={IoDimensions.radius.skeleton.text}
        shape="rectangle"
        width="100%"
      />
      <IoSkeleton
        height={IoTypography.bodySmall.size}
        radius={IoDimensions.radius.skeleton.text}
        shape="rectangle"
        width="100%"
      />
    </VStack>
  );

  const SkeletonIcon = () => (
    <View
      style={{
        marginRight: IoDimensions.gap.selection.leading
      }}
    >
      <IoSkeleton
        radius={IoDimensions.radius.skeleton.graphic}
        shape="square"
        size={IoDimensions.size.icon.selection}
      />
    </View>
  );

  const ListItemRadioSkeleton = ({
    loadingAccessibilityLabel
  }: Pick<ListItemRadioLoadingProps, "loadingAccessibilityLabel">) => (
    <View
      accessibilityLabel={loadingAccessibilityLabel}
      accessibilityState={{ busy: true }}
      accessible={true}
      style={[
        IoSelectionListItemStyles.listItem,
        { rowGap: IoDimensions.gap.skeleton.items }
      ]}
    >
      <View style={IoSelectionListItemStyles.listItemInner}>
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              flexGrow: 1,
              flexShrink: 1
            }}
          >
            {loadingProps?.skeletonIcon && <SkeletonIcon />}
            <IoSkeleton
              height={IoTypography.h6.size}
              radius={IoDimensions.radius.skeleton.text}
              shape="rectangle"
              width="60%"
            />
          </View>
          <HSpacer size={IoDimensions.gap.selection.control} />
          <View pointerEvents="none" style={disabledStyle}>
            <Radio
              checked={toggleValue}
              size={IoDimensions.size.selection.control * dynamicFontScale}
            />
          </View>
        </View>
      </View>
      {loadingProps?.skeletonDescription && <SkeletonDescriptionLines />}
    </View>
  );

  return loadingProps?.state ? (
    <ListItemRadioSkeleton
      loadingAccessibilityLabel={loadingProps?.loadingAccessibilityLabel}
    />
  ) : (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="radio"
      accessibilityState={{
        checked: selected ?? toggleValue,
        disabled: !!disabled
      }}
      disabled={disabled}
      onPress={toggleRadioItem}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onTouchEnd={onPressOut}
      testID={testID}
    >
      <Animated.View
        // This is required to avoid opacity
        // inheritance on Android
        needsOffscreenAlphaCompositing={true}
        style={[
          IoSelectionListItemStyles.listItem,
          backgroundAnimatedStyle,
          disabledStyle
        ]}
      >
        <Animated.View style={scaleAnimatedStyle}>
          <View style={IoSelectionListItemStyles.listItemInner}>
            <View
              style={{
                flexDirection: "row",
                flexShrink: 1,
                columnGap:
                  IoDimensions.gap.selection.leading *
                  dynamicFontScale *
                  spacingScaleMultiplier
              }}
            >
              {startImage?.icon && !hugeFontEnabled && (
                <Icon
                  allowFontScaling
                  color={listItemColors.foreground.icon}
                  name={startImage.icon}
                  size={IoDimensions.size.icon.selection}
                />
              )}
              {startImage?.uri && (
                <View style={{ alignSelf: "center" }}>
                  <Image
                    accessibilityIgnoresInvertColors
                    source={startImage}
                    style={styles.imageSize}
                  />
                </View>
              )}
              {startImage?.paymentLogo && (
                <View style={{ alignSelf: "center" }}>
                  <LogoPayment
                    name={startImage.paymentLogo}
                    size={IoDimensions.size.icon.selection}
                  />
                </View>
              )}
              <H6
                color={listItemColors.foreground.label}
                style={{ flexShrink: 1 }}
              >
                {label}
              </H6>
            </View>
            <HSpacer size={IoDimensions.gap.selection.control} />
            <View
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              pointerEvents="none"
            >
              <Radio
                checked={selected ?? toggleValue}
                size={IoDimensions.size.selection.control * dynamicFontScale}
              />
            </View>
          </View>
          {/* eslint-disable-next-line @typescript-eslint/strict-boolean-expressions -- ReactNode: "" and false mean nothing to render */}
          {description && (
            <View>
              <VSpacer size={IoDimensions.gap.selection.description} />
              <BodySmall
                color={listItemColors.foreground.description}
                weight="Regular"
              >
                {description}
              </BodySmall>
            </View>
          )}
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
};
