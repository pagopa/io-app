import { err, ok } from "neverthrow";
import { testSaga } from "redux-saga-test-plan";

import { handleSessionExpiredSaga } from "../../../fastLogin/saga/utils";
import { isFastLoginEnabledSelector } from "../../../fastLogin/store/selectors";
import { PublicSession } from "../../api/types";
import {
  checkCurrentSession,
  sessionExpired,
  sessionInformationLoadSuccess
} from "../../store/actions";
import { sessionInfoSelector } from "../../store/selectors";
import {
  checkSessionResult,
  testableCheckSession
} from "../watchCheckSessionSaga";

describe("checkSession", () => {
  const getSessionValidity = jest.fn();

  it("if response is 200 the session is valid", () => {
    const responseValue = {
      spidLevel: "https://www.spid.gov.it/SpidL2",
      walletToken: "ZXCVBNM098876543"
    };
    const responseOK = ok(responseValue);

    const fields = "(zendeskToken,walletToken,lollipopAssertionRef)";

    testSaga(testableCheckSession!, getSessionValidity, fields, false)
      .next()
      .call(getSessionValidity, { fields })
      .next(responseOK)
      .put(
        checkCurrentSession.success({
          isSessionValid: true
        })
      )
      .next()
      .select(sessionInfoSelector)
      .next()
      .put(sessionInformationLoadSuccess(responseValue as PublicSession))
      .next()
      .returns(200);
  });

  it("if response is 401 the session is invalid", () => {
    const responseUnauthorized = err({
      reason: "Unexpected HTTP status 401",
      status: 401
    });

    const fields = "(zendeskToken,walletToken,lollipopAssertionRef)";

    testSaga(testableCheckSession!, getSessionValidity, fields, false)
      .next()
      .call(getSessionValidity, { fields })
      .next(responseUnauthorized)
      .put(
        checkCurrentSession.success({
          isSessionValid: false
        })
      )
      .next()
      .returns(401);
  });

  it("if response is 500 the session is valid", () => {
    const response500 = err({
      reason: "Unexpected HTTP status 500",
      status: 500
    });

    const fields = undefined;

    testSaga(testableCheckSession!, getSessionValidity, fields, false)
      .next()
      .call(getSessionValidity, { fields })
      .next(response500)
      .put(
        checkCurrentSession.success({
          isSessionValid: true
        })
      )
      .next()
      .returns(500);
  });

  it("if response has an undocumented status throws an error", () => {
    const response429 = err({
      reason: "Unexpected HTTP status 429",
      status: 429
    });

    testSaga(testableCheckSession!, getSessionValidity, undefined, false)
      .next()
      .call(getSessionValidity, { fields: undefined })
      .next(response429)
      .put(checkCurrentSession.failure(new Error("Unexpected HTTP status 429")))
      .next()
      .returns(undefined);
  });

  it("if response is an error throws an error", () => {
    const responseLeft = err({ reason: "some error occurred" });

    const fields = "(zendeskToken,walletToken,lollipopAssertionRef)";

    testSaga(testableCheckSession!, getSessionValidity, fields, false)
      .next()
      .call(getSessionValidity, { fields })
      .next(responseLeft)
      .put(checkCurrentSession.failure(new Error("some error occurred")))
      .next()
      .isDone();
  });
});

describe("checkSessionResult", () => {
  it("if session is valid do nothing", () => {
    const sessionValidAction: ReturnType<typeof checkCurrentSession.success> = {
      type: "CHECK_CURRENT_SESSION_SUCCESS",
      payload: {
        isSessionValid: true
      }
    };
    testSaga(checkSessionResult, sessionValidAction).next().isDone();
  });

  it("if session is invalid call session expired", () => {
    const sessionInvalidAction: ReturnType<
      (typeof checkCurrentSession)["success"]
    > = {
      type: "CHECK_CURRENT_SESSION_SUCCESS",
      payload: {
        isSessionValid: false
      }
    };
    testSaga(checkSessionResult, sessionInvalidAction)
      .next()
      .call(handleSessionExpiredSaga);
    testSaga(handleSessionExpiredSaga)
      .next()
      .select(isFastLoginEnabledSelector)
      .next(false)
      .put(sessionExpired());
  });
});
