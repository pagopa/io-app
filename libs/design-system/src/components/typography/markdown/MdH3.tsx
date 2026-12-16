import { useIOColors } from "../../../context";
import { IoTypography } from "../../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "../IoText";

const { mdH3: mdH3Style } = IoTypography;

/** `MdH3` typographic style */
export const MdH3 = ({
  color: customColor,
  ...props
}: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const MdH3Props: IoTextProps = {
    ...props,
    ...mdH3Style,
    color: customColor ?? typographyColors.mdH3
  };

  return <IoText {...MdH3Props}>{props.children}</IoText>;
};
