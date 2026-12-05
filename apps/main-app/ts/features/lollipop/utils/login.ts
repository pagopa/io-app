import { PublicKey } from "@io-app/expo-crypto";
import { getRedirects } from "@io-app/login-utils";
import { err, ok, Result, ResultAsync } from "neverthrow";
import pako from "pako";
import URLParse from "url-parse";
import { parseStringPromise, processors } from "xml2js";

import { regenerateEphemeralKey } from "..";
import { AppDispatch } from "../../../App";
import { trackLollipopIdpLoginFailure } from "../../../utils/analytics";
import { unknownToString } from "../../../utils/errors";
import { getLoginHeaders } from "../../authentication/common/utils";
import { LoginFailureOf } from "../../authentication/common/utils/loginFailure";
import { toBase64EncodedThumbprint } from "./crypto";

export const DEFAULT_LOLLIPOP_HASH_ALGORITHM_CLIENT = "SHA-256";
export const DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER = "sha256";

/**
 * Decodes the `SAMLRequest`, URL encoded and then base64 encoded and
 * compressed, into the original XML of the server.
 */
const decodeSamlRequest = (
  urlEncodedSamlRequest: string
): Result<string, string> =>
  Result.fromThrowable(
    // `inflateRaw` returns `undefined` instead of throwing on invalid data
    (): string | undefined =>
      pako.inflateRaw(
        new Uint8Array(
          Buffer.from(decodeURIComponent(urlEncodedSamlRequest), "base64")
        ),
        { to: "string" }
      ),
    () => "Unable to decode saml request"
  )().andThen(xml =>
    xml === undefined ? err("Unable to decode saml request") : ok(xml)
  );

/**
 * Verifies that the `SAMLRequest` is bound to the given Lollipop public key,
 * i.e. that its `AuthnRequest` ID is the thumbprint of the key.
 *
 * @param urlEncodedSamlRequest The `SAMLRequest` query parameter, URL encoded.
 * @param publicKey The Lollipop public key the request must be bound to.
 * @returns Why the request is not bound to the key, if it is not.
 */
export const verifySamlRequest = async (
  urlEncodedSamlRequest: string,
  publicKey: PublicKey
): Promise<Result<void, string>> => {
  const xmlResult = decodeSamlRequest(urlEncodedSamlRequest);
  if (xmlResult.isErr()) {
    return err(xmlResult.error);
  }

  // Parse the XML into a JS object. We strip XML namespace prefixes (e.g.,
  // 'samlp:' or 'saml2p:') from tag names to reliably access the
  // 'AuthnRequest', regardless of the namespace alias.
  const jsonResult = await ResultAsync.fromPromise(
    parseStringPromise(xmlResult.value, {
      tagNameProcessors: [processors.stripPrefix]
    }),
    () => "Unable to convert saml request from xml to json"
  );
  if (jsonResult.isErr()) {
    return err("Unable to convert saml request from xml to json");
  }

  // The ID parameter (which may not be there, as in an empty XML that parses
  // to `null`) is in the format {HashAlgorithmName}-{HashedPublicKey}
  const remoteThumbprint = jsonResult.value?.AuthnRequest?.$?.ID;
  if (!remoteThumbprint) {
    return err("Missing ID parameter in AuthnRequest");
  }

  // Hash the local public key, in the representation that the server
  // recognizes
  const thumbprintResult = Result.fromThrowable(
    () => toBase64EncodedThumbprint(publicKey),
    () => "Unable to compute local thumbprint"
  )();
  if (thumbprintResult.isErr()) {
    return err(thumbprintResult.error);
  }

  // Prepend the algorithm used to hash the key
  const localThumbprint = `${DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER}-${thumbprintResult.value}`;

  // If they do not match, the response cannot be trusted
  return localThumbprint === remoteThumbprint
    ? ok(undefined)
    : err("Mismatch between local and remote ID parameter content");
};

