import {
  IoColorMode,
  IoColorPalette,
  IoColorTheme,
  withAlpha
} from "@io-app/design-system";

/**
 * Colors of the services home. Read the current mode's with
 * `useServiceCardStyle()`
 */
export const servicesHomeColors = (s: IoColorTheme, mode: IoColorMode) => {
  const isDark = mode === "dark";
  return {
    /** Featured service and institution cards */
    featuredCard: {
      default: {
        background: s.surface.secondary,
        border: s.stroke.default,
        title: s.text.heading.secondary,
        subtitle: s.text.content.tertiary
      },
      new: {
        background: isDark
          ? withAlpha(IoColorPalette.hanPurple[250], 0.2)
          : IoColorPalette.hanPurple[50],
        border: isDark
          ? withAlpha(IoColorPalette.hanPurple[250], 0.35)
          : IoColorPalette.hanPurple[100],
        title: isDark
          ? IoColorPalette.hanPurple[50]
          : IoColorPalette.hanPurple[850],
        subtitle: isDark
          ? IoColorPalette.hanPurple[250]
          : IoColorPalette.greyscale[700]
      },
      /* Darker than `surface.skeleton` in light mode, to show on the grey card */
      skeleton: isDark
        ? IoColorPalette.greyscale[850]
        : IoColorPalette.greyscale[200]
    }
  };
};
