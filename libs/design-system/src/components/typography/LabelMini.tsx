import { Ref } from "react";
import { Pressable, View } from "react-native";

import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoFontWeight } from "../../utils/fonts";
import {
  IoText,
  IoTextProps,
  TypographicStyleAsLinkProps,
  TypographicStyleProps
} from "./IoText";

type LabelMiniProps = Omit<TypographicStyleProps, "ref"> &
  TypographicStyleAsLinkProps & {
    ref?: Ref<View>;
    weight?: Extract<IoFontWeight, "Regular" | "Semibold">;
  };

const { labelMini: labelMiniStyle } = IoTypography;

/** `LabelMini` typographic style */
export const LabelMini = ({
  ref,
  weight: customWeight,
  color: customColor,
  asLink,
  accessibilityRole = "link",
  textStyle: customTextStyle,
  onPress,
  ...props
}: LabelMiniProps) => {
  const typographyColors = useIOColors().component.typography;

  const defaultColor = asLink
    ? typographyColors.link
    : typographyColors.labelMini;

  const LabelMiniProps: IoTextProps = {
    ...props,
    ...labelMiniStyle,
    weight: customWeight || labelMiniStyle.weight,
    color: customColor ?? defaultColor,
    ...(asLink
      ? {
          accessibilityRole,
          textStyle: customTextStyle ?? { textDecorationLine: "underline" }
        }
      : {})
  };

  if (asLink) {
    // TODO: If Pressable is replaced with `onPress` on IoText, ref would
    // always point to a Text node and the Ref<View> override in the prop
    // type can be removed entirely.
    return (
      <Pressable
        accessibilityRole={accessibilityRole}
        onPress={onPress}
        ref={ref}
      >
        <IoText {...LabelMiniProps}>{props.children}</IoText>
      </Pressable>
    );
  }

  return <IoText {...LabelMiniProps}>{props.children}</IoText>;
};
