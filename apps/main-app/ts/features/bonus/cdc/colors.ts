import {
  IoColorMode,
  IoColorPalette,
  IoColorTheme
} from "@io-app/design-system";

/**
 * Carta della Cultura colors of a mode. Read the current mode's with
 * `useFeatureColors(cdcColors)`
 */
export const cdcColors = (_: IoColorTheme, mode: IoColorMode) => ({
  /** Text and icon of the card in the wallet, over its drawing */
  walletCard: {
    foreground:
      mode === "dark" ? IoColorPalette.blueIO[50] : IoColorPalette.blueIO[850]
  }
});
