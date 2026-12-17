import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

const { h4: h4Style } = IoTypography;

/** `H4` typographic style */
export const H4 = ({ color: customColor, ...props }: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const H4Props: IoTextProps = {
    ...props,
    ...h4Style,
    color: customColor ?? typographyColors.h4
  };

  return <IoText {...H4Props}>{props.children}</IoText>;
};
