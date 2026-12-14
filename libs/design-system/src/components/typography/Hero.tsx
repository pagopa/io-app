import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

const { hero: heroStyle } = IoTypography;

/** `Hero` typographic style */
export const Hero = ({
  color: customColor,
  ...props
}: TypographicStyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const HeroProps: IoTextProps = {
    ...props,
    ...heroStyle,
    color: customColor ?? typographyColors.hero
  };

  return <IoText {...HeroProps}>{props.children}</IoText>;
};
