import { Errors } from "@pagopa/io-react-native-wallet";

import { IssuanceFailureType, mapEventToFailure } from "../failure";

describe("mapEventToFailure", () => {
  const expiredRequest = {
    error: "invalid_request",
    error_code: "expired_request",
    error_description: "MRTD Validation nonce is expired"
  };

  test.each([
    {
      name: "expired MRTD nonce",
      statusCode: 400,
      reason: expiredRequest,
      expectedType: IssuanceFailureType.MRTD_AUTH_TIMEOUT
    },
    {
      name: "an expired MRTD nonce with a different description",
      statusCode: 400,
      reason: { ...expiredRequest, error_description: "Nonce expired" },
      expectedType: IssuanceFailureType.MRTD_AUTH_TIMEOUT
    },
    {
      name: "a different invalid request",
      statusCode: 400,
      reason: { ...expiredRequest, error_code: "invalid_nonce" },
      expectedType: IssuanceFailureType.ISSUER_GENERIC
    },
    {
      name: "a different HTTP status",
      statusCode: 500,
      reason: expiredRequest,
      expectedType: IssuanceFailureType.ISSUER_GENERIC
    }
  ])("maps $name to $expectedType", ({ statusCode, reason, expectedType }) => {
    const error = new Errors.IssuerResponseError({
      message: "MRTD PoP verification failed",
      reason,
      statusCode
    });

    expect(
      mapEventToFailure({
        type: "xstate.error.actor.validateMrtdPoPChallenge",
        actorId: "validateMrtdPoPChallenge",
        error
      })
    ).toStrictEqual({
      type: expectedType,
      reason:
        expectedType === IssuanceFailureType.MRTD_AUTH_TIMEOUT ? reason : error
    });
  });

  it("maps MRTD tax id code mismatch errors to the dedicated failure", () => {
    const error = new Errors.IssuerResponseError({
      message: "MRTD PoP verification failed",
      reason: { error: "tax_id_code_mismatch" },
      statusCode: 400
    });

    expect(
      mapEventToFailure({
        type: "error",
        scope: "cie-mrtd-pop",
        error
      })
    ).toStrictEqual({
      type: IssuanceFailureType.CIE_NOT_MATCHING_AUTHENTICATION_IDENTITY,
      reason: error
    });
  });

  it("keeps mapping generic issuer errors to ISSUER_GENERIC", () => {
    const error = new Errors.IssuerResponseError({
      message: "Issuer failure",
      reason: { error: "issuer_error" },
      statusCode: 500
    });

    expect(
      mapEventToFailure({
        type: "error",
        scope: "cie-mrtd-pop",
        error
      })
    ).toStrictEqual({
      type: IssuanceFailureType.ISSUER_GENERIC,
      reason: error
    });
  });

  it("keeps mapping unknown errors to UNEXPECTED", () => {
    const error = new Error("Unexpected failure");

    expect(
      mapEventToFailure({
        type: "error",
        scope: "cie-mrtd-pop",
        error
      })
    ).toStrictEqual({
      type: IssuanceFailureType.UNEXPECTED,
      reason: error
    });
  });
});
