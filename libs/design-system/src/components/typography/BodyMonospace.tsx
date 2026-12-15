import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

const { bodyMonospace: bodyMonospaceStyle } = IoTypography;

/** `BodyMonospace` typographic style */
export const BodyMonospace = ({
  color: customColor,
  ...props
}: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const BodyProps: IoTextProps = {
    ...props,
    ...bodyMonospaceStyle,
    color: customColor ?? typographyColors.bodyMonospace
  };

  return <IoText {...BodyProps}>{props.children}</IoText>;
};
