import I18n from "i18next";

import { getCieProgressAlertMessage } from "../strings";

describe("getCieProgressAlertMessage", () => {
  const label = () =>
    I18n.t("global.accessibility.cieReadingProgress", { percentage: 50 });

  it.each([
    {
      name: "the progress label followed by the emojis",
      isScreenReaderEnabled: false,
      expected: () => `${label()}\n🔵🔵🔵🔵⚪⚪⚪⚪`
    },
    {
      name: "only the progress label when the screen reader is enabled",
      isScreenReaderEnabled: true,
      expected: label
    }
  ])("should return $name", ({ isScreenReaderEnabled, expected }) => {
    expect(getCieProgressAlertMessage(0.5, isScreenReaderEnabled)).toBe(
      expected()
    );
  });
});
