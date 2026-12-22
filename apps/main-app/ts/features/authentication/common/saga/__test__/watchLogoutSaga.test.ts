import { err, ok } from "neverthrow";
import { testSaga } from "redux-saga-test-plan";
import { getType } from "typesafe-actions";

import { apiUrlPrefix } from "../../../../../config";
import { resetMixpanelSaga } from "../../../../../sagas/mixpanel";
import { startApplicationInitialization } from "../../../../../store/actions/application";
import { startupLoadSuccess } from "../../../../../store/actions/startup";
import { StartupStatusEnum } from "../../../../../store/reducers/startup";
import * as error from "../../../../../utils/errors";
import { createAuthenticatedSessionManagerClient } from "../../api";
import {
  logoutFailure,
  logoutRequest,
  logoutSuccess
} from "../../store/actions";
import { bareSessionTokenSelector } from "../../store/selectors";
import { sessionManagerBasePathSelector } from "../../store/selectors/loginConfig";
import { logoutSaga, watchLogoutSaga } from "../watchLogoutSaga";

const mockSessionManagerClient = {
  getSessionState: jest.fn(),
  logout: jest.fn()
};

jest.mock("../../api", () => ({
  ...jest.requireActual("../../api"),
  createAuthenticatedSessionManagerClient: jest.fn(
    () => mockSessionManagerClient
  )
}));

const sessionToken = "mock-session-token";
const basePath = "/api/auth/v1";

const logoutRequestAct = logoutRequest({ withApiCall: true });
const logoutSuccessAct = logoutSuccess();
const logoutFailureAct = logoutFailure({
  error: new Error()
});

jest.mock("../../../../../utils/supportAssistance", () => ({
  resetAssistanceData: jest.fn()
}));

jest.mock("../../../../lollipop/saga", () => ({
  // oxlint-disable-next-line require-yield
  *deleteCurrentLollipopKeyAndGenerateNewKeyTag() {
    return;
  },
  // oxlint-disable-next-line require-yield
  *getKeyInfo() {
    return;
  }
}));

describe("logoutSaga", () => {
  const baseAction = logoutRequest({ withApiCall: true });

  it("handles successful logout (status 200)", () => {
    testSaga(logoutSaga, baseAction)
      .next()
      .select(bareSessionTokenSelector)
      .next(sessionToken)
      .select(sessionManagerBasePathSelector)
      .next(basePath)
      .call(mockSessionManagerClient.logout)
      .next(ok({})) // Logout success
      .put(logoutSuccess())
      .next()
      .call(resetMixpanelSaga)
      .next()
      .put(startupLoadSuccess(StartupStatusEnum.NOT_AUTHENTICATED))
      .next()
      .put(startApplicationInitialization())
      .next()
      .isDone();

    expect(createAuthenticatedSessionManagerClient).toHaveBeenCalledWith(
      apiUrlPrefix,
      basePath,
      sessionToken
    );
  });

  it("handles logout with an error result", () => {
    const leftResponse = err({ reason: "Invalid" });
    const expectedError = new Error("Invalid");

    testSaga(logoutSaga, baseAction)
      .next()
      .select(bareSessionTokenSelector)
      .next(sessionToken)
      .select(sessionManagerBasePathSelector)
      .next(basePath)
      .call(mockSessionManagerClient.logout)
      .next(leftResponse)
      .put(logoutFailure({ error: expectedError }))
      .next()
      .call(resetMixpanelSaga)
      .next()
      .put(startupLoadSuccess(StartupStatusEnum.NOT_AUTHENTICATED))
      .next()
      .put(startApplicationInitialization())
      .next()
      .isDone();
  });

  it("handles logout with exception", () => {
    const thrownError = new Error("Unexpected error");
    jest.spyOn(error, "convertUnknownToError").mockReturnValue(thrownError);

    testSaga(logoutSaga, baseAction)
      .next()
      .select(bareSessionTokenSelector)
      .next(sessionToken)
      .select(sessionManagerBasePathSelector)
      .next(basePath)
      .call(mockSessionManagerClient.logout)
      .throw(thrownError)
      .put(logoutFailure({ error: thrownError }))
      .next()
      .call(resetMixpanelSaga)
      .next()
      .put(startupLoadSuccess(StartupStatusEnum.NOT_AUTHENTICATED))
      .next()
      .put(startApplicationInitialization())
      .next()
      .isDone();
  });

  it("handles logout withApiCall: false", () => {
    const action = logoutRequest({ withApiCall: false });

    testSaga(logoutSaga, action)
      .next()
      .select(bareSessionTokenSelector)
      .next(sessionToken)
      .select(sessionManagerBasePathSelector)
      .next(basePath)
      .put(logoutSuccess())
      .next()
      .call(resetMixpanelSaga)
      .next()
      .put(startupLoadSuccess(StartupStatusEnum.NOT_AUTHENTICATED))
      .next()
      .put(startApplicationInitialization())
      .next()
      .isDone();
  });
});

describe("watchLogoutSaga", () => {
  it("should execute the normal logout flow cancelling the saga", () => {
    testSaga(watchLogoutSaga)
      .next()
      .takeLatest(getType(logoutRequest), logoutSaga)
      .next(logoutSuccessAct)
      .isDone();
  });

  it("should execute a failed logout flow cancelling the saga", () => {
    testSaga(watchLogoutSaga)
      .next()
      .takeLatest(getType(logoutRequest), logoutSaga)
      .next(logoutRequestAct)
      .next(logoutFailureAct)
      .isDone();
  });
});
