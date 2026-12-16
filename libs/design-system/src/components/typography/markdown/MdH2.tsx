import { useIOColors } from "../../../context";
import { IoTypography } from "../../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "../IoText";

const { mdH2: mdH2Style } = IoTypography;

/** `MdH2` typographic style */
export const MdH2 = ({
  color: customColor,
  ...props
}: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const MdH2Props: IoTextProps = {
    ...props,
    ...mdH2Style,
    color: customColor ?? typographyColors.mdH2
  };

  return <IoText {...MdH2Props}>{props.children}</IoText>;
};
