import { useIOColors, useIONewTypeface } from "../../context";
import { IoTypography } from "../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

const {
  h6: { legacySize, ...h6Style }
} = IoTypography;

/** `H6` typographic style */
export const H6 = ({ color: customColor, ...props }: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;
  const { newTypefaceEnabled } = useIONewTypeface();

  const H6Props: IoTextProps = {
    ...props,
    ...h6Style,
    size: newTypefaceEnabled ? h6Style.size : legacySize,
    color: customColor ?? typographyColors.h6
  };

  return <IoText {...H6Props}>{props.children}</IoText>;
};
