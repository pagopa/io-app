import { err, ok } from "neverthrow";
import { testSaga } from "redux-saga-test-plan";
import { call, put, takeLatest } from "typed-redux-saga/macro";

import { apiUrlPrefix, fastLoginMaxRetries } from "../../../../../config";
import NavigationService from "../../../../../navigation/NavigationService";
import ROUTES from "../../../../../navigation/routes";
import { startApplicationInitialization } from "../../../../../store/actions/application";
import { getPin } from "../../../../../utils/keychain";
import { dismissSupport } from "../../../../../utils/supportAssistance";
import {
  identificationFailure,
  identificationRequest,
  identificationSuccess
} from "../../../../identification/store/actions";
import { getKeyInfo } from "../../../../lollipop/saga";
import { MESSAGES_ROUTES } from "../../../../messages/navigation/routes";
import { logoutRequest, sessionExpired } from "../../../common/store/actions";
import {
  SESSION_MANAGER_BASE_PATHS,
  sessionManagerBasePathSelector
} from "../../../common/store/selectors/loginConfig";
import { createFastLoginClient, createNonceClient } from "../../api";
import {
  askUserToRefreshSessionToken,
  refreshSessionToken,
  refreshTokenNoPinError,
  refreshTokenTransientError,
  testable
} from "../../store/actions/tokenRefreshActions";
import {
  testableTokenRefreshSaga,
  watchTokenRefreshSaga
} from "../tokenRefreshSaga";

const mockClient = {
  generateNonce: jest.fn(),
  fastLogin: jest.fn()
};

jest.mock("../../api", () => ({
  createFastLoginClient: jest.fn(() => mockClient),
  createNonceClient: jest.fn(() => mockClient)
}));

jest.mock("../../../../../navigation/NavigationService", () => ({
  navigate: jest.fn()
}));

jest.mock("../../../../../utils/keychain", () => ({
  getPin: jest.fn()
}));

jest.mock("../../../../../utils/supportAssistance", () => ({
  dismissSupport: jest.fn()
}));

