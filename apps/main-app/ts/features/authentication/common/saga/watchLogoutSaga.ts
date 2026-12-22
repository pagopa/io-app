import { call, put, select, takeLatest } from "typed-redux-saga/macro";
import { ActionType, getType } from "typesafe-actions";

import { apiUrlPrefix } from "../../../../config";
import { setMainNavigatorReady } from "../../../../navigation/NavigationService";
import { resetMixpanelSaga } from "../../../../sagas/mixpanel";
import { startApplicationInitialization } from "../../../../store/actions/application";
import { startupLoadSuccess } from "../../../../store/actions/startup";
import { StartupStatusEnum } from "../../../../store/reducers/startup";
import { convertUnknownToError } from "../../../../utils/errors";
import { resetAssistanceData } from "../../../../utils/supportAssistance";
import { deleteCurrentLollipopKeyAndGenerateNewKeyTag } from "../../../lollipop/saga";
import {
  trackUndefinedBearerToken,
  UndefinedBearerTokenPhase
} from "../../../messages/analytics";
import { createAuthenticatedSessionManagerClient } from "../api";
import { logoutFailure, logoutRequest, logoutSuccess } from "../store/actions";
import { bareSessionTokenSelector } from "../store/selectors";
import { sessionManagerBasePathSelector } from "../store/selectors/loginConfig";

export function* logoutSaga({ payload }: ActionType<typeof logoutRequest>) {
  const sessionToken = yield* select(bareSessionTokenSelector);

  if (!sessionToken) {
    trackUndefinedBearerToken(UndefinedBearerTokenPhase.logoutStandard);
    return;
  }

  const basePath = yield* select(sessionManagerBasePathSelector);
  const sessionManagerClient = createAuthenticatedSessionManagerClient(
    apiUrlPrefix,
    basePath,
    sessionToken
  );

  // Issue a logout request to the backend, asking to delete the session
  // FIXME: if there's no connectivity to the backend, this request will
  //        block for a while.
  try {
    if (payload.withApiCall) {
      const result = yield* call(sessionManagerClient.logout);
      if (result.isErr()) {
        // We got an error, send a LOGOUT_FAILURE action so we can log it using Mixpanel
        yield* put(logoutFailure({ error: new Error(result.error.reason) }));
      } else {
        yield* put(logoutSuccess());
      }
    } else {
      yield* put(logoutSuccess());
    }
  } catch (error) {
    yield* put(logoutFailure({ error: convertUnknownToError(error) }));
  } finally {
    // clean up crypto keys
    yield* deleteCurrentLollipopKeyAndGenerateNewKeyTag();
    // reset mixpanel
    yield* call(resetMixpanelSaga);
    // clean up any assistance data
    resetAssistanceData();
    // startApplicationInitialization is dispatched
    // within the componentDidMount of IngressScreen
    yield* put(startupLoadSuccess(StartupStatusEnum.NOT_AUTHENTICATED));
    yield* put(startApplicationInitialization());
    setMainNavigatorReady(false);
  }
}

/** Handles the logout flow */
export function* watchLogoutSaga() {
  yield* takeLatest(getType(logoutRequest), logoutSaga);
}
