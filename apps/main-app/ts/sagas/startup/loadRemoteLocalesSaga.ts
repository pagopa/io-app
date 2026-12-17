import { call, select } from "typed-redux-saga/macro";

import { loadRemoteLocales } from "../../i18n";
import { persistedPreferencesSelector } from "../../store/reducers/persistedPreferences";
import { getCurrentLocale } from "../../utils/locale";

/**
 * Loads the remote translations of the language the app is going to use. The
 * preferred language is read from the store because it may not be applied to
 * i18next yet. It never fails: on error or timeout the bundled values stay.
 */
export function* loadRemoteLocalesSaga() {
  const { preferredLanguage } = yield* select(persistedPreferencesSelector);
  yield* call(loadRemoteLocales, preferredLanguage ?? getCurrentLocale());
}
