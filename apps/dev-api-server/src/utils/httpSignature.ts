import * as crypto from "crypto";
import * as A from "fp-ts/lib/Array";
import { pipe } from "fp-ts/lib/function";
import * as O from "fp-ts/lib/Option";
import * as T from "fp-ts/lib/Task";
import * as TE from "fp-ts/TaskEither";
import { httpbis, Verifier } from "http-message-signatures";
import * as jose from "jose";
import { parseDictionary, serializeDictionary } from "structured-headers";

export const verifyCustomContentChallenge = (
  signatureBase: string | undefined,
  signatureToVerify: string,
  publicKey: jose.JWK
) =>
  pipe(
    toPem(publicKey),
    TE.fold(
      _ => T.of(false),
      pemKey =>
        pipe(
          signatureBase,
          O.fromNullable,
          O.fold(
            () => T.of(false),
            signatureBase =>
              T.of(
                crypto
                  .createVerify("sha256")
                  .update(signatureBase)
                  .verify(
                    {
                      key: pemKey,
                      padding:
                        publicKey.kty === "RSA"
                          ? crypto.constants.RSA_PKCS1_PSS_PADDING
                          : undefined
                    },
                    signatureToVerify,
                    "base64"
                  )
              )
          )
        )
    )
  );

const toDigestAlgo = (jwk: jose.JWK) => (jwk.kty === "EC" ? "ES256" : "PS256");

// https://www.scottbrady91.com/jose/jwts-which-signing-algorithm-should-i-use
export const toPem = (jwk: jose.JWK) =>
  pipe(
    TE.tryCatch(
      () => jose.importJWK(jwk, toDigestAlgo(jwk)),
      e => new Error(String(e))
    ),
    TE.chain(publicKey =>
      TE.tryCatch(
        () => jose.exportSPKI(publicKey as jose.KeyLike),
        e => new Error(String(e))
      )
    ),
    TE.map(result => result.trim())
  );

export type SignatureBaseInfo = {
  signatureBase: string;
  signatureLabel: string;
};

export const getCustomContentSignatureBase = (
  signatureInput: string,
  challengeHex: string,
  headerName: string
): SignatureBaseInfo | undefined =>
  pipe(
    signatureInput.split(","),
    A.findFirst(value =>
      new RegExp(`^sig\\d+=\\("${headerName}"\\)`).test(value)
    ),
    O.fold(
      () => undefined,
      sigInput => ({
        signatureBase: `"${headerName}": ${challengeHex}\n"@signature-params": ${sigInput.replace(
          /^sig\d+=/,
          ""
        )}`,
        signatureLabel: pipe(
          sigInput.match(/^sig(\d+)/),
          O.fromNullable,
          O.fold(
            () => "",
            v => v[0]
          )
        )
      })
    )
  );

export const getCustomContentChallenge = (
  signatureLabel: string,
  signature: string
) =>
  pipe(
    signature,
    s => new RegExp(`${signatureLabel}=:(.+?):`).exec(s),
    O.fromNullable,
    O.map(match => match[1]),
    O.fold(
      () => "",
      result => result
    )
  );

export type SignatureAlgorithm = "ecdsa-p256-sha256" | "rsa-pss-sha256";

export const getSignatureInfo = (
  signatureBase: string
): O.Option<SignatureAlgorithm> =>
  pipe(
    signatureBase,
    s => new RegExp(`alg="(.+?)"`).exec(s),
    O.fromNullable,
    O.map(match => match[1])
  ) as O.Option<SignatureAlgorithm>;

export const isSignAlgorithmValid = (
  signAlghorithm: O.Option<SignatureAlgorithm>
) =>
  pipe(
    signAlghorithm,
    O.fold(
      () => false,
      v => v === "ecdsa-p256-sha256" || v === "rsa-pss-sha256"
    )
  );

const signatureVerifier =
  (publicKey: JsonWebKey): Verifier =>
  async (data, signature) =>
    await verifyCustomContentChallenge(
      data.toString("utf-8"),
      signature.toString("base64"),
      publicKey as jose.JWK
    )();

type VerifyFunctionWrapper = (publicKey: JsonWebKey) => Verifier;

export const signAlgorithmToVerifierMap: {
  [key: string]: {
    verify: VerifyFunctionWrapper;
  };
} = {
  ["rsa-pss-sha256"]: {
    verify: signatureVerifier
  },
  ["ecdsa-p256-sha256"]: {
    verify: signatureVerifier
  }
};

export type SignatureVerificationResult = {
  error?: string;
  verified: boolean;
};

export type VerifySignatureHeaderOptions = {
  // when provided and "content-digest" is a signed component, the header is
  // checked against the digest of the body
  body?: unknown;
  httpHeaders: Record<string, Array<string> | string | undefined>;
  method: string;
  // when omitted, every signature in the message must verify
  signatureKey?: string;
  url: string;
  verifier: { verify: Verifier };
};

