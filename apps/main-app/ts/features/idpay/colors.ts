import {
  IoColorMode,
  IoColorPalette,
  IoColorTheme
} from "@io-app/design-system";

/**
 * IDPay colors of a mode. Read the current mode's with
 * `useFeatureColors(idPayColors)`
 */
export const idPayColors = (_: IoColorTheme, mode: IoColorMode) => {
  const isDark = mode === "dark";
  return {
    /** IDPay card in the wallet, over its drawing */
    walletCard: {
      title: isDark ? IoColorPalette.blueIO[50] : IoColorPalette.blueIO[850],
      amountLabel: isDark
        ? IoColorPalette.greyscale.white
        : IoColorPalette.blueIO[850],
      amountValue: isDark
        ? IoColorPalette.blueIO[300]
        : IoColorPalette.blueIO[500],
      expirationDate: isDark
        ? IoColorPalette.blueIO[100]
        : IoColorPalette.blueIO[850]
    },
    /** Validity of an active voucher, on the initiative's bonus card */
    cardStatus: isDark
      ? IoColorPalette.greyscale.white
      : IoColorPalette.greyscale[650]
  };
};
