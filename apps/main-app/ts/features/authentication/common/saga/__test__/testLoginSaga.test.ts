import { PublicKey } from "@io-app/expo-crypto";
import { err, ok } from "neverthrow";
import { testSaga } from "redux-saga-test-plan";

import { apiUrlPrefix } from "../../../../../config";
import { ephemeralPublicKeySelector } from "../../../../lollipop/store/reducers/lollipop";
import { DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER } from "../../../../lollipop/utils/login";
import {
  isActiveSessionFastLoginEnabledSelector,
  isActiveSessionLoginSelector
} from "../../../activeSessionLogin/store/selectors";
import { isFastLoginEnabledSelector } from "../../../fastLogin/store/selectors";
import { createPublicSessionManagerClient } from "../../api";
import { PasswordLogin } from "../../api/types";
import {
  loginFailure,
  loginSuccess,
  testLoginRequest
} from "../../store/actions";
import {
  SESSION_MANAGER_BASE_PATHS,
  sessionManagerBasePathSelector
} from "../../store/selectors/loginConfig";
import { getLoginHeaders } from "../../utils";
import { handleTestLogin } from "../testLoginSaga";

const mockClient = { testLogin: jest.fn() };

jest.mock("../../api", () => ({
  ...jest.requireActual("../../api"),
  createPublicSessionManagerClient: jest.fn(() => mockClient)
}));

const mockPayload = {
  username: "ABCDEF12G34H567I",
  password: "secret"
} as PasswordLogin;

const mockPublicKey = {
  kty: "RSA",
  alg: "RS256",
  n: "someModulus",
  e: "someExponent"
} satisfies PublicKey;

const mockToken = "mock-token";

const action = testLoginRequest(mockPayload);

const successResult = ok({ token: mockToken });

const startSaga = (
  publicKey: PublicKey | undefined = undefined,
  basePath: string = SESSION_MANAGER_BASE_PATHS.V1
) =>
  testSaga(handleTestLogin, action)
    .next()
    .select(isFastLoginEnabledSelector)
    .next(true)
    .select(ephemeralPublicKeySelector)
    .next(publicKey)
    .select(isActiveSessionFastLoginEnabledSelector)
    .next(false)
    .select(isActiveSessionLoginSelector)
    .next(false)
    .select(sessionManagerBasePathSelector)
    .next(basePath);

describe("handleTestLogin saga", () => {
  test.each(Object.values(SESSION_MANAGER_BASE_PATHS))(
    "should call test-login with base path %s and dispatch loginSuccess",
    basePath => {
      startSaga(undefined, basePath)
        .call(mockClient.testLogin, {
          body: mockPayload,
          headers: undefined
        })
        .next(successResult)
        .put(
          loginSuccess({
            token: mockToken,
            idp: "test",
            isOneIdentityLogin: false
          })
        )
        .next()
        .isDone();
      expect(createPublicSessionManagerClient).toHaveBeenLastCalledWith(
        apiUrlPrefix,
        basePath
      );
    }
  );

  it("should send the lollipop login headers when a public key is present", () => {
    startSaga(mockPublicKey)
      .call(mockClient.testLogin, {
        body: mockPayload,
        headers: getLoginHeaders(
          mockPublicKey,
          DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER,
          true,
          "spid"
        )
      })
      .next(successResult)
      .put(
        loginSuccess({
          token: mockToken,
          idp: "test",
          isOneIdentityLogin: false
        })
      )
      .next()
      .isDone();
  });

  it("should dispatch loginFailure with the error reason", () => {
    const reason = "Unexpected HTTP status 403";
    startSaga()
      .next(err({ reason, status: 403 }))
      .put(
        loginFailure({
          error: new Error(reason),
          idp: "test"
        })
      )
      .next()
      .isDone();
  });

  it("should dispatch loginFailure on thrown error", () => {
    const error = new Error("oops");
    startSaga()
      .throw(error)
      .put(
        loginFailure({
          error,
          idp: "test"
        })
      )
      .next()
      .isDone();
  });
});
