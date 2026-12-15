import {
  IoColorMode,
  IoColorPalette,
  IoColorTheme,
  withAlpha
} from "@io-app/design-system";

/**
 * Messages colors of a mode. Read the current mode's with
 * `useFeatureColors(messagesColors)`
 */
export const messagesColors = (s: IoColorTheme, mode: IoColorMode) => {
  const isDark = mode === "dark";
  return {
    /** Message in the inbox list */
    listItem: {
      selectedBackground: isDark
        ? withAlpha(IoColorPalette.blueIO[300], 0.1)
        : IoColorPalette.blueIO[50],
      unreadBadge: s.foreground.accent,
      title: s.text.content.default,
      preview: s.text.content.tertiary
    }
  };
};
