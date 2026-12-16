import {
  IoColorMode,
  IoColorPalette,
  IoColorTheme,
  withAlpha
} from "@io-app/design-system";

/**
 * Payments colors of a mode. Read the current mode's with
 * `useFeatureColors(paymentsColors)`
 */
export const paymentsColors = (s: IoColorTheme, mode: IoColorMode) => {
  const isDark = mode === "dark";
  return {
    /** Payment method cards (`PaymentCard`, `PaymentCardSmall`) */
    card: {
      background: s.surface.tertiary,
      border: isDark
        ? IoColorPalette.greyscale.black
        : IoColorPalette.greyscale[200],
      text: s.text.heading.default,
      skeleton: isDark
        ? withAlpha(IoColorPalette.greyscale[450], 0.5)
        : IoColorPalette.greyscale[200],
      expired: {
        background: s.surface.error,
        border: s.stroke.error,
        text: s.foreground.onTint.error
      }
    },
    /** Payment method details screen */
    details: {
      background: s.background.default,
      header: IoColorPalette.blueIO[600]
    }
  };
};