/** Callback version of `verifySamlRequest`. */
export const lollipopSamlVerify = async (
  urlEncodedSamlRequest: string,
  publicKey: PublicKey,
  onSuccess: () => void,
  onFailure: (reason: string) => void
) => {
  const verificationResult = await verifySamlRequest(
    urlEncodedSamlRequest,
    publicKey
  );
  if (verificationResult.isErr()) {
    onFailure(verificationResult.error);
    return;
  }
  onSuccess();
};

// TODO: remove together with the IO login flow
/**
 * Generates a new ephemeral key, then follows the native redirects and verifies
 * the SAML request bound to it.
 */
export const regenerateKeyGetRedirectsAndVerifySaml = async (
  loginUri: string,
  keyTag: string,
  isMixpanelEnabled: boolean | null,
  isFastLogin: boolean,
  dispatch: AppDispatch,
  idpId?: string,
  hashedFiscalCode?: string
): Promise<
  Result<
    string,
    LoginFailureOf<
      "assertionRefVerification" | "keyGeneration" | "nativeRedirects"
    >
  >
> => {
  const keyResult = await regenerateEphemeralKey(
    keyTag,
    isMixpanelEnabled,
    dispatch
  );

  if (keyResult.isErr()) {
    return err({
      kind: "keyGeneration",
      details: { description: keyResult.error },
      reason: "Unable to generate ephemeral public key"
    });
  }

  const publicKey = keyResult.value;
  const headers = getLoginHeaders(
    publicKey,
    DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER,
    isFastLogin,
    idpId,
    hashedFiscalCode
  );

  return followNativeRedirectsAndVerifySaml(loginUri, headers, publicKey);
};

/**
 * Follows the native redirects starting from the given URL and returns the last
 * redirect URL.
 *
 * @param url The URL to start following the redirects from.
 * @param headers Headers sent with the first request only.
 * @returns The last redirect URL, or a `nativeRedirects` failure.
 */
const getLastRedirect = async (
  url: string,
  headers: Record<string, string | undefined>
): Promise<Result<string, LoginFailureOf<"nativeRedirects">>> => {
  const redirectsResult = await ResultAsync.fromPromise(
    getRedirects(url, headers, "SAMLRequest"),
    unknownToString
  );

  if (redirectsResult.isErr()) {
    return err({
      kind: "nativeRedirects",
      details: { url },
      reason: redirectsResult.error
    });
  }

  const lastRedirect = redirectsResult.value?.at(-1);
  return lastRedirect
    ? ok(lastRedirect)
    : err({
        kind: "nativeRedirects",
        details: { url },
        reason: "Missing Redirects"
      });
};

/**
 * Follows the native redirects starting from the given URL and verifies the
 * SAML request.
 *
 * @param url The URL to start following the redirects from.
 * @param headers Headers sent with the first request only.
 * @param publicKey The lollipop public key the SAML request must be bound to.
 * @returns The verified `SAMLRequest` redirect URL, or a `nativeRedirects` or
 *   `lollipop` failure.
 */
export const followNativeRedirectsAndVerifySaml = async (
  url: string,
  headers: Record<string, string | undefined>,
  publicKey: PublicKey
): Promise<
  Result<string, LoginFailureOf<"assertionRefVerification" | "nativeRedirects">>
> => {
  const lastRedirectResult = await getLastRedirect(url, headers);

  if (lastRedirectResult.isErr()) {
    return err(lastRedirectResult.error);
  }

  const lastRedirectUrl = lastRedirectResult.value;
  const { SAMLRequest } = new URLParse(lastRedirectUrl, true).query;

  if (!SAMLRequest) {
    return err({
      kind: "nativeRedirects",
      details: { url: lastRedirectUrl },
      reason: "Missing SAMLRequest parameter in URL"
    });
  }

  const verificationResult = await verifySamlRequest(SAMLRequest, publicKey);

  if (verificationResult.isErr()) {
    trackLollipopIdpLoginFailure(verificationResult.error);
    return err({
      kind: "assertionRefVerification",
      details: { url: lastRedirectUrl },
      reason: verificationResult.error
    });
  }
  return ok(lastRedirectUrl);
};
