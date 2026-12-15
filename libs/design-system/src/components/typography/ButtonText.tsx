import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

const { buttonText: buttonTextStyle } = IoTypography;

/** `ButtonText` typographic style */
export const ButtonText = ({
  color: customColor,
  ...props
}: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const ButtonTextProps: IoTextProps = {
    ...props,
    ...buttonTextStyle,
    color: customColor ?? typographyColors.buttonText
  };

  return <IoText {...ButtonTextProps}>{props.children}</IoText>;
};
