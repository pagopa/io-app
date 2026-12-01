import {
  Avatar,
  BodySmall,
  H6,
  HStack,
  IODimensions,
  IOListItemStyles,
  MessageCheckbox,
  Tag,
  triggerHaptic,
  useListItemAnimation,
  WithTestID
} from "@io-app/design-system";
import I18n from "i18next";
import { ComponentProps, useCallback } from "react";
import {
  ColorValue,
  GestureResponderEvent,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  View
} from "react-native";
import Animated from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";

import { useFeatureColors } from "../../../../../hooks/useFeatureColors";
import { isAndroid } from "../../../../../utils/platform";
import { messagesColors } from "../../../colors";
import { AvatarDouble } from "./AvatarDouble";

export const ListItemMessageStandardHeight = 95;
export const ListItemMessageEnhancedHeight = 133;

const styles = StyleSheet.create({
  listItem: {
    paddingVertical: IODimensions.padding.listItem.messages.vertical,
    paddingHorizontal: IODimensions.padding.listItem.messages.horizontal
  },
  container: {
    flexDirection: "row"
  },
  organizationContainer: {
    flexDirection: "row"
  },
  messageReadContainer: {
    justifyContent: "center",
    marginLeft: IODimensions.gap.listItem.messages.trailing
  },
  serviceNameAndMessageTitleContainer: {
    flexDirection: "row"
  },
  serviceLogoAndSelectionContainer: {
    justifyContent: "center"
  },
  serviceLogoContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: IODimensions.size.avatar.small,
    width: IODimensions.size.avatar.small
  },
  textContainer: {
    flex: 1,
    marginLeft: IODimensions.gap.listItem.messages.leading
  }
});

export type ListItemMessageProps = Pick<
  ComponentProps<typeof Pressable>,
  "accessibilityLabel" | "accessibilityRole" | "onPress"
> &
  WithTestID<{
    avatarDouble?: boolean;
    formattedDate: string;
    isRead: boolean;
    messageId?: string;
    messageTitle: string;
    onLongPress?: () => void;
    organizationName: string;
    selected?: boolean;
    serviceLogos?: ImageSourcePropType;
    serviceName: string;
    tag?: ListItemMessageTag;
  }>;

type ListItemMessageTag = {
  text: string;
  variant: Extract<Tag["variant"], "legalMessage" | "success">;
};

type UnreadBadgeProps = {
  color: ColorValue;
  width?: number;
};

const UnreadBadge = ({ color, width = 14 }: UnreadBadgeProps) => (
  <Svg height={width} width={width}>
    <Circle cx={"50%"} cy={"50%"} fill={color} r={width / 2} />
  </Svg>
);

export const ListItemMessage = ({
  accessibilityLabel,
  accessibilityRole,
  tag,
  avatarDouble,
  formattedDate,
  isRead,
  messageId,
  messageTitle,
  onLongPress,
  onPress,
  organizationName,
  serviceName,
  selected,
  serviceLogos,
  testID
}: ListItemMessageProps) => {
  const colors = useFeatureColors(messagesColors);

  const { onPressIn, onPressOut, scaleAnimatedStyle, backgroundAnimatedStyle } =
    useListItemAnimation();

  const longPressActionLabel = I18n.t(
    selected
      ? "messages.accessibility.message.deselectAction"
      : "messages.accessibility.message.selectAction"
  );
  // iOS Fabric displays the name; Android needs "longpress" for native long-click.
  const longPressActionName = isAndroid ? "longpress" : longPressActionLabel;

  const handleOnPress = useCallback(
    (event: GestureResponderEvent) => {
      if (onPress) {
        triggerHaptic("impactLight");
        onPress(event);
      }
    },
    [onPress]
  );

  // Component colors
  const unreadBadgeColor = colors.listItem.unreadBadge;
  const selectedBgColor = colors.listItem.selectedBackground;

  return (
    <Pressable
      accessibilityActions={
        onLongPress
          ? [{ name: longPressActionName, label: longPressActionLabel }]
          : undefined
      }
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityRole || "button"}
      accessible={true}
      onAccessibilityAction={
        onLongPress
          ? event => {
              if (event.nativeEvent.actionName === longPressActionName) {
                onLongPress();
              }
            }
          : undefined
      }
      onLongPress={onLongPress}
      onPress={handleOnPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onTouchEnd={onPressOut}
      style={{
        backgroundColor: selected ? selectedBgColor : undefined,
        minHeight: tag
          ? ListItemMessageEnhancedHeight
          : ListItemMessageStandardHeight
      }}
      testID={testID}
    >
      <Animated.View
        style={[
          styles.listItem,
          !selected ? backgroundAnimatedStyle : undefined,
          { flexGrow: 1, justifyContent: "center" }
        ]}
      >
        <Animated.View
          style={[IOListItemStyles.listItemInner, scaleAnimatedStyle]}
        >
          <View style={styles.container}>
            <View style={styles.serviceLogoAndSelectionContainer}>
              <View
                accessibilityElementsHidden={true}
                importantForAccessibility="no-hide-descendants"
                style={styles.serviceLogoContainer}
              >
                {avatarDouble ? (
                  <AvatarDouble backgroundLogoUri={serviceLogos} />
                ) : (
                  <Avatar logoUri={serviceLogos} size="small" />
                )}
                <View
                  style={[
                    StyleSheet.absoluteFill,
                    {
                      pointerEvents: "none"
                    }
                  ]}
                >
                  {/* Keyed by message so a recycled list cell does not animate
                  the selection state of the previously rendered message */}
                  <MessageCheckbox
                    accessible={false}
                    checked={selected}
                    key={messageId}
                  />
                </View>
              </View>
            </View>
            <View style={styles.textContainer}>
              <View style={styles.organizationContainer}>
                {/* We use 'flexGrow: 1, flexShrink: 1' instead of 'flex: 1'
                in order to keep a consistent styling approach between
                react and react-native (on react-native, 'flex: 1' does
                something similar to 'flex-grow') */}
                <H6
                  color={colors.listItem.title}
                  numberOfLines={1}
                  style={{ flexGrow: 1, flexShrink: 1 }}
                >
                  {organizationName}
                </H6>
                <BodySmall
                  color={colors.listItem.preview}
                  style={{
                    marginLeft: IODimensions.gap.listItem.messages.trailing
                  }}
                  weight="Regular"
                >
                  {formattedDate}
                </BodySmall>
              </View>
              <View style={styles.serviceNameAndMessageTitleContainer}>
                <BodySmall numberOfLines={2} style={{ flex: 1 }}>
                  <BodySmall weight="Semibold">{`${serviceName} · `}</BodySmall>
                  <BodySmall weight="Regular">{messageTitle}</BodySmall>
                </BodySmall>
                {!isRead && (
                  <View style={styles.messageReadContainer}>
                    <UnreadBadge color={unreadBadgeColor} />
                  </View>
                )}
              </View>
              {tag && (
                /* We add a `View` because we need to re-arrange block elements using
               `VStack` and/or `HStack` */
                <View
                  style={{ marginTop: IODimensions.gap.listItem.messages.tag }}
                >
                  <HStack space={IODimensions.gap.listItem.messages.tag}>
                    <Tag text={tag.text} variant={tag.variant} />
                    {tag.variant === "legalMessage" && (
                      <Tag
                        iconAccessibilityLabel={I18n.t(
                          "features.pn.details.attachmentsSection.title"
                        )}
                        variant="attachment"
                      />
                    )}
                  </HStack>
                </View>
              )}
            </View>
          </View>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
};
