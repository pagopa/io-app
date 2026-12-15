import {
  IoColorMode,
  IoColorPalette,
  IoColorTheme,
  IoCustomColor,
  withAlpha
} from "@io-app/design-system";

/* Hue outside the palette */
const backgroundDark: IoCustomColor = "#35364C";

/** Default bonus card colors of a mode, for a bonus without its own `cardColors` */
export const bonusCardColors = (mode: IoColorMode) => {
  const isDark = mode === "dark";
  return {
    background: isDark ? backgroundDark : IoColorPalette.blueItalia[50],
    foreground: isDark
      ? withAlpha(IoColorPalette.blueIO[300], 0.35)
      : IoColorPalette.blueItalia[100],
    text: isDark ? IoColorPalette.blueIO[50] : IoColorPalette.blueItalia[850]
  };
};

/** Counters on the bonus card; the label takes the card's `text` */
export const bonusCardCounterColors = (s: IoColorTheme) => ({
  value: s.foreground.accent,
  progress: {
    fill: s.foreground.accent,
    /* White in both modes, to show on the card background */
    track: IoColorPalette.greyscale.white
  }
});
