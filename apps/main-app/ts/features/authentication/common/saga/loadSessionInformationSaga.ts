import { call, put } from "typed-redux-saga/macro";

import { ReduxSagaEffect } from "../../../../types/utils";
import { convertUnknownToError } from "../../../../utils/errors";
import { AuthenticatedSessionManagerClient } from "../api";
import { PublicSession } from "../api/types";
import {
  sessionInformationLoadFailure,
  sessionInformationLoadSuccess
} from "../store/actions";

/** Loads the session information from the Session Manager. */
export function* loadSessionInformationSaga(
  getSession: AuthenticatedSessionManagerClient["getSessionState"],
  fields?: string
): Generator<ReduxSagaEffect, PublicSession | undefined, unknown> {
  try {
    const result = yield* call(getSession, { fields });
    if (result.isErr()) {
      yield* put(sessionInformationLoadFailure(new Error(result.error.reason)));
      return undefined;
    }
    yield* put(sessionInformationLoadSuccess(result.value));
    return result.value;
  } catch (e) {
    yield* put(sessionInformationLoadFailure(convertUnknownToError(e)));
    return undefined;
  }
}
