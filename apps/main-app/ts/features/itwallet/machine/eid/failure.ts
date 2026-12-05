import { CryptoError } from "@io-app/expo-crypto";
import { type IntegrityError } from "@pagopa/io-react-native-integrity";
import { Errors, Trust } from "@pagopa/io-react-native-wallet";
import { z } from "zod";

import {
  isAnprPid404Failure,
  isAssertionGenerationError,
  isFederationError,
  isLocalIntegrityError,
  isMrtdTaxIdCodeMismatchFailure,
  isWebViewError
} from "../../common/utils/itwFailureUtils";
import { type WebViewError } from "../../identification/cie/utils/error";
import { type EidIssuanceEvents } from "./events";

const {
  isIssuerResponseError,
  isWalletProviderResponseError,
  WalletProviderResponseErrorCodes: Codes,
  IssuerResponseErrorCodes: IssuerCodes
} = Errors;

const mrtdAuthTimeoutReason = z.object({
  error: z.literal("invalid_request"),
  error_code: z.literal("expired_request"),
  error_description: z.literal("MRTD Validation nonce is expired")
});

export enum IssuanceFailureType {
  CIE_NOT_MATCHING_AUTHENTICATION_IDENTITY = "CIE_NOT_MATCHING_AUTHENTICATION_IDENTITY",
  CIE_NOT_REGISTERED = "CIE_NOT_REGISTERED",
  HARDWARE_KEY_INVALID = "HARDWARE_KEY_INVALID",
  ISSUER_GENERIC = "ISSUER_GENERIC",
  MRTD_AUTH_TIMEOUT = "MRTD_AUTH_TIMEOUT",
  MRTD_CHALLENGE_INIT_ERROR = "MRTD_CHALLENGE_INIT_ERROR",
  NOT_MATCHING_IDENTITY = "NOT_MATCHING_IDENTITY",
  PID_ANPR_CREDENTIAL_NOT_FOUND = "PID_ANPR_CREDENTIAL_NOT_FOUND",
  UNEXPECTED = "UNEXPECTED",
  UNSUPPORTED_DEVICE = "UNSUPPORTED_DEVICE",
  UNTRUSTED_ISS = "UNTRUSTED_ISS",
  WALLET_PROVIDER_GENERIC = "WALLET_PROVIDER_GENERIC",
  WALLET_REVOCATION_ERROR = "WALLET_REVOCATION_ERROR"
}

/*
 * Union type of failures with the reason properly typed.
 */
export type IssuanceFailure =
  TypedIssuanceFailures[keyof TypedIssuanceFailures];

/**
 * Type that maps known reasons with the corresponding failure, in order to
 * avoid unknowns as much as possible.
 */
type ReasonTypeByFailure = {
  [IssuanceFailureType.CIE_NOT_MATCHING_AUTHENTICATION_IDENTITY]: Errors.IssuerResponseError;
  [IssuanceFailureType.CIE_NOT_REGISTERED]: string;
  [IssuanceFailureType.HARDWARE_KEY_INVALID]: IntegrityError;
  [IssuanceFailureType.ISSUER_GENERIC]:
    | Error
    | Errors.IssuerResponseError
    | WebViewError;
  [IssuanceFailureType.MRTD_AUTH_TIMEOUT]: z.infer<
    typeof mrtdAuthTimeoutReason
  >;
  [IssuanceFailureType.MRTD_CHALLENGE_INIT_ERROR]: Errors.IssuerResponseError;
  [IssuanceFailureType.NOT_MATCHING_IDENTITY]: string;
  [IssuanceFailureType.PID_ANPR_CREDENTIAL_NOT_FOUND]: Errors.IssuerResponseError;
  [IssuanceFailureType.UNEXPECTED]: unknown;
  [IssuanceFailureType.UNSUPPORTED_DEVICE]:
    | CryptoError
    | Errors.WalletProviderResponseError
    | IntegrityError;
  [IssuanceFailureType.UNTRUSTED_ISS]: Trust.Errors.FederationError;
  [IssuanceFailureType.WALLET_PROVIDER_GENERIC]: Errors.WalletProviderResponseError;
  [IssuanceFailureType.WALLET_REVOCATION_ERROR]: unknown;
};

type TypedIssuanceFailures = {
  [K in IssuanceFailureType]: { reason: ReasonTypeByFailure[K]; type: K };
};

/**
 * Maps an event dispatched by the eID issuance machine to a failure object. If
 * the event is not an error event, a generic failure is returned.
 *
 * @param event - The event to map
 * @returns A failure object which can be used to fill the failure screen with
 *   the appropriate content
 */
export const mapEventToFailure = (
  event: EidIssuanceEvents
): IssuanceFailure => {
  if (!("error" in event)) {
    return {
      type: IssuanceFailureType.UNEXPECTED,
      reason: event
    };
  }

  const { error } = event;

  if (isAssertionGenerationError(error)) {
    return {
      type: IssuanceFailureType.HARDWARE_KEY_INVALID,
      reason: error
    };
  }

  if (
    isLocalIntegrityError(error) ||
    isWalletProviderResponseError(error, Codes.WalletInstanceIntegrityFailed)
  ) {
    return {
      type: IssuanceFailureType.UNSUPPORTED_DEVICE,
      reason: error
    };
  }

  if (
    isIssuerResponseError(error, IssuerCodes.MrtdChallengeInitRequestFailed)
  ) {
    return {
      type: IssuanceFailureType.MRTD_CHALLENGE_INIT_ERROR,
      reason: error
    };
  }

  if (isAnprPid404Failure(error)) {
    return {
      type: IssuanceFailureType.PID_ANPR_CREDENTIAL_NOT_FOUND,
      reason: error
    };
  }

  if (isMrtdTaxIdCodeMismatchFailure(error)) {
    return {
      type: IssuanceFailureType.CIE_NOT_MATCHING_AUTHENTICATION_IDENTITY,
      reason: error
    };
  }

  if (isIssuerResponseError(error)) {
    if (error.statusCode === 400) {
      const timeoutReason = mrtdAuthTimeoutReason.safeParse(error.reason);
      if (timeoutReason.success) {
        return {
          type: IssuanceFailureType.MRTD_AUTH_TIMEOUT,
          reason: timeoutReason.data
        };
      }
    }

    return {
      type: IssuanceFailureType.ISSUER_GENERIC,
      reason: error
    };
  }

  // A WebView error during the eID issuance can be attributed to the Issuer
  if (isWebViewError(error)) {
    return {
      type: IssuanceFailureType.ISSUER_GENERIC,
      reason: error
    };
  }

  if (isWalletProviderResponseError(error)) {
    return {
      type: IssuanceFailureType.WALLET_PROVIDER_GENERIC,
      reason: error
    };
  }

  if (isFederationError(error)) {
    return {
      type: IssuanceFailureType.UNTRUSTED_ISS,
      reason: error
    };
  }

  if (error instanceof Error && error.message === "CIE_NOT_REGISTERED") {
    return {
      type: IssuanceFailureType.CIE_NOT_REGISTERED,
      reason: error.message
    };
  }

  return {
    type: IssuanceFailureType.UNEXPECTED,
    reason: error
  };
};
