import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

const { h1: h1Style } = IoTypography;

/** `H1` typographic style */
export const H1 = ({ color: customColor, ...props }: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const H1Props: IoTextProps = {
    ...props,
    ...h1Style,
    color: customColor ?? typographyColors.h1
  };

  return <IoText {...H1Props}>{props.children}</IoText>;
};
