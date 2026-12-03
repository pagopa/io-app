import I18n from "i18next";

/**
 * Get the progress emojis based on the reading progress.
 *
 * @param progress The reading progress value from 0 to 1.
 * @returns A string representing the progress bar with emojis,
 */
export const getCieProgressEmojis = (progress: number) => {
  // Clamp progress between 0 and 1
  const clampedProgress = Math.max(0, Math.min(1, progress));

  const totalDots = 8; // Length of the progress bar
  const blueDots = Math.floor(clampedProgress * totalDots);
  const whiteDots = totalDots - blueDots;

  const blueDotEmoji = "🔵";
  const whiteDotyEmoji = "⚪";

  return blueDotEmoji.repeat(blueDots) + whiteDotyEmoji.repeat(whiteDots);
};

/**
 * Get the iOS NFC system dialog message for the reading progress. Emojis are
 * omitted when the screen reader is enabled to avoid VoiceOver reading them.
 *
 * @param progress The reading progress value from 0 to 1.
 * @param isScreenReaderEnabled Whether the screen reader is enabled.
 */
export const getCieProgressAlertMessage = (
  progress: number,
  isScreenReaderEnabled: boolean
) => {
  const label = I18n.t("global.accessibility.cieReadingProgress", {
    percentage: Math.round(Math.max(0, Math.min(1, progress)) * 100)
  });
  return isScreenReaderEnabled
    ? label
    : `${label}\n${getCieProgressEmojis(progress)}`;
};
