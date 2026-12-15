import { ComponentProps, ComponentPropsWithRef, useMemo } from "react";
import {
  AccessibilityRole,
  GestureResponderEvent,
  Text,
  TextStyle,
  useWindowDimensions
} from "react-native";
import Animated from "react-native-reanimated";

import { useIONewTypeface } from "../../context";
import { IoTokenColor } from "../../core";
import { useBoldTextEnabled } from "../../utils/accessibility";
import {
  IoFontFamily,
  IoFontWeight,
  IoMaxFontSizeMultiplier,
  makeFontStyleObject
} from "../../utils/fonts";

export type IoTextProps = IoTextBaseProps & IoTextExcludedProps;

/**
 * We exclude all of the following props when we define a new typographic style
 * in which all of these visual attributes are already defined.
 */
export type IoTextStyle = Omit<
  TextStyle,
  "fontFamily" | "fontSize" | "fontStyle" | "fontWeight" | "lineHeight"
>;

/**
 * Extend `TypographicStyleProps` with extra props for styles that can be used
 * as links
 */
export type TypographicStyleAsLinkProps =
  | {
      accessibilityRole?: Extract<AccessibilityRole, "button" | "link">;
      asLink: true;
      avoidPressable?: true;
      color?: IoTokenColor;
      onPress: (event: GestureResponderEvent) => void;
    }
  | { asLink?: false; avoidPressable?: false; color?: IoTokenColor };

export type TypographicStyleProps = Omit<
  IoTextProps,
  "color" | "font" | "fontStyle" | "lineHeight" | "size" | "style" | "weight"
> & {
  color?: IoTextBaseProps["color"];
} & { style?: IoTextStyle; textStyle?: IoTextStyle };

/**
 * The specific properties needed to calculate the font style using
 * {@link makeFontStyleObject} (these information cannot be included in the
 * default StyleProp<TextStyle>
 */
type IoTextBaseProps = {
  color?: IoTokenColor;
  font?: IoFontFamily;
  fontStyle?: TextStyle["fontStyle"];
  lineHeight?: TextStyle["lineHeight"];
  size?: number;
  style?: IoTextStyle;
  textStyle?: IoTextStyle;
  weight?: IoFontWeight;
};

type IoTextExcludedProps = Omit<ComponentPropsWithRef<typeof Text>, "style">;

/**
 * Decorate the function {@link makeFontStyleObject} with the additional color
 * calculation.
 *
 * @param color A color token
 * @param args The args of the function {@link makeFontStyleObject}
 */
const calculateTextStyle = (
  color?: IoTokenColor,
  ...args: Parameters<typeof makeFontStyleObject>
) => ({
  ...makeFontStyleObject(...args),
  color
});

/**
 * `IoText` is the core Typography component used to render a text. It accepts
 * all the default text style `StyleProp<TextStyle>` (excluding the ones already
 * applied) in addition with {@link IoTextBaseProps} used to calculate at
 * runtime the platform-dependent styles.
 *
 * @class
 * @param props
 */
const IoTextBase = ({
  color,
  size,
  font,
  lineHeight,
  weight,
  fontStyle,
  textStyle,
  style,
  children,
  allowFontScaling = true,
  maxFontSizeMultiplier,
  ref,
  ...props
}: IoTextProps) => {
  const boldEnabled = useBoldTextEnabled();
  const { newTypefaceEnabled } = useIONewTypeface();

  const computedFont =
    font || (newTypefaceEnabled ? "Titillio" : "TitilliumSansPro");

  const computedStyleObj = useMemo(
    () =>
      calculateTextStyle(
        color,
        size,
        computedFont,
        lineHeight,
        weight,
        fontStyle,
        boldEnabled
      ),
    [color, size, computedFont, lineHeight, weight, fontStyle, boldEnabled]
  );

  /* In some cases, for example when we use color transitions with
    `reanimated` we need to manage chromatic values as `ColorValue`
    or `string` (not `IoTokenColor`). So we keep a way to override
    the the `color' attribute without giving the ability to
    override all other all other typographic attributes
    through the `style' prop. */
  const fontStyleObj =
    style?.color != null
      ? [{ ...computedStyleObj, color: style?.color }]
      : computedStyleObj;

  /* Some typographic styles like `H5` have certain `TextStyle` properties
     like `textTransform` or `letterSpacing` that we want to apply to the text.
     We use the `textStyle` prop to pass these properties to the `IoText`
     component and preserve the ability to define the `style` prop as well.
     The `style` prop is the last one to be applied, so we can properly
     override the `color` attribute.
     */
  const styleObj = style
    ? [textStyle ?? {}, fontStyleObj ?? {}, style]
    : [textStyle ?? {}, fontStyleObj ?? {}];

  /* Accessible typography based on the `fontScale` parameter */
  const accessibleFontSizeProps: ComponentProps<typeof Text> = {
    allowFontScaling,
    maxFontSizeMultiplier: maxFontSizeMultiplier ?? IoMaxFontSizeMultiplier
  };

  return (
    <Text ref={ref} style={styleObj} {...props} {...accessibleFontSizeProps}>
      {children}
    </Text>
  );
};

const getTextKey = <T,>(allowFontScaling: T, fontScale: number) =>
  allowFontScaling === false ? 1 : fontScale;

export const IoText = (props: IoTextProps) => {
  const { fontScale } = useWindowDimensions();
  return (
    <IoTextBase
      key={getTextKey(props.allowFontScaling, fontScale)}
      {...props}
    />
  );
};

const AnimatedIOTextBase = Animated.createAnimatedComponent(IoTextBase);

export const AnimatedIOText = (
  props: Omit<ComponentProps<typeof AnimatedIOTextBase>, "key">
) => {
  const { fontScale } = useWindowDimensions();
  return (
    <AnimatedIOTextBase
      key={getTextKey(props.allowFontScaling, fontScale)}
      {...props}
    />
  );
};
