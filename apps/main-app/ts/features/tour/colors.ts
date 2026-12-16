import {
  IoColorMode,
  IoColorPalette,
  IoColorTheme,
  withAlpha
} from "@io-app/design-system";

/**
 * Guided tour colors of a mode. Read the current mode's with
 * `useFeatureColors(tourColors)`
 */
export const tourColors = (_: IoColorTheme, mode: IoColorMode) => ({
  /** Backdrop dimming the screen around the cutout */
  overlay: {
    background:
      mode === "dark"
        ? withAlpha(IoColorPalette.greyscale.black, 0.9)
        : withAlpha(IoColorPalette.greyscale.black, 0.5)
  }
});