describe("tokenRefreshSaga", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  if (!testableTokenRefreshSaga) {
    throw new Error(
      "handleApplicationInitialized is not available in test environment"
    );
  }
  const askUserConfirmationAndIdentifySaga =
    testableTokenRefreshSaga.askUserConfirmationAndIdentifySaga;
  const handleRefreshSessionToken =
    testableTokenRefreshSaga.handleRefreshSessionToken;
  const doRefreshTokenSaga = testableTokenRefreshSaga.doRefreshTokenSaga;

  if (!testable?.types.RefreshSessionTokenRequestPayload) {
    throw new Error(
      "RefreshSessionTokenRequestPayload is not available in test environment"
    );
  }
  type RefreshSessionTokenRequestPayload = NonNullable<
    typeof testable
  >["types"]["RefreshSessionTokenRequestPayload"];

  it("should watch refreshSessionToken.request with takeLatest", () => {
    const gen = watchTokenRefreshSaga();
    expect(gen.next().value).toEqual(
      takeLatest(refreshSessionToken.request, handleRefreshSessionToken)
    );
  });

  describe("handleRefreshSessionToken", () => {
    const createAction = (
      withUserInteraction: RefreshSessionTokenRequestPayload
    ) => refreshSessionToken.request(withUserInteraction);

    it("should dispatch refreshTokenNoPinError if pin is missing and interaction is true", () => {
      const action = createAction({
        withUserInteraction: true,
        showIdentificationModalAtStartup: false,
        showLoader: false
      });
      const gen = handleRefreshSessionToken(action);
      expect(gen.next().value).toEqual(call(dismissSupport));
      expect(gen.next(null).value).toEqual(call(getPin));
      expect(gen.next(undefined).value).toEqual(put(refreshTokenNoPinError()));
      expect(gen.next().done).toBe(true);
    });

    it("should dispatch logoutRequest if pin is missing and interaction is false", () => {
      const action = createAction({
        withUserInteraction: false,
        showIdentificationModalAtStartup: false,
        showLoader: false
      });

      const gen = handleRefreshSessionToken(action);

      expect(gen.next().value).toEqual(call(dismissSupport));
      expect(gen.next(null).value).toEqual(call(getPin));
      expect(gen.next(undefined).value).toEqual(
        put(logoutRequest({ withApiCall: false }))
      );
      expect(gen.next().done).toBe(true);
    });

    const anInteractiveAction = () =>
      createAction({
        withUserInteraction: true,
        showIdentificationModalAtStartup: false,
        showLoader: false
      });

    const startInteractiveRefresh = (action: ReturnType<typeof createAction>) =>
      testSaga(handleRefreshSessionToken, action)
        .next()
        .call(dismissSupport)
        .next()
        .call(getPin)
        .next("mocked-pin")
        .call(askUserConfirmationAndIdentifySaga);

    it("should refresh the token when the user confirms and is identified", () => {
      const action = anInteractiveAction();
      startInteractiveRefresh(action)
        .next(true)
        .call(doRefreshTokenSaga, action)
        .next()
        .isDone();
    });

    it("should not refresh the token when the user refuses or is not identified", () => {
      startInteractiveRefresh(anInteractiveAction()).next(false).isDone();
    });

    it("should call doRefreshTokenSaga directly if withUserInteraction is false and pin is present", () => {
      (getPin as jest.Mock).mockReturnValue("mocked-pin");

      const action = createAction({
        withUserInteraction: false,
        showIdentificationModalAtStartup: true,
        showLoader: true
      });

      const gen = handleRefreshSessionToken(action);

      expect(gen.next().value).toEqual(call(dismissSupport));
      expect(gen.next(null).value).toEqual(call(getPin));
      expect(gen.next("mocked-pin").value).toEqual(
        call(doRefreshTokenSaga, action)
      );
    });
  });

  describe("askUserConfirmationAndIdentifySaga", () => {
    test.each([
      {
        identificationResult: identificationSuccess({ isBiometric: true }),
        expected: true
      },
      { identificationResult: identificationFailure(), expected: false }
    ])(
      "should identify the user after confirmation and return $expected",
      ({ identificationResult, expected }) => {
        testSaga(askUserConfirmationAndIdentifySaga)
          .next()
          .put(askUserToRefreshSessionToken.request())
          .next()
          .take(askUserToRefreshSessionToken.success)
          .next(askUserToRefreshSessionToken.success("yes"))
          .put(identificationRequest())
          .next()
          .take([identificationSuccess, identificationFailure])
          .next(identificationResult)
          .returns(expected);
      }
    );

    it("should lock the app and return false when the user refuses", () => {
      testSaga(askUserConfirmationAndIdentifySaga)
        .next()
        .put(askUserToRefreshSessionToken.request())
        .next()
        .take(askUserToRefreshSessionToken.success)
        .next(askUserToRefreshSessionToken.success("no"))
        .call(NavigationService.navigate, ROUTES.MAIN, {
          screen: MESSAGES_ROUTES.MESSAGES_HOME
        })
        .next()
        .put(identificationRequest())
        .next()
        .returns(false);
    });
  });

  describe("doRefreshTokenSaga", () => {
    const createAction = (
      payload: RefreshSessionTokenRequestPayload = {
        withUserInteraction: false,
        showIdentificationModalAtStartup: false,
        showLoader: false
      }
    ) => refreshSessionToken.request(payload);

    const aKeyInfo = { keyTag: "keyTag" };
    const aNonce = "fake-nonce";
    const v1BasePath = SESSION_MANAGER_BASE_PATHS.V1;

    test.each(Object.values(SESSION_MANAGER_BASE_PATHS))(
      "should refresh the token with a nonce and a fast login on base path %s",
      basePath => {
        testSaga(doRefreshTokenSaga, createAction())
          .next()
          .select(sessionManagerBasePathSelector)
          .next(basePath)
          .call(mockClient.generateNonce)
          .next(ok({ nonce: aNonce }))
          .call(getKeyInfo)
          .next(aKeyInfo)
          .call(mockClient.fastLogin)
          .next(ok({ token: "new-token" }))
          .put(refreshSessionToken.success("new-token"))
          .next()
          .put(
            startApplicationInitialization({
              handleSessionExpiration: true,
              showIdentificationModalAtStartup: false
            })
          )
          .next()
          .isDone();
        expect(createNonceClient).toHaveBeenCalledWith(apiUrlPrefix, basePath);
        expect(createFastLoginClient).toHaveBeenCalledWith(
          apiUrlPrefix,
          basePath,
          { nonce: aNonce },
          aKeyInfo
        );
      }
    );

    it("should read the base path again on every attempt", () => {
      testSaga(doRefreshTokenSaga, createAction())
        .next()
        .select(sessionManagerBasePathSelector)
        .next(v1BasePath)
        .call(mockClient.generateNonce)
        .next(err({ reason: "Network request failed" }))
        .delay(1000)
        .next()
        .select(sessionManagerBasePathSelector)
        .next(SESSION_MANAGER_BASE_PATHS.V2)
        .call(mockClient.generateNonce);
      expect(createNonceClient).toHaveBeenLastCalledWith(
        apiUrlPrefix,
        SESSION_MANAGER_BASE_PATHS.V2
      );
    });

    test.each([
      {
        name: "a longer delay on 429",
        nonceResult: err({ reason: "Unexpected HTTP status 429", status: 429 }),
        expectedDelay: 3000
      },
      {
        name: "the default delay on transport errors",
        nonceResult: err({ reason: "Network request failed" }),
        expectedDelay: 1000
      },
      {
        name: "the default delay on 500",
        nonceResult: err({ reason: "Unexpected HTTP status 500", status: 500 }),
        expectedDelay: 1000
      }
    ])(
      "should retry the nonce request after $name",
      ({ nonceResult, expectedDelay }) => {
        testSaga(doRefreshTokenSaga, createAction())
          .next()
          .select(sessionManagerBasePathSelector)
          .next(v1BasePath)
          .call(mockClient.generateNonce)
          .next(nonceResult)
          .delay(expectedDelay)
          .next()
          .select(sessionManagerBasePathSelector)
          .next(v1BasePath)
          .call(mockClient.generateNonce);
      }
    );

    test.each([
      {
        name: "429",
        tokenResult: err({ reason: "Unexpected HTTP status 429", status: 429 })
      },
      {
        name: "a non-200 status",
        tokenResult: err({ reason: "Unexpected HTTP status 500", status: 500 })
      }
    ])(
      "should retry after the default delay when fast-login fails with $name",
      ({ tokenResult }) => {
        testSaga(doRefreshTokenSaga, createAction())
          .next()
          .select(sessionManagerBasePathSelector)
          .next(v1BasePath)
          .call(mockClient.generateNonce)
          .next(ok({ nonce: aNonce }))
          .call(getKeyInfo)
          .next(aKeyInfo)
          .next(tokenResult)
          .delay(1000)
          .next()
          .select(sessionManagerBasePathSelector)
          .next(v1BasePath)
          .call(mockClient.generateNonce);
      }
    );

    it("should retry after the default delay when an attempt throws", () => {
      testSaga(doRefreshTokenSaga, createAction())
        .next()
        .select(sessionManagerBasePathSelector)
        .next(v1BasePath)
        .call(mockClient.generateNonce)
        .throw(new Error("unexpected"))
        .delay(1000)
        .next()
        .select(sessionManagerBasePathSelector)
        .next(v1BasePath)
        .call(mockClient.generateNonce);
    });

    it("should dispatch a transient error after the last failed attempt, waiting the delay first", () => {
      const saga = testSaga(doRefreshTokenSaga, createAction()).next();

      const afterLastDelay = Array.from({ length: fastLoginMaxRetries }).reduce<
        typeof saga
      >(
        current =>
          current
            .select(sessionManagerBasePathSelector)
            .next(v1BasePath)
            .call(mockClient.generateNonce)
            .next(err({ reason: "Network request failed" }))
            .delay(1000)
            .next(),
        saga
      );

      afterLastDelay.put(refreshTokenTransientError()).next().isDone();
    });

    it("should handle session-expired response (403)", () => {
      testSaga(doRefreshTokenSaga, createAction())
        .next()
        .next(v1BasePath)
        .next(ok({ nonce: aNonce }))
        .call(getKeyInfo)
        .next(aKeyInfo)
        .next(err({ reason: "Unexpected HTTP status 403", status: 403 }))
        .delay(1000)
        .next()
        .put(
          refreshSessionToken.failure(new Error("Unexpected HTTP status 403"))
        )
        .next()
        .put(sessionExpired())
        .next()
        .isDone();
    });
  });
});