const findHeaderName = (headers: Record<string, unknown>, name: string) =>
  Object.keys(headers).find(key => key.toLowerCase() === name);

const joinHeaderValue = (value: Array<string> | string) =>
  Array.isArray(value) ? value.join(", ") : value;

// The library verifies every signature in the message and accepts it if at least
// one is valid: keep only the selected signature so that the label is enforced
const keepSignature = (
  headers: Record<string, Array<string> | string>,
  label: string
): Record<string, Array<string> | string> | undefined => {
  const signatureName = findHeaderName(headers, "signature");
  const signatureInputName = findHeaderName(headers, "signature-input");
  if (signatureName === undefined || signatureInputName === undefined) {
    return undefined;
  }
  const signatures = parseDictionary(joinHeaderValue(headers[signatureName]));
  const signatureInputs = parseDictionary(
    joinHeaderValue(headers[signatureInputName])
  );
  const signature = signatures.get(label);
  const signatureInput = signatureInputs.get(label);
  if (signature === undefined || signatureInput === undefined) {
    return undefined;
  }
  return {
    ...headers,
    [signatureName]: serializeDictionary(new Map([[label, signature]])),
    [signatureInputName]: serializeDictionary(
      new Map([[label, signatureInput]])
    )
  };
};

const digestAlgorithms: Record<string, string> = {
  "sha-256": "sha256",
  "sha-512": "sha512"
};

const isContentDigestSigned = (
  headers: Record<string, Array<string> | string>,
  label?: string
) => {
  const signatureInputName = findHeaderName(headers, "signature-input");
  if (signatureInputName === undefined) {
    return false;
  }
  return [
    ...parseDictionary(joinHeaderValue(headers[signatureInputName]))
  ].some(([signatureLabel, signatureInput]) => {
    if (label !== undefined && signatureLabel !== label) {
      return false;
    }
    const components = signatureInput[0];
    return (
      Array.isArray(components) &&
      components.some(
        component =>
          Array.isArray(component) &&
          String(component[0]).toLowerCase() === "content-digest"
      )
    );
  });
};

// The body is serialized with JSON.stringify when it is not a string, since the
// dev server only has the parsed body, not the received bytes
const verifyContentDigest = (
  headers: Record<string, Array<string> | string>,
  body: unknown
): string | undefined => {
  const digestName = findHeaderName(headers, "content-digest");
  if (digestName === undefined) {
    return "Content-Digest header missing";
  }
  if (body === undefined || body === null) {
    return "ContentDigestMismatch";
  }
  const serializedBody = typeof body === "string" ? body : JSON.stringify(body);
  const supportedDigests = [
    ...parseDictionary(joinHeaderValue(headers[digestName])).entries()
  ].filter(([algorithm]) => Object.hasOwn(digestAlgorithms, algorithm));
  if (supportedDigests.length === 0) {
    return "Content-Digest algorithm not supported";
  }
  const mismatch = supportedDigests.some(([algorithm, [value]]) => {
    const expected = crypto
      .createHash(digestAlgorithms[algorithm])
      .update(serializedBody ?? "")
      .digest("base64");
    return (
      !(value instanceof ArrayBuffer) ||
      Buffer.from(value).toString("base64") !== expected
    );
  });
  return mismatch ? "ContentDigestMismatch" : undefined;
};

export const verifySignatureHeader = async ({
  verifier,
  url,
  method,
  httpHeaders,
  body,
  signatureKey
}: VerifySignatureHeaderOptions): Promise<SignatureVerificationResult> => {
  try {
    const allHeaders = Object.fromEntries(
      Object.entries(httpHeaders).filter(
        (entry): entry is [string, Array<string> | string] =>
          entry[1] !== undefined
      )
    );
    const headers =
      signatureKey === undefined
        ? allHeaders
        : keepSignature(allHeaders, signatureKey);
    if (headers === undefined) {
      return {
        verified: false,
        error: `Signature "${signatureKey}" not found`
      };
    }
    const verified = await httpbis.verifyMessage(
      {
        keyLookup: async () => ({ verify: verifier.verify }),
        // expiration is not enforced by the dev server
        tolerance: Number.POSITIVE_INFINITY,
        requiredParams: ["alg"],
        all: signatureKey === undefined
      },
      { method, url, headers }
    );
    if (verified !== true) {
      return { verified: false };
    }
    if (isContentDigestSigned(headers, signatureKey)) {
      const error = verifyContentDigest(headers, body);
      if (error !== undefined) {
        return { verified: false, error };
      }
    }
    return { verified: true };
  } catch (e) {
    return {
      verified: false,
      error: e instanceof Error ? e.message : String(e)
    };
  }
};
