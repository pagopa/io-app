import { ComponentProps, useCallback, useMemo } from "react";
import { View } from "react-native";

import { useIOColors } from "../../context";
import { IoDimensions, IoRoleColor } from "../../core";
import { useIOFontDynamicScale } from "../../utils/accessibility";
import { WithTestID } from "../../utils/types";
import { Badge } from "../badge";
import { IconButton, IoButton, IoButtonLinkSpecificProps } from "../buttons";
import { Icon, IoIcons } from "../icons";
import { VSpacer } from "../layout";
import { BodySmall, H6 } from "../typography";
import { IoListItemStyles } from "./styles";

export type ListItemHeader = IconProps &
  WithTestID<{
    // Accessibility
    accessibilityLabel?: string;
    description?: string;
    endElement?: EndElementProps;
    label: string;
    numberOfLines?: number;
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

type IconButtonActionProps = {
  componentProps: ComponentProps<typeof IconButton>;
  type: "iconButton";
};

type IconProps =
  | {
      /* A semantic token: it has a value in both modes */
      iconColor?: IoRoleColor<"foreground">;
      iconName: IoIcons;
    }
  | { iconColor?: never; iconName?: never };

export const ListItemHeader = ({
  label,
  iconName,
  iconColor,
  endElement,
  description,
  accessibilityLabel,
  testID
}: ListItemHeader) => {
  const listItemColors = useIOColors().component.listItem;

  const { dynamicFontScale, spacingScaleMultiplier, hugeFontEnabled } =
    useIOFontDynamicScale();

  const itemInfoTextComponent = useMemo(
    () => (
      <View
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityRole="header"
        accessible
      >
        <H6 color={listItemColors.foreground.description}>{label}</H6>
      </View>
    ),
    [label, accessibilityLabel, listItemColors]
  );

  const listItemAction = useCallback(() => {
    if (endElement) {
      const { type, componentProps } = endElement;

      switch (type) {
        case "badge":
          return <Badge {...componentProps} />;
        case "buttonLink":
          return <IoButton variant="link" {...componentProps} />;
        case "iconButton":
          return <IconButton {...componentProps} />;
        default:
          return <></>;
      }
    }
    return <></>;
  }, [endElement]);

  return (
    <View style={IoListItemStyles.listItem} testID={testID}>
      <View style={IoListItemStyles.listItemInner}>
        {iconName && !hugeFontEnabled && (
          <View
            style={{
              marginRight:
                IoDimensions.gap.listItem.default.leading *
                dynamicFontScale *
                spacingScaleMultiplier
            }}
          >
            <Icon
              allowFontScaling
              color={iconColor ?? listItemColors.foreground.icon}
              name={iconName}
              size={IoDimensions.size.icon.listItem}
            />
          </View>
        )}
        <View style={{ flex: 1 }}>{itemInfoTextComponent}</View>
        {endElement && (
          <View
            style={{ marginLeft: IoDimensions.gap.listItem.default.action }}
          >
            {listItemAction()}
          </View>
        )}
      </View>
      {description && (
        <View>
          <VSpacer size={IoDimensions.gap.listItem.default.description} />
          <BodySmall
            color={listItemColors.foreground.description}
            weight="Regular"
          >
            {description}
          </BodySmall>
        </View>
      )}
    </View>
  );
};
