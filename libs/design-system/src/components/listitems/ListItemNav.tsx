import { ComponentProps, ReactNode } from "react";
import { GestureResponderEvent, Image, Pressable, View } from "react-native";
import Animated from "react-native-reanimated";

import { useIOColors } from "../../context";
import { IoDimensions, IoRoleColor } from "../../core";
import { triggerHaptic } from "../../functions";
import { useListItemAnimation } from "../../hooks";
import { useIOFontDynamicScale } from "../../utils/accessibility";
import { WithTestID } from "../../utils/types";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Icon, IoIcons } from "../icons";
import { HSpacer, VSpacer } from "../layout";
import { LoadingSpinner } from "../loadingSpinner";
import { BodySmall, Caption, H6 } from "../typography";
import { IoListItemStyles } from "./styles";

export type ListItemNav = ListItemNavGraphicProps & ListItemNavPartialProps;

export type ListItemNavGraphicProps =
  | {
      avatarProps: Omit<ComponentProps<typeof Avatar>, "size">;
      icon?: never;
      iconColor?: never;
      paymentLogoUri?: never;
    }
  | {
      avatarProps?: never;
      icon: IoIcons;
      /* A semantic token: it has a value in both modes */
      iconColor?: IoRoleColor<"foreground">;
      paymentLogoUri?: never;
    }
  | {
      avatarProps?: never;
      icon?: never;
      iconColor?: never;
      paymentLogoUri: string;
    }
  | {
      avatarProps?: never;
      icon?: never;
      iconColor?: never;
      paymentLogoUri?: never;
    };

type ListItemNavPartialProps = WithTestID<
  Pick<
    ComponentProps<typeof Pressable>,
    "accessibilityHint" | "accessibilityLabel"
  > & {
    description?: ReactNode | string;
    hideChevron?: boolean;
    label: ReactNode | string;
    loading?: boolean;
    /** The maximum number of lines to display for the label. */
    numberOfLines?: number;
    onPress: (event: GestureResponderEvent) => void;
    topElement?: ListItemTopElementProps;
  }
>;

type ListItemTopElementProps =
  | {
      badgeProps: ComponentProps<typeof Badge>;
      dateValue?: never;
    }
  | {
      badgeProps?: never;
      dateValue: string;
    };

export const ListItemNav = ({
  label,
  description,
  onPress,
  icon,
  iconColor,
  avatarProps: avatar,
  paymentLogoUri,
  accessibilityLabel,
  accessibilityHint,
  testID,
  hideChevron = false,
  topElement,
  loading,
  numberOfLines
}: ListItemNav) => {
  const { onPressIn, onPressOut, scaleAnimatedStyle, backgroundAnimatedStyle } =
    useListItemAnimation();
  const listItemColors = useIOColors().component.listItem;

  const defaultIconColor = iconColor ?? listItemColors.foreground.icon;

  const { dynamicFontScale, hugeFontEnabled } = useIOFontDynamicScale();

  const listItemNavContent = (
    <>
      {topElement && (
        <>
          {topElement.badgeProps && (
            <>
              <View style={{ alignSelf: "flex-start" }}>
                <Badge {...topElement.badgeProps} />
              </View>
              <VSpacer size={IoDimensions.gap.listItem.default.topElement} />
            </>
          )}
          {topElement.dateValue && (
            <>
              <View style={{ alignSelf: "flex-start", flexDirection: "row" }}>
                <Icon
                  allowFontScaling
                  color={listItemColors.foreground.icon}
                  name="calendar"
                  size={IoDimensions.size.icon.caption}
                />
                <HSpacer size={IoDimensions.gap.listItem.default.caption} />
                <Caption color={listItemColors.foreground.caption}>
                  {topElement.dateValue}
                </Caption>
              </View>
              <VSpacer size={IoDimensions.gap.listItem.default.topElement} />
            </>
          )}
        </>
      )}
      {/* Let developer using a custom component (e.g: skeleton) */}
      {typeof label === "string" ? (
        <H6
          color={listItemColors.foreground.label}
          numberOfLines={numberOfLines}
        >
          {label}
        </H6>
      ) : (
        label
      )}
      {/* eslint-disable-next-line @typescript-eslint/strict-boolean-expressions -- ReactNode: "" and false mean nothing to render */}
      {description && (
        <>
          {typeof description === "string" ? (
            <BodySmall
              color={listItemColors.foreground.description}
              weight="Regular"
            >
              {description}
            </BodySmall>
          ) : (
            description
          )}
        </>
      )}
    </>
  );

  const handleOnPress = (event: GestureResponderEvent) => {
    if (!loading) {
      triggerHaptic("impactLight");
      onPress(event);
    }
  };

  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ busy: loading }}
      accessible={true}
      onPress={handleOnPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onTouchEnd={onPressOut}
      testID={testID}
    >
      <Animated.View
        style={[IoListItemStyles.listItem, backgroundAnimatedStyle]}
      >
        <Animated.View
          style={[IoListItemStyles.listItemInner, scaleAnimatedStyle]}
        >
          {/* Possibile graphical assets
          - Icon
          - Image URL (for payment logos)
          - Avatar
          */}
          {icon && !hugeFontEnabled && (
            <>
              <Icon
                allowFontScaling
                color={defaultIconColor}
                name={icon}
                size={IoDimensions.size.icon.listItem}
              />
              <HSpacer
                allowScaleSpacing
                size={IoDimensions.gap.listItem.default.leading}
              />
            </>
          )}
          {paymentLogoUri && (
            <>
              <Image
                accessibilityIgnoresInvertColors
                source={{ uri: paymentLogoUri }}
                style={{
                  width: IoDimensions.size.icon.listItem * dynamicFontScale,
                  height: IoDimensions.size.icon.listItem * dynamicFontScale
                }}
              />
              <HSpacer
                allowScaleSpacing
                size={IoDimensions.gap.listItem.default.leading}
              />
            </>
          )}
          {avatar && (
            <>
              <Avatar size="small" {...avatar} />
              <HSpacer
                allowScaleSpacing
                size={IoDimensions.gap.listItem.default.leading}
              />
            </>
          )}

          <View style={{ flexGrow: 1, flexShrink: 1 }}>
            {listItemNavContent}
          </View>
          {loading && (
            <LoadingSpinner color={listItemColors.foreground.action.primary} />
          )}
          {!loading && !hideChevron && (
            <Icon
              allowFontScaling
              color={listItemColors.foreground.action.primary}
              name="chevronRightListItem"
              size={IoDimensions.size.icon.chevron}
            />
          )}
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
};
