import {
  createCryptoContextFor,
  ItwVersion
} from "@pagopa/io-react-native-wallet";
import { isAfter } from "date-fns";

import { assert } from "../../../../utils/assert";
import { Env } from "./environment";
import { WIA_KEYTAG } from "./itwCryptoContextUtils";
import { getIoWallet } from "./itwIoWallet";
import { CredentialType } from "./itwMocksUtils";
import {
  CredentialBundle,
  CredentialFormat,
  CredentialMetadata,
  IssuerConfiguration
} from "./itwTypesUtils";

const fetchIssuerConfShared = createIssuerConfSharedFetch();

export const getCredentialStatusAssertion = async (
  { credential, metadata }: CredentialBundle,
  env: Env,
  itwVersion: ItwVersion
) => {
  const ioWallet = getIoWallet(itwVersion);

  assert(
    ioWallet.CredentialStatus.statusAssertion.isSupported,
    `Status assertion is not supported by IT-Wallet v${itwVersion}`
  );

  // Older eIDs may predate the PID provider's status assertion endpoint.
  // Never send a PID status request to the EAA provider used for other documents.
  const legacy = metadata.format === CredentialFormat.LEGACY_SD_JWT;
  const issuerConf =
    metadata.credentialType === CredentialType.PID &&
    (legacy || !metadata.issuerConf.status_assertion_endpoint)
      ? (
          await ioWallet.CredentialIssuance.evaluateIssuerTrust(
            env.WALLET_PID_PROVIDER_BASE_URL.value(itwVersion)
          )
        ).issuerConf
      : legacy
        ? await fetchIssuerConfShared(env, itwVersion)
        : metadata.issuerConf;

  const credentialCryptoContext = createCryptoContextFor(metadata.keyTag);
  const wiaCryptoContext = createCryptoContextFor(WIA_KEYTAG);

  const rawStatusAssertion =
    await ioWallet.CredentialStatus.statusAssertion.get(
      issuerConf,
      credential,
      metadata.format as CredentialFormat,
      { credentialCryptoContext, wiaCryptoContext }
    );

  const { parsedStatusAssertion } =
    await ioWallet.CredentialStatus.statusAssertion.verifyAndParse(
      issuerConf,
      rawStatusAssertion,
      credential,
      metadata.format as CredentialFormat
    );

  return {
    statusAssertion: rawStatusAssertion.statusAssertion,
    parsedStatusAssertion
  };
};

export const shouldRequestStatusAssertion = ({
  validity,
  jwt,
  spec_version
}: CredentialMetadata) => {
  // Skip status assertion check for expired JWTs to avoid credential_not_found errors with 0.7 credentials
  if (isAfter(new Date(), new Date(jwt.expiration))) {
    return false;
  }

  // Extra security check to ensure that a 1.3+ credential without `validity` does not request an assertion.
  // Under normal circumstances this should not happen because this function is not called when the current
  // IoWallet instance does not support status assertion.
  if (spec_version !== "1.0.0") {
    return false;
  }

  // When no status assertion is present, request a new one
  if (!validity) {
    return true;
  }

  if (validity.type !== "status_assertion") {
    return false;
  }

  switch (validity.status) {
    // We could not determine the status or the credential is invalid, try to request another assertion
    case "invalid":
    case "unknown":
      return true;
    // When the status assertion is expired request a new one
    case "valid":
      return isAfter(new Date(), new Date(validity.statusAssertion.exp * 1000));
    default:
      throw new Error("Unexpected credential status");
  }
};

/**
 * Create a shared promise to fetch the new Issuer Entity Configuration.
 * Multiple invocations of this function will reuse the same promise, avoiding
 * multiple HTTP calls for the same result.
 *
 * @param maxAge Time in seconds to share the promise, defaults to 24 hours
 * @returns The shared promise that resolves to the Issuer Configuration
 */
function createIssuerConfSharedFetch(maxAge = 86400) {
  // eslint-disable-next-line functional/no-let
  let sharedPromise: null | Promise<IssuerConfiguration> = null;
  // eslint-disable-next-line functional/no-let
  let timestamp = -1;

  return function getIssuerConf(env: Env, itwVersion: ItwVersion) {
    if (timestamp + maxAge * 1000 < Date.now() || !sharedPromise) {
      const ioWallet = getIoWallet(itwVersion);
      sharedPromise = ioWallet.CredentialIssuance.evaluateIssuerTrust(
        env.WALLET_EAA_PROVIDER_BASE_URL.value(itwVersion)
      ).then(res => res.issuerConf);
      timestamp = Date.now();
    }
    return sharedPromise;
  };
}
