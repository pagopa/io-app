import {
  IoColorMode,
  IoColorTheme,
  IoCustomColor,
  IoTokenColor,
  useIOThemeContext
} from "@io-app/design-system";
import { useMemo } from "react";

/**
 * A color a feature config can hold: a palette or semantic token, an alpha on
 * the `IoOpacity` scale (`withAlpha`), or a hex declared as a constant
 */
export type IoFeatureColor = IoCustomColor | IoTokenColor;

/** The colors of a feature's `colors.ts` config, nested by UI element */
export type IoFeatureColors = {
  [key: string]: IoFeatureColor | IoFeatureColors;
};

/**
 * A feature's `colors.ts` config: the colors of a mode, from its semantic
 * tokens
 */
export type IoFeatureColorsConfig<T extends IoFeatureColors> = (
  s: IoColorTheme,
  mode: IoColorMode
) => T;

/** The colors of a feature's `colors.ts` config, for the current mode */
export const useFeatureColors = <T extends IoFeatureColors>(
  config: IoFeatureColorsConfig<T>
) => {
  const { colors, themeType } = useIOThemeContext();
  return useMemo(() => config(colors, themeType), [config, colors, themeType]);
};
