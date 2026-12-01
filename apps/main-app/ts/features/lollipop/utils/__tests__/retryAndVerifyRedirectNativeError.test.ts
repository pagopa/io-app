import { PublicKey } from "@io-app/expo-crypto";
import { err } from "neverthrow";

import { AppDispatch } from "../../../../App";
import { toRedirectsFailureReason } from "../../../authentication/common/utils/loginFailure";
import { regenerateKeyGetRedirectsAndVerifySaml } from "../login";

const jwkPublicKey: PublicKey = {
  crv: "P-256",
  kty: "EC",
  x: "uao9Cd3ecm/nHVJP05C5AycOuRq9+W/kFGUgPRB2Xic=",
  y: "ExlJCRzL4crzq05EGcAl8b6stmjYeBTkCiiRziKPWaY="
};

const dispatch: AppDispatch = jest.fn();
jest.mock("../..", () => {
  const actualModule = jest.requireActual("../..");
  return {
    ...actualModule,
    regenerateEphemeralKey: jest
      .fn()
      .mockResolvedValue(
        jest.requireActual("neverthrow").ok(jwkPublicKey as PublicKey)
      )
  };
});
jest.mock("@io-app/login-utils", () => ({
  getRedirects: jest.fn().mockRejectedValue({
    message: JSON.stringify({
      userInfo: {
        Error: "fake network error",
        URL: "fake url",
        StatusCode: 409,
        Parameter: undefined
      }
    }),
    code: "NativeRedirectError"
  })
}));

describe("Lollipop regenerate key, get redirects and verification", () => {
  it('should fail with the native error code "409"', async () => {
    const result = await regenerateKeyGetRedirectsAndVerifySaml(
      "loginUri",
      "keyTag",
      false,
      false,
      dispatch
    );

    const expectedReason = JSON.stringify({
      message: JSON.stringify({
        userInfo: {
          Error: "fake network error",
          URL: "fake url",
          StatusCode: 409,
          Parameter: undefined
        }
      }),
      code: "NativeRedirectError"
    });

    expect(result).toEqual(
      err({
        kind: "nativeRedirects",
        details: { reason: expectedReason, url: "loginUri" }
      })
    );
    expect(result.isErr() && toRedirectsFailureReason(result.error)).toBe(
      expectedReason
    );
  });
});
