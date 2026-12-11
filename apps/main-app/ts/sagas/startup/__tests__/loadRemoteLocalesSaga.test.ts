import { expectSaga } from "redux-saga-test-plan";
import * as matchers from "redux-saga-test-plan/matchers";

import { loadRemoteLocales } from "../../../i18n";
import { persistedPreferencesSelector } from "../../../store/reducers/persistedPreferences";
import { getCurrentLocale } from "../../../utils/locale";
import { loadRemoteLocalesSaga } from "../loadRemoteLocalesSaga";

describe("loadRemoteLocalesSaga", () => {
  it("loads the remote translations of the preferred language", () =>
    expectSaga(loadRemoteLocalesSaga)
      .provide([
        [
          matchers.select(persistedPreferencesSelector),
          { preferredLanguage: "de" }
        ],
        [matchers.call.fn(loadRemoteLocales), undefined]
      ])
      .call(loadRemoteLocales, "de")
      .run());

  it("falls back to the current language without a preferred one", () =>
    expectSaga(loadRemoteLocalesSaga)
      .provide([
        [matchers.select(persistedPreferencesSelector), {}],
        [matchers.call.fn(loadRemoteLocales), undefined]
      ])
      .call(loadRemoteLocales, getCurrentLocale())
      .run());
});
