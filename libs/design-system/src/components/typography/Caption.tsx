import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

const { caption: captionStyle } = IoTypography;

/** `Caption` typographic style */
export const Caption = ({
  color: customColor,
  ...props
}: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const CaptionProps: IoTextProps = {
    ...props,
    ...captionStyle,
    color: customColor ?? typographyColors.caption
  };

  return <IoText {...CaptionProps}>{props.children}</IoText>;
};
