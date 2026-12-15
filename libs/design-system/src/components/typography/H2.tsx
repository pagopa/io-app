import { useIOColors } from "../../context";
import { IoTypography } from "../../core";
import { IoFontWeight } from "../../utils/fonts";
import { IoText, IoTextProps, TypographicStyleProps } from "./IoText";

type H2StyleProps = TypographicStyleProps & {
  weight?: Extract<IoFontWeight, "Bold" | "Semibold">;
};

const { h2: h2Style } = IoTypography;

/** `H2` typographic style */
export const H2 = ({
  weight: customWeight,
  color: customColor,
  ...props
}: H2StyleProps) => {
  const typographyColors = useIOColors().component.typography;

  const H2Props: IoTextProps = {
    ...props,
    ...h2Style,
    weight: customWeight ?? h2Style.weight,
    color: customColor ?? typographyColors.h2
  };

  return <IoText {...H2Props}>{props.children}</IoText>;
};
