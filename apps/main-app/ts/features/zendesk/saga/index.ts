import { Millisecond } from "@pagopa/ts-commons/lib/units";
// watch for all actions regarding Zendesk
import { call, put, select, takeLatest } from "typed-redux-saga/macro";

import { ContentClient } from "../../../api/content";
import { checkSession } from "../../../features/authentication/common/saga/watchCheckSessionSaga";
import { dismissSupport } from "../../../utils/supportAssistance";
import { startTimer } from "../../../utils/timer";
import { AuthenticatedSessionManagerClient } from "../../authentication/common/api";
import { sessionInformationLoadSuccess } from "../../authentication/common/store/actions";
import { sessionInfoSelector } from "../../authentication/common/store/selectors";
import { withRefreshResultApiCall } from "../../authentication/fastLogin/saga/utils";
import { isFastLoginEnabledSelector } from "../../authentication/fastLogin/store/selectors";
import { identificationRequest } from "../../identification/store/actions";
import {
  getZendeskConfig,
  getZendeskPaymentConfig,
  getZendeskToken,
  zendeskPollingIteration,
  zendeskRequestTicketNumber,
  zendeskStartPolling,
  zendeskSupportCompleted,
  zendeskSupportStart
} from "../store/actions";
import { zendeskGetSessionPollingRunningSelector } from "../store/reducers";
import {
  formatRequestedTokenString,
  getOnlyNotAlreadyExistentValues
} from "../utils";
import { isDevEnv } from "./../../../utils/environment";
import { handleGetZendeskConfig } from "./networking/handleGetZendeskConfig";
import { handleGetZendeskPaymentConfig } from "./networking/handleGetZendeskPaymentConfig";
import { handleHasOpenedTickets } from "./networking/handleHasOpenedTickets";
import { zendeskSupport } from "./orchestration";

const ZENDESK_GET_SESSION_POLLING_INTERVAL = ((isDevEnv ? 10 : 60) *
  1000) as Millisecond;

export function* watchGetZendeskTokenSaga(
  getSession: AuthenticatedSessionManagerClient["getSessionState"]
) {
  yield* takeLatest(getZendeskToken.request, getZendeskTokenSaga, getSession);
}

export function* watchZendeskGetSessionSaga(
  getSession: AuthenticatedSessionManagerClient["getSessionState"]
) {
  const isFastLoginEnabled = yield* select(isFastLoginEnabledSelector);
  if (isFastLoginEnabled) {
    // `zendeskSupportCompleted` identifies that
    // the user has successfully completed the zendesk ticket request
    yield* takeLatest(
      zendeskSupportCompleted,
      zendeskGetSessionPollingLoop,
      getSession
    );
  }
}

export function* watchZendeskSupportSaga() {
  const contentClient = ContentClient();
  // start zendesk support management
  yield* takeLatest(zendeskSupportStart, zendeskSupport);

  yield* takeLatest(
    getZendeskConfig.request,
    handleGetZendeskConfig,
    contentClient.getZendeskConfig
  );

  yield* takeLatest(
    getZendeskPaymentConfig.request,
    handleGetZendeskPaymentConfig,
    contentClient.getZendeskPaymentConfig
  );

  yield* takeLatest(zendeskRequestTicketNumber.request, handleHasOpenedTickets);
  // close the Zendesk support UI when the identification is requested
  // this is due since there is a modal clash (iOS only) see https://pagopa.atlassian.net/browse/IABT-1348?filter=10121
  yield* takeLatest(identificationRequest, () => {
    dismissSupport();
  });
}
/**
 * @param getSession Is the API call to get the session tokens. The goal of this
 *   saga is to take Zendesk token from the BE in order to properly report to
 *   support.
 */
function* getZendeskTokenSaga(
  getSession: AuthenticatedSessionManagerClient["getSessionState"]
) {
  try {
    // Define the fields needed for the token request, in this case, the needed field is only 'zendeskToken'
    const fields = formatRequestedTokenString(false, ["zendeskToken"]);
    const isFastLogin = yield* select(isFastLoginEnabledSelector);

    const result = yield* withRefreshResultApiCall(
      getSession({ fields }),
      getZendeskToken.request()
    );

    if (result.isOk()) {
      yield* put(getZendeskToken.success());
      const currentSessionInfo = yield* select(sessionInfoSelector);
      yield* put(
        sessionInformationLoadSuccess(
          getOnlyNotAlreadyExistentValues(result.value, currentSessionInfo)
        )
      );
      return;
    }
    // With fast login, a 401 is handled by the token refresh
    if (!isFastLogin || result.error.status !== 401) {
      yield* put(getZendeskToken.failure());
    }
  } catch {
    yield* put(getZendeskToken.failure());
  }
}

function* zendeskGetSessionPollingLoop(
  getSession: AuthenticatedSessionManagerClient["getSessionState"]
) {
  // eslint-disable-next-line functional/no-let
  let zendeskPollingIsRunning = true;
  yield* put(zendeskStartPolling());
  while (zendeskPollingIsRunning) {
    yield* put(zendeskPollingIteration());
    // We start waiting to avoid action dispatching sync issues
    yield* call(startTimer, ZENDESK_GET_SESSION_POLLING_INTERVAL);
    // check if the current session is still valid
    const checkSessionResponse = yield* call(
      checkSession,
      getSession,
      formatRequestedTokenString(),
      true
    );
    if (checkSessionResponse === 401) {
      break;
    }
    zendeskPollingIsRunning = yield* select(
      zendeskGetSessionPollingRunningSelector
    );
  }
}
