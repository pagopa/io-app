import { call, put, select, takeLatest } from "typed-redux-saga/macro";
import { ActionType, getType } from "typesafe-actions";

import { apiUrlPrefix } from "../../../../config";
import { resetMixpanelSaga } from "../../../../sagas/mixpanel";
import { startApplicationInitialization } from "../../../../store/actions/application";
import { ReduxSagaEffect } from "../../../../types/utils";
import { convertUnknownToError } from "../../../../utils/errors";
import { resetAssistanceData } from "../../../../utils/supportAssistance";
import { deleteCurrentLollipopKeyAndGenerateNewKeyTag } from "../../../lollipop/saga";
import {
  trackUndefinedBearerToken,
  UndefinedBearerTokenPhase
} from "../../../messages/analytics";
import { trackLogoutFailure, trackLogoutSuccess } from "../../common/analytics";
import { createAuthenticatedSessionManagerClient } from "../../common/api";
import { sessionCorrupted } from "../../common/store/actions";
import { sessionTokenSelector } from "../../common/store/selectors";
import { sessionManagerBasePathSelector } from "../../common/store/selectors/loginConfig";
import {
  logoutBeforeSessionCorrupted,
  setFinalizeLoggedOutUserWithDifferentCF,
  setLoggedOutUserWithDifferentCF
} from "../store/actions";
import { cieLoginFlowSelector } from "../store/selectors";

export function* logoutUserAfterActiveSessionLoginSaga(
  action:
    | ActionType<typeof logoutBeforeSessionCorrupted>
    | ActionType<typeof setLoggedOutUserWithDifferentCF>
) {
  const sessionToken = yield* select(sessionTokenSelector);

  const loginType = yield* select(cieLoginFlowSelector);

  if (!sessionToken) {
    trackUndefinedBearerToken(
      UndefinedBearerTokenPhase.activeSessionLoginLogout
    );
    return;
  }

  const basePath = yield* select(sessionManagerBasePathSelector);
  const sessionManagerClient = createAuthenticatedSessionManagerClient(
    apiUrlPrefix,
    basePath,
    sessionToken
  );

  try {
    const result = yield* call(sessionManagerClient.logout);
    if (result.isErr()) {
      // We got an error, send a LOGOUT_FAILURE action so we can log it using Mixpanel
      trackLogoutFailure(new Error(result.error.reason), loginType);
    } else {
      trackLogoutSuccess(loginType);
    }
  } catch (error) {
    trackLogoutFailure(convertUnknownToError(error), loginType);
  } finally {
    // clean up crypto keys
    yield* deleteCurrentLollipopKeyAndGenerateNewKeyTag();
    // clean up any assistance data
    resetAssistanceData();
    // Always finalize the session, regardless of logout API result
    if (action.type === getType(setLoggedOutUserWithDifferentCF)) {
      yield* put(setFinalizeLoggedOutUserWithDifferentCF());
      yield* call(resetMixpanelSaga);
    } else {
      yield* put(sessionCorrupted());
      yield* call(resetMixpanelSaga);
      yield* put(startApplicationInitialization());
    }
  }
}

export function* watchForceLogoutActiveSessionLogin(): IterableIterator<ReduxSagaEffect> {
  yield* takeLatest(
    [
      getType(setLoggedOutUserWithDifferentCF),
      getType(logoutBeforeSessionCorrupted)
    ],
    logoutUserAfterActiveSessionLoginSaga
  );
}
