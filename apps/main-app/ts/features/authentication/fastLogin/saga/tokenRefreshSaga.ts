import { err, ok, Result } from "neverthrow";
import { SagaIterator } from "redux-saga";
import {
  call,
  delay,
  put,
  select,
  take,
  takeLatest
} from "typed-redux-saga/macro";
import { isActionOf } from "typesafe-actions";

import { apiUrlPrefix, fastLoginMaxRetries } from "../../../../config";
import NavigationService from "../../../../navigation/NavigationService";
import ROUTES from "../../../../navigation/routes";
import { startApplicationInitialization } from "../../../../store/actions/application";
import { ReduxSagaEffect } from "../../../../types/utils";
import { isDevEnv } from "../../../../utils/environment";
import { unknownToString } from "../../../../utils/errors";
import { getPin } from "../../../../utils/keychain";
import { dismissSupport } from "../../../../utils/supportAssistance";
import {
  logoutRequest,
  sessionExpired
} from "../../../authentication/common/store/actions";
import {
  identificationFailure,
  identificationRequest,
  identificationSuccess
} from "../../../identification/store/actions";
import { getKeyInfo } from "../../../lollipop/saga";
import { MESSAGES_ROUTES } from "../../../messages/navigation/routes";
import { sessionManagerBasePathSelector } from "../../common/store/selectors/loginConfig";
import { createFastLoginClient, createNonceClient } from "../api";
import {
  askUserToRefreshSessionToken,
  refreshSessionToken,
  refreshTokenNoPinError,
  refreshTokenTransientError,
  showRefreshTokenLoader
} from "../store/actions/tokenRefreshActions";

const RETRY_TIMEOUT_MS = 1000;
const RETRY_TIMEOUT_MS_ON_429 = 3000;
const TOO_MANY_REQUESTS_STATUS = 429;
const SESSION_EXPIRED_STATUS = 403;

export function* watchTokenRefreshSaga(): SagaIterator {
  yield* takeLatest(refreshSessionToken.request, handleRefreshSessionToken);
}

function* askUserConfirmationAndIdentifySaga(): Generator<
  ReduxSagaEffect,
  boolean,
  unknown
> {
  yield* put(askUserToRefreshSessionToken.request());
  const userAnswerAction = yield* take(askUserToRefreshSessionToken.success);

  if (userAnswerAction.payload !== "yes") {
    // Lock the app
    yield* call(NavigationService.navigate, ROUTES.MAIN, {
      screen: MESSAGES_ROUTES.MESSAGES_HOME
    });
    yield* put(identificationRequest());
    return false;
  }

  yield* put(identificationRequest());
  const identificationResult = yield* take([
    identificationSuccess,
    identificationFailure
  ]);
  return isActionOf(identificationSuccess, identificationResult);
}

function* handleRefreshSessionToken(
  refreshSessionTokenRequestAction: ReturnType<
    typeof refreshSessionToken.request
  >
) {
  // Dismiss Zendesk Support Screen if it is visible
  yield* call(dismissSupport);

  const maybePin = yield* call(getPin);
  const { withUserInteraction } = refreshSessionTokenRequestAction.payload;

  if (maybePin == null) {
    yield* put(
      withUserInteraction
        ? refreshTokenNoPinError()
        : logoutRequest({ withApiCall: false })
    );
    return;
  }

  if (!withUserInteraction) {
    yield* call(doRefreshTokenSaga, refreshSessionTokenRequestAction);
    return;
  }

  const userConfirmed = yield* call(askUserConfirmationAndIdentifySaga);
  if (userConfirmed) {
    yield* call(doRefreshTokenSaga, refreshSessionTokenRequestAction);
  }
}

const getRetryDelayMs = (status?: number): number =>
  status === TOO_MANY_REQUESTS_STATUS
    ? RETRY_TIMEOUT_MS_ON_429
    : RETRY_TIMEOUT_MS;

type FastLoginTokenRefreshError = {
  reason: string;
  retryDelayMs: number;
  status?: number;
};

/**
 * A single refresh attempt: a nonce, then a fast login signed with that nonce.
 * On failure it returns the delay to wait before the next attempt.
 */
function* attemptFastLoginSaga(): Generator<
  ReduxSagaEffect,
  Result<string, FastLoginTokenRefreshError>,
  unknown
> {
  try {
    const basePath = yield* select(sessionManagerBasePathSelector);
    const nonceClient = createNonceClient(apiUrlPrefix, basePath);
    const nonceResult = yield* call(nonceClient.generateNonce);

    if (nonceResult.isErr()) {
      const { reason, status } = nonceResult.error;
      return err({
        reason,
        status,
        retryDelayMs: getRetryDelayMs(status)
      });
    }

    const keyInfo = yield* call(getKeyInfo);

    const fastLoginClient = createFastLoginClient(
      apiUrlPrefix,
      basePath,
      { nonce: nonceResult.value.nonce },
      keyInfo
    );
    const tokenResult = yield* call(fastLoginClient.fastLogin);

    if (tokenResult.isErr()) {
      const { reason, status } = tokenResult.error;
      // Only the nonce request backs off longer on 429
      return err({
        reason,
        status,
        retryDelayMs: RETRY_TIMEOUT_MS
      });
    }

    return ok(tokenResult.value.token);
  } catch (e) {
    return err({
      reason: unknownToString(e),
      retryDelayMs: RETRY_TIMEOUT_MS
    });
  }
}

function* doRefreshTokenSaga(
  action: ReturnType<typeof refreshSessionToken.request>
) {
  const { showIdentificationModalAtStartup, showLoader } = action.payload;

  if (showLoader) {
    yield* put(showRefreshTokenLoader());
  }

  // eslint-disable-next-line functional/no-let
  let attempts = 0;
  while (attempts < fastLoginMaxRetries) {
    // eslint-disable-next-line functional/immutable-data
    attempts++;
    const result = yield* attemptFastLoginSaga();

    if (result.isOk()) {
      yield* put(refreshSessionToken.success(result.value));
      // Reinit all backend clients to use the new token
      yield* put(
        startApplicationInitialization({
          handleSessionExpiration: true,
          showIdentificationModalAtStartup
        })
      );
      return;
    }

    const { reason, retryDelayMs, status } = result.error;
    yield* delay(retryDelayMs);

    if (status === SESSION_EXPIRED_STATUS) {
      yield* put(refreshSessionToken.failure(new Error(reason)));
      yield* put(sessionExpired());
      return;
    }
  }

  yield* put(refreshTokenTransientError());
}

export const testableTokenRefreshSaga = isDevEnv
  ? {
      askUserConfirmationAndIdentifySaga,
      handleRefreshSessionToken,
      doRefreshTokenSaga
    }
  : undefined;
