import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

const { h3: h3Style } = IoTypography;

/** `H3` typographic style */
export const H3 = ({ color: customColor, ...props }: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const H3Props: IoTextProps = {
    ...props,
    ...h3Style,
    color: customColor ?? typographyColors.h3
  };

  return <IoText {...H3Props}>{props.children}</IoText>;
};
