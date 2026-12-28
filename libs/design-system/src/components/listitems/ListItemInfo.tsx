import { ComponentProps, ReactNode, useState } from "react";
import {
  AccessibilityRole,
  ImageSourcePropType,
  Pressable,
  View
} from "react-native";
import Animated from "react-native-reanimated";

import { useIOColors, useSwitchAccessEnabled } from "../../context";
import { IoDimensions } from "../../core";
import { useListItemAnimation } from "../../hooks";
import {
  useIOFontDynamicScale,
  useScreenReaderEnabled
} from "../../utils/accessibility";
import { WithTestID } from "../../utils/types";
import { AvatarSearch } from "../avatar";
import { Badge } from "../badge";
import { IconButton, IoButton, IoButtonLinkSpecificProps } from "../buttons";
import { LogoPaymentWithFallback } from "../common/LogoPaymentWithFallback";
import { Icon, IoIcons, IoIconSizeScale } from "../icons";
import { VSpacer } from "../layout";
import { IoLogoPaymentType } from "../logos";
import { BodySmall, H6 } from "../typography";
import { IoListItemStyles } from "./styles";

export type ListItemInfo = GraphicProps &
  InteractiveProps &
  WithTestID<{
    accessibilityLabel?: string;
    accessibilityRole?: AccessibilityRole;
    endElement?: EndElementProps;
    /**
     * Decorative image displayed between the content and the optional end
     * element.
     */
    imageSource?: ImageSourcePropType;
    label?: string;
    numberOfLines?: number;
    reversed?: boolean;
    topElement?: BadgeProps;
    value: ReactNode | string;
  }>;

type BadgeProps = {
  componentProps: ComponentProps<typeof Badge>;
  type: "badge";
};

type ButtonLinkActionProps = {
  componentProps: Omit<IoButtonLinkSpecificProps, "variant">;
  type: "buttonLink";
};

type EndElementProps =
  | BadgeProps
  | ButtonLinkActionProps
  | IconButtonActionProps;

type GraphicProps =
  | { icon?: IoIcons; paymentLogoIcon?: never }
  | { icon?: never; paymentLogoIcon?: IoLogoPaymentType };

type IconButtonActionProps = {
  componentProps: ComponentProps<typeof IconButton>;
  type: "iconButton";
};

type InteractiveProps = Pick<
  ComponentProps<typeof Pressable>,
  "accessibilityActions" | "onAccessibilityAction" | "onLongPress"
>;

const PAYMENT_LOGO_SIZE: IoIconSizeScale = 24;

const getContainerAccessibilityProps = (
  hasInteractiveElements: boolean,
  hideFromSwitchAccess: boolean,
  accessibilityLabel: string,
  accessibilityRole?: AccessibilityRole
): Partial<ComponentProps<typeof View>> => {
  if (hasInteractiveElements) {
    return { accessible: false };
  }
  if (hideFromSwitchAccess) {
    return {
      accessibilityElementsHidden: true,
      accessible: false,
      importantForAccessibility: "no-hide-descendants"
    };
  }
  return { accessibilityLabel, accessibilityRole, accessible: true };
};

const EndElementComponent = ({ type, componentProps }: EndElementProps) => {
  switch (type) {
    case "badge":
      return <Badge {...componentProps} />;
    case "buttonLink":
      return (
        <IoButton
          variant="link"
          {...componentProps}
          accessibilityLabel={
            componentProps.accessibilityLabel ?? componentProps.label
          }
        />
      );
    case "iconButton":
      return (
        <IconButton
          {...componentProps}
          accessibilityLabel={componentProps.accessibilityLabel}
        />
      );
    default:
      return null;
  }
};

const ListItemInfoContent = ({
  icon,
  paymentLogoIcon,
  label,
  value,
  numberOfLines,
  reversed,
  topElement,
  endElement,
  imageSource,
  hasInteractiveElements,
  hideFromSwitchAccess,
  listItemAccessibilityLabel
}: Pick<
  ListItemInfo,
  | "endElement"
  | "icon"
  | "imageSource"
  | "label"
  | "numberOfLines"
  | "paymentLogoIcon"
  | "reversed"
  | "topElement"
  | "value"
> & {
  hasInteractiveElements: boolean;
  hideFromSwitchAccess: boolean;
  listItemAccessibilityLabel?: string;
}) => {
  const listItemColors = useIOColors().component.listItem;
  const { hugeFontEnabled } = useIOFontDynamicScale();
  const [failedImageSource, setFailedImageSource] =
    useState<ImageSourcePropType>();
  const isContentAccessible = hasInteractiveElements && !hideFromSwitchAccess;

  return (
    <>
      {icon && !hugeFontEnabled && (
        <Icon
          allowFontScaling
          color={listItemColors.foreground.icon}
          name={icon}
          size={IoDimensions.size.icon.listItem}
        />
      )}

      {paymentLogoIcon && (
        <LogoPaymentWithFallback
          brand={paymentLogoIcon}
          size={PAYMENT_LOGO_SIZE}
        />
      )}

      <View style={{ flex: 1 }}>
        <View
          accessibilityElementsHidden={!isContentAccessible}
          accessibilityLabel={
            isContentAccessible ? listItemAccessibilityLabel : undefined
          }
          accessible={isContentAccessible}
          importantForAccessibility={
            isContentAccessible ? "yes" : "no-hide-descendants"
          }
          screenReaderFocusable={hasInteractiveElements ? true : undefined}
          style={{ flexDirection: reversed ? "column-reverse" : "column" }}
        >
          {topElement?.type === "badge" && (
            <View style={{ alignSelf: "flex-start" }}>
              <Badge {...topElement.componentProps} />
              <VSpacer size={IoDimensions.gap.listItem.default.topElement} />
            </View>
          )}

          {label && (
            <BodySmall
              color={listItemColors.foreground.description}
              weight="Regular"
            >
              {label}
            </BodySmall>
          )}

          {typeof value === "string" ? (
            <H6
              color={listItemColors.foreground.label}
              numberOfLines={numberOfLines}
            >
              {value}
            </H6>
          ) : (
            value
          )}
        </View>
      </View>

      {imageSource && imageSource !== failedImageSource && !hugeFontEnabled && (
        <View
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          <AvatarSearch
            onError={() => setFailedImageSource(imageSource)}
            source={imageSource}
          />
        </View>
      )}

      {endElement && (
        <View
          accessible={false}
          importantForAccessibility={
            hasInteractiveElements ? "auto" : "no-hide-descendants"
          }
        >
          <EndElementComponent {...endElement} />
        </View>
      )}
    </>
  );
};

