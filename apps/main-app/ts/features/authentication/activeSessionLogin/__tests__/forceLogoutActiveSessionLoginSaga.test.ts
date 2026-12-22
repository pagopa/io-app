import { err, ok } from "neverthrow";
import { testSaga } from "redux-saga-test-plan";
import { getType } from "typesafe-actions";

import { apiUrlPrefix } from "../../../../config";
import { resetMixpanelSaga } from "../../../../sagas/mixpanel";
import { startApplicationInitialization } from "../../../../store/actions/application";
import * as error from "../../../../utils/errors";
import * as messagesAnalytics from "../../../messages/analytics";
import * as analytics from "../../common/analytics";
import { createAuthenticatedSessionManagerClient } from "../../common/api";
import { sessionCorrupted } from "../../common/store/actions";
import { sessionTokenSelector } from "../../common/store/selectors";
import { sessionManagerBasePathSelector } from "../../common/store/selectors/loginConfig";
import {
  logoutUserAfterActiveSessionLoginSaga,
  watchForceLogoutActiveSessionLogin
} from "../saga/forceLogoutActiveSessionLoginSaga";
import {
  logoutBeforeSessionCorrupted,
  setFinalizeLoggedOutUserWithDifferentCF,
  setLoggedOutUserWithDifferentCF
} from "../store/actions";
import { cieLoginFlowSelector } from "../store/selectors";

const sessionToken = "mock-session-token";
const basePath = "/api/auth/v2";

const setLoggedOutUserWithDifferentCFAction = setLoggedOutUserWithDifferentCF();
const logoutBeforeSessionCorruptedAction = logoutBeforeSessionCorrupted();

const mockSessionManagerClient = {
  getSessionState: jest.fn(),
  logout: jest.fn()
};

jest.mock("../../common/api", () => ({
  ...jest.requireActual("../../common/api"),
  createAuthenticatedSessionManagerClient: jest.fn(
    () => mockSessionManagerClient
  )
}));

jest.mock("../../../../utils/supportAssistance", () => ({
  resetAssistanceData: jest.fn()
}));

jest.mock("../../../lollipop/saga", () => ({
  // oxlint-disable-next-line require-yield
  *deleteCurrentLollipopKeyAndGenerateNewKeyTag() {
    return;
  }
}));

jest.mock("../../common/analytics", () => ({
  trackLogoutSuccess: jest.fn(),
  trackLogoutFailure: jest.fn()
}));

jest.mock("../../../messages/analytics", () => ({
  trackUndefinedBearerToken: jest.fn(),
  UndefinedBearerTokenPhase: {
    activeSessionLoginLogout: "activeSessionLoginLogout"
  }
}));

