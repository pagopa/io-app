import { useIOColors } from "../../../context";
import { IoTypography } from "../../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "../IoText";

const { mdH1: mdH1Style } = IoTypography;

/** `MdH1` typographic style */
export const MdH1 = ({
  color: customColor,
  ...props
}: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const MdH1Props: IoTextProps = {
    ...props,
    ...mdH1Style,
    color: customColor ?? typographyColors.mdH1
  };

  return <IoText {...MdH1Props}>{props.children}</IoText>;
};
