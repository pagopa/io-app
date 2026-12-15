import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

const { h5: h5Style } = IoTypography;

/** `H5` typographic style */
export const H5 = ({ color: customColor, ...props }: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const H5Props: IoTextProps = {
    ...props,
    ...h5Style,
    color: customColor ?? typographyColors.h5
  };

  return <IoText {...H5Props}>{props.children}</IoText>;
};
