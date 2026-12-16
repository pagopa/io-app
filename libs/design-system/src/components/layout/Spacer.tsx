import { useMemo } from "react";
import { View } from "react-native";

import { IoColorPalette, IoSpace, withAlpha } from "../../core";
import { useIOFontDynamicScale } from "../../utils/accessibility";

type BaseSpacerProps = {
  allowScaleSpacing?: boolean;
  orientation: "horizontal" | "vertical";
  size: IoSpace;
};

type SpacerProps = {
  allowScaleSpacing?: boolean;
  size?: IoSpace;
};

const DEFAULT_SIZE: IoSpace = 16;

/* Debug Mode */
const debugMode = false;
const debugBg = withAlpha(IoColorPalette.red[600], 0.2);

/**
 * Native `Spacer` component
 *
 * @param {string} orientation
 * @param {IoSpace} size
 */
const Spacer = ({ allowScaleSpacing, orientation, size }: BaseSpacerProps) => {
  const { dynamicFontScale, spacingScaleMultiplier } = useIOFontDynamicScale();

  const style = useMemo(
    () => ({
      ...(orientation === "vertical" && {
        height: allowScaleSpacing
          ? size * dynamicFontScale * spacingScaleMultiplier
          : size
      }),
      ...(orientation === "horizontal" && {
        width: allowScaleSpacing
          ? size * dynamicFontScale * spacingScaleMultiplier
          : size
      }),
      ...((debugMode as boolean) && {
        backgroundColor: debugBg
      })
    }),
    [
      allowScaleSpacing,
      dynamicFontScale,
      orientation,
      size,
      spacingScaleMultiplier
    ]
  );

  return <View style={style} />;
};

/**
 * Horizontal spacer component
 *
 * @param {IoSpace} size
 */
export const HSpacer = ({ size = DEFAULT_SIZE }: SpacerProps) => (
  <Spacer orientation={"horizontal"} size={size} />
);
/**
 * Vertical spacer component
 *
 * @param {IoSpace} size
 */
export const VSpacer = ({ size = DEFAULT_SIZE }: SpacerProps) => (
  <Spacer orientation={"vertical"} size={size} />
);