/**
 * ListItemInfo component displays information in a list item format with
 * optional icons, labels, values, decorative images, and end elements (buttons,
 * badges).
 *
 * @remarks
 *   **Accessibility for Interactive Elements:** When using interactive end
 *   elements (`buttonLink` or `iconButton`), you must provide an appropriate
 *   `accessibilityLabel` directly to the interactive component props. This
 *   ensures that screen reader users can understand the relationship between
 *   the list item content and the action that the interactive element triggers.
 *   Example:
 *
 *   ```tsx
 *   <ListItemInfo
 *     label="Email"
 *     value="user@example.com"
 *     endElement={{
 *       type: "buttonLink",
 *       componentProps: {
 *         label: "Edit",
 *         accessibilityLabel: "Edit email address"
 *       }
 *     }}
 *   />;
 *   ```
 *
 *   The design system cannot enforce this pattern automatically, so it's the
 *   responsibility of the implementing software engineer to ensure proper
 *   accessibility labels are set.
 */
export const ListItemInfo = ({
  value,
  label,
  numberOfLines = 2,
  reversed = false,
  icon,
  paymentLogoIcon,
  endElement,
  imageSource,
  topElement,
  accessibilityLabel,
  accessibilityRole,
  accessibilityActions,
  onAccessibilityAction,
  onLongPress,
  testID
}: ListItemInfo) => {
  const { dynamicFontScale, spacingScaleMultiplier } = useIOFontDynamicScale();
  const switchAccessEnabled = useSwitchAccessEnabled();
  const screenReaderEnabled = useScreenReaderEnabled();
  const hideFromSwitchAccess = switchAccessEnabled && !screenReaderEnabled;

  const { onPressIn, onPressOut, scaleAnimatedStyle, backgroundAnimatedStyle } =
    useListItemAnimation();

  /**
   * A11Y Support: Two different combinations based on interactive elements
   *
   * 1. NO interactive elements (or just badge):
   *
   *    - The outer container is accessible and receives the complete accessibility
   *      label
   *    - This allows the entire list item to be treated as a single accessibility
   *      element
   * 2. WITH interactive elements (buttonLink or iconButton):
   *
   *    - The outer container is NOT accessible
   *    - The inner content becomes accessible with its label
   *    - The interactive element is separately accessible with its own label
   *    - This allows screen readers to navigate between the content and the action
   *      separately
   */
  const hasInteractiveElements =
    endElement?.type === "buttonLink" || endElement?.type === "iconButton";

  const componentValueToAccessibility = typeof value === "string" ? value : "";

  const topBadgeText =
    topElement?.type === "badge" ? (topElement.componentProps.text ?? "") : "";

  const endBadgeText =
    endElement?.type === "badge" ? (endElement.componentProps.text ?? "") : "";

  /** Build text in VISUAL ORDER */
  const mainTextParts = reversed
    ? [componentValueToAccessibility, label]
    : [label, componentValueToAccessibility];

  const textParts = [topBadgeText, ...mainTextParts, endBadgeText];

  const listItemAccessibilityLabel =
    accessibilityLabel ?? textParts.filter(Boolean).join("; ");

  const contentProps = {
    icon,
    paymentLogoIcon,
    label,
    value,
    numberOfLines,
    reversed,
    topElement,
    endElement,
    imageSource,
    hasInteractiveElements,
    listItemAccessibilityLabel,
    hideFromSwitchAccess
  } as const;

  if (onLongPress) {
    return (
      <Pressable
        accessibilityActions={accessibilityActions}
        accessibilityElementsHidden={hideFromSwitchAccess}
        accessibilityLabel={listItemAccessibilityLabel}
        accessibilityRole={accessibilityRole}
        accessible={!hideFromSwitchAccess}
        importantForAccessibility={
          hideFromSwitchAccess ? "no-hide-descendants" : "auto"
        }
        onAccessibilityAction={onAccessibilityAction}
        onLongPress={onLongPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onTouchEnd={onPressOut}
        testID={testID}
      >
        <Animated.View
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
            <ListItemInfoContent {...contentProps} />
          </Animated.View>
        </Animated.View>
      </Pressable>
    );
  }

  return (
    <View
      {...getContainerAccessibilityProps(
        hasInteractiveElements,
        hideFromSwitchAccess,
        listItemAccessibilityLabel,
        accessibilityRole
      )}
      style={IoListItemStyles.listItem}
      testID={testID}
    >
      <View
        style={[
          IoListItemStyles.listItemInner,
          {
            columnGap:
              IoDimensions.gap.listItem.default.leading *
              dynamicFontScale *
              spacingScaleMultiplier
          }
        ]}
      >
        <ListItemInfoContent {...contentProps} />
      </View>
    </View>
  );
};
