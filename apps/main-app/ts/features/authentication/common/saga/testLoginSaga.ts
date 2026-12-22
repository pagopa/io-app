import { call, put, select, takeLatest } from "typed-redux-saga/macro";
import { ActionType } from "typesafe-actions";

import { apiUrlPrefix } from "../../../../config";
import { ReduxSagaEffect } from "../../../../types/utils";
import { convertUnknownToError } from "../../../../utils/errors";
import { ephemeralPublicKeySelector } from "../../../lollipop/store/reducers/lollipop";
import { DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER } from "../../../lollipop/utils/login";
import {
  isActiveSessionFastLoginEnabledSelector,
  isActiveSessionLoginSelector
} from "../../activeSessionLogin/store/selectors";
import { isFastLoginEnabledSelector } from "../../fastLogin/store/selectors";
import { createPublicSessionManagerClient } from "../api";
import { loginFailure, loginSuccess, testLoginRequest } from "../store/actions";
import { sessionManagerBasePathSelector } from "../store/selectors/loginConfig";
import { getLoginHeaders } from "../utils";

export function* handleTestLogin({
  payload
}: ActionType<typeof testLoginRequest>) {
  const isFastLoginSelected = yield* select(isFastLoginEnabledSelector);
  const maybeEphemeralPublicKey = yield* select(ephemeralPublicKeySelector);
  const isActiveSessionFastLogin = yield* select(
    isActiveSessionFastLoginEnabledSelector
  );
  const isActiveSessionLogin = yield* select(isActiveSessionLoginSelector);
  const isFastLogin = isActiveSessionLogin
    ? isActiveSessionFastLogin
    : isFastLoginSelected;
  const basePath = yield* select(sessionManagerBasePathSelector);

  try {
    const headers = maybeEphemeralPublicKey
      ? getLoginHeaders(
          maybeEphemeralPublicKey,
          DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER,
          isFastLogin,
          "spid"
        )
      : undefined;

    const client = createPublicSessionManagerClient(apiUrlPrefix, basePath);
    const testLoginResult = yield* call(client.testLogin, {
      body: payload,
      headers
    });

    if (testLoginResult.isErr()) {
      const { reason } = testLoginResult.error;
      yield* put(
        loginFailure({
          error: new Error(reason),
          idp: "test"
        })
      );
      return;
    }

    yield* put(
      loginSuccess({
        token: testLoginResult.value.token,
        idp: "test",
        isOneIdentityLogin: false
      })
    );
  } catch (error) {
    yield* put(
      loginFailure({
        error: convertUnknownToError(error),
        idp: "test"
      })
    );
  }
}

export function* watchTestLoginRequestSaga(): IterableIterator<ReduxSagaEffect> {
  yield* takeLatest(testLoginRequest, handleTestLogin);
}