describe("logoutUserAfterActiveSessionLoginSaga", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("when sessionToken is missing", () => {
    it("should return early without doing anything", () => {
      testSaga(
        logoutUserAfterActiveSessionLoginSaga,
        logoutBeforeSessionCorruptedAction
      )
        .next()
        .select(sessionTokenSelector)
        .next(undefined) // No session token
        .select(cieLoginFlowSelector)
        .next("auth")
        .isDone();

      // Verify that trackUndefinedBearerToken was called
      expect(messagesAnalytics.trackUndefinedBearerToken).toHaveBeenCalledWith(
        messagesAnalytics.UndefinedBearerTokenPhase.activeSessionLoginLogout
      );
    });
  });

  describe("when logout API call succeeds (status 200)", () => {
    it("should track success and finalize session corrupted flow", () => {
      const successResponse = ok({});

      testSaga(
        logoutUserAfterActiveSessionLoginSaga,
        logoutBeforeSessionCorruptedAction
      )
        .next()
        .select(sessionTokenSelector)
        .next(sessionToken)
        .select(cieLoginFlowSelector)
        .next("reauth")
        .select(sessionManagerBasePathSelector)
        .next(basePath)
        .call(mockSessionManagerClient.logout)
        .next(successResponse) // Mock logout API success
        .put(sessionCorrupted())
        .next()
        .call(resetMixpanelSaga)
        .next()
        .put(startApplicationInitialization())
        .next()
        .isDone();

      expect(createAuthenticatedSessionManagerClient).toHaveBeenCalledWith(
        apiUrlPrefix,
        basePath,
        sessionToken
      );
      expect(analytics.trackLogoutSuccess).toHaveBeenCalledWith("reauth");
    });

    it("should track success and finalize different CF flow", () => {
      const successResponse = ok({});

      testSaga(
        logoutUserAfterActiveSessionLoginSaga,
        setLoggedOutUserWithDifferentCFAction
      )
        .next()
        .select(sessionTokenSelector)
        .next(sessionToken)
        .select(cieLoginFlowSelector)
        .next("reauth")
        .select(sessionManagerBasePathSelector)
        .next(basePath)
        .call(mockSessionManagerClient.logout)
        .next(successResponse) // Mock logout API success
        .put(setFinalizeLoggedOutUserWithDifferentCF())
        .next()
        .call(resetMixpanelSaga)
        .next()
        .isDone();

      expect(analytics.trackLogoutSuccess).toHaveBeenCalledWith("reauth");
    });
  });

  describe("when logout API call fails (status 500)", () => {
    const errorResponse = err({
      reason: "Unexpected HTTP status 500",
      status: 500
    });

    it("should track failure and finalize session corrupted flow", () => {
      testSaga(
        logoutUserAfterActiveSessionLoginSaga,
        logoutBeforeSessionCorruptedAction
      )
        .next()
        .select(sessionTokenSelector)
        .next(sessionToken)
        .select(cieLoginFlowSelector)
        .next("reauth")
        .select(sessionManagerBasePathSelector)
        .next(basePath)
        .call(mockSessionManagerClient.logout)
        .next(errorResponse) // Mock logout API error
        .put(sessionCorrupted())
        .next()
        .call(resetMixpanelSaga)
        .next()
        .put(startApplicationInitialization())
        .next()
        .isDone();

      expect(analytics.trackLogoutFailure).toHaveBeenCalledWith(
        new Error("Unexpected HTTP status 500"),
        "reauth"
      );
    });

    it("should track failure and finalize different CF flow", () => {
      testSaga(
        logoutUserAfterActiveSessionLoginSaga,
        setLoggedOutUserWithDifferentCFAction
      )
        .next()
        .select(sessionTokenSelector)
        .next(sessionToken)
        .select(cieLoginFlowSelector)
        .next("reauth")
        .select(sessionManagerBasePathSelector)
        .next(basePath)
        .call(mockSessionManagerClient.logout)
        .next(errorResponse) // Mock logout API error
        .put(setFinalizeLoggedOutUserWithDifferentCF())
        .next()
        .call(resetMixpanelSaga)
        .next()
        .isDone();

      expect(analytics.trackLogoutFailure).toHaveBeenCalledWith(
        new Error("Unexpected HTTP status 500"),
        "reauth"
      );
    });
  });

  describe("when logout API call returns an error result", () => {
    it("should track failure with the error reason and finalize flow", () => {
      const leftResponse = err({ reason: "Invalid request" });
      const expectedError = new Error("Invalid request");

      testSaga(
        logoutUserAfterActiveSessionLoginSaga,
        logoutBeforeSessionCorruptedAction
      )
        .next()
        .select(sessionTokenSelector)
        .next(sessionToken)
        .select(cieLoginFlowSelector)
        .next("reauth")
        .select(sessionManagerBasePathSelector)
        .next(basePath)
        .call(mockSessionManagerClient.logout)
        .next(leftResponse) // Mock validation error
        .put(sessionCorrupted())
        .next()
        .call(resetMixpanelSaga)
        .next()
        .put(startApplicationInitialization())
        .next()
        .isDone();

      expect(analytics.trackLogoutFailure).toHaveBeenCalledWith(
        expectedError,
        "reauth"
      );
    });
  });

  describe("when logout API call throws an exception", () => {
    it("should track failure with converted error and finalize flow", () => {
      const thrownError = new Error("Network error");
      const convertedError = new Error("Converted network error");

      jest
        .spyOn(error, "convertUnknownToError")
        .mockReturnValue(convertedError);

      testSaga(
        logoutUserAfterActiveSessionLoginSaga,
        logoutBeforeSessionCorruptedAction
      )
        .next()
        .select(sessionTokenSelector)
        .next(sessionToken)
        .select(cieLoginFlowSelector)
        .next("reauth")
        .select(sessionManagerBasePathSelector)
        .next(basePath)
        .call(mockSessionManagerClient.logout)
        .throw(thrownError) // Mock exception during API call
        .put(sessionCorrupted())
        .next()
        .call(resetMixpanelSaga)
        .next()
        .put(startApplicationInitialization())
        .next()
        .isDone();

      expect(analytics.trackLogoutFailure).toHaveBeenCalledWith(
        convertedError,
        "reauth"
      );
    });
  });
});

describe("watchForceLogoutActiveSessionLogin", () => {
  it("should watch for setLoggedOutUserWithDifferentCF and logoutBeforeSessionCorrupted actions", () => {
    testSaga(watchForceLogoutActiveSessionLogin)
      .next()
      .takeLatest(
        [
          getType(setLoggedOutUserWithDifferentCF),
          getType(logoutBeforeSessionCorrupted)
        ],
        logoutUserAfterActiveSessionLoginSaga
      )
      .next()
      .isDone();
  });
});
