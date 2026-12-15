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

type BodyStyleProps = Omit<TypographicStyleProps, "ref"> &
  TypographicStyleAsLinkProps & {
    ref?: Ref<View>;
    weight?: Extract<IoFontWeight, "Regular" | "Semibold">;
  };

const { body: bodyStyle } = IoTypography;

/** `Body` typographic style */
export const Body = ({
  ref,
  weight: customWeight,
  color: customColor,
  asLink,
  avoidPressable,
  accessibilityRole = "link",
  textStyle: customTextStyle,
  onPress,
  ...props
}: BodyStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const defaultColor = asLink ? typographyColors.link : typographyColors.body;

  const BodyProps: IoTextProps = {
    ...props,
    ...bodyStyle,
    weight: customWeight || bodyStyle.weight,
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
        <IoText {...BodyProps}>{props.children}</IoText>
      </Pressable>
    );
  }

  return (
    <IoText
      {...BodyProps}
      onPress={asLink && avoidPressable ? onPress : undefined}
    >
      {props.children}
    </IoText>
  );
};
