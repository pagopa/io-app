import { SagaIterator } from "redux-saga";
import { call, put, select, takeLatest } from "typed-redux-saga/macro";
import { getType } from "typesafe-actions";

import { ReduxSagaEffect } from "../../../../types/utils";
import { isTestEnv } from "../../../../utils/environment";
import { convertUnknownToError } from "../../../../utils/errors";
import { getOnlyNotAlreadyExistentValues } from "../../../zendesk/utils";
import { handleSessionExpiredSaga } from "../../fastLogin/saga/utils";
import { AuthenticatedSessionManagerClient } from "../api";
import {
  checkCurrentSession,
  sessionInformationLoadSuccess
} from "../store/actions";
import { sessionInfoSelector } from "../store/selectors";

const SESSION_ERROR_STATUSES = [400, 401, 500];

export function* checkSession(
  getSession: AuthenticatedSessionManagerClient["getSessionState"],
  fields?: string, // the `fields` parameter is optional and it defaults to an empty object
  mergeOldAndNewValues = false
): Generator<ReduxSagaEffect, number | undefined, unknown> {
  try {
    const result = yield* call(getSession, { fields });
    if (result.isErr()) {
      const { reason, status } = result.error;
      if (status === undefined || !SESSION_ERROR_STATUSES.includes(status)) {
        throw Error(reason);
      }
      // A 401 means the session is invalid: the caller handles the expiration
      yield* put(
        checkCurrentSession.success({ isSessionValid: status !== 401 })
      );
      return status;
    }

    yield* put(checkCurrentSession.success({ isSessionValid: true }));
    const currentSessionInfo = yield* select(sessionInfoSelector);
    yield* put(
      sessionInformationLoadSuccess(
        mergeOldAndNewValues && currentSessionInfo != null
          ? getOnlyNotAlreadyExistentValues(result.value, currentSessionInfo)
          : result.value
      )
    );
    return 200;
  } catch (e) {
    // investigate here if we want to handle differently errors during session check
    // the timeout error is here
    yield* put(checkCurrentSession.failure(convertUnknownToError(e)));
    return undefined;
  }
}

export function* checkSessionRequest(
  getSession: AuthenticatedSessionManagerClient["getSessionState"],
  fields: string | undefined
) {
  yield* call(checkSession, getSession, fields);
}

export function* checkSessionResult(
  action: ReturnType<(typeof checkCurrentSession)["success"]>
) {
  if (!action.payload.isSessionValid) {
    yield* call(handleSessionExpiredSaga);
  }
}

// Saga that listen to check session dispatch and returns it's validity
export function* watchCheckSessionSaga(
  getSession: AuthenticatedSessionManagerClient["getSessionState"],
  fields?: string
): SagaIterator {
  yield* takeLatest(
    getType(checkCurrentSession.request),
    checkSessionRequest,
    getSession,
    fields
  );
  yield* takeLatest(getType(checkCurrentSession.success), checkSessionResult);
}

export const testableCheckSession = isTestEnv ? checkSession : undefined;
