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

type BodySmallProps = Omit<TypographicStyleProps, "ref"> &
  TypographicStyleAsLinkProps & {
    ref?: Ref<View>;
    weight?: Extract<IoFontWeight, "Regular" | "Semibold">;
  };

const { bodySmall: bodySmallStyle } = IoTypography;

/** `BodySmall` typographic style */
export const BodySmall = ({
  ref,
  weight: customWeight,
  color: customColor,
  asLink,
  avoidPressable,
  accessibilityRole = "link",
  textStyle: customTextStyle,
  onPress,
  ...props
}: BodySmallProps) => {
  const typographyColors = useIOColors().component.typography;

  const defaultColor = asLink
    ? typographyColors.link
    : typographyColors.bodySmall;

  const BodySmallProps: IoTextProps = {
    ...props,
    ...bodySmallStyle,
    weight: customWeight ?? bodySmallStyle.weight,
    color: customColor ?? defaultColor,
    ...(asLink
      ? {
          accessibilityRole,
          textStyle: customTextStyle ?? { textDecorationLine: "underline" }
        }
      : {})
  };

  if (asLink && !avoidPressable) {
    // TODO: If Pressable is replaced with `onPress` on IoText, ref would
    // always point to a Text node and the Ref<View> override in the prop
    // type can be removed entirely.
    return (
      <Pressable
        accessibilityRole={accessibilityRole}
        onPress={onPress}
        ref={ref}
      >
        <IoText {...BodySmallProps}>{props.children}</IoText>
      </Pressable>
    );
  }

  return (
    <IoText
      {...BodySmallProps}
      onPress={asLink && avoidPressable ? onPress : undefined}
    >
      {props.children}
    </IoText>
  );
};
