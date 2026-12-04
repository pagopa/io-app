import I18n from "i18next";

import { getCieProgressAlertMessage } from "../strings";

describe.each([
  {
    name: "English",
    language: "en",
    progressLabel: "Reading 50% completed"
  },
  {
    name: "Italian",
    language: "it",
    progressLabel: "Lettura 50% completata"
  }
])("getCieProgressAlertMessage in $name", ({ language, progressLabel }) => {
  beforeEach(async () => {
    await I18n.changeLanguage(language);
  });

  afterEach(async () => {
    await I18n.changeLanguage("it");
  });

  it.each([
    {
      name: "the progress label followed by the emojis",
      isScreenReaderEnabled: false,
      expected: `${progressLabel}\n🔵🔵🔵🔵⚪⚪⚪⚪`
    },
    {
      name: "only the progress label when the screen reader is enabled",
      isScreenReaderEnabled: true,
      expected: progressLabel
    }
  ])("should return $name", ({ isScreenReaderEnabled, expected }) => {
    expect(getCieProgressAlertMessage(0.5, isScreenReaderEnabled)).toBe(
      expected
    );
  });
});

it("caps the progress percentage between 0% and 100%", () => {
  expect(getCieProgressAlertMessage(1.3, true)).toBe("Lettura 100% completata");
  expect(getCieProgressAlertMessage(-0.2, true)).toBe("Lettura 0% completata");
});
