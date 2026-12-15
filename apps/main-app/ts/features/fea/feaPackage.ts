import { PublicKey } from "@io-app/expo-crypto";
import sha from "sha.js";
import URLParse from "url-parse";

import { getSignAlgorithm, toSignatureComponents } from "../lollipop";
import { constants } from "../lollipop/httpSignature/constants";
import {
  generateSignatureBase,
  toSignatureHeaderValue
} from "../lollipop/httpSignature/signature";
import { SignatureConfig } from "../lollipop/httpSignature/types/SignatureConfig";
import { Signer } from "../lollipop/httpSignature/types/Signer";

const FEA_HTTP_METHOD = "POST";
// Placeholder: the FEA backend endpoint is not available yet
export const FEA_ORIGINAL_URL = "https://api.io.pagopa.it/api/v1/fea/sign";
const FEA_DEFAULT_CONTENT_TYPE = "application/octet-stream";

export type FeaPackage = {
  /** Original body, untouched, as bytes */
  body: Uint8Array;
  /** Headers as the BE will receive them */
  headers: Record<string, string>;
};

export type FeaPackageInput = {
  body: Uint8Array;
  keyTag: string;
  nonce: string;
  publicKey: PublicKey;
  publicKeyThumbprint: string;
  signer: Signer;
};

/** Content-Digest header value (RFC 9530) of the raw bytes */
export const generateBytesDigestHeader = (body: Uint8Array): string =>
  constants.CONTENT_DIGEST_SHA256 +
  sha(constants.SHA_256).update(Buffer.from(body)).digest(constants.BASE64) +
  constants.COLON;

/**
 * Builds the LolliPoP signed package (body + headers) for an opaque body. The
 * content is never interpreted: the digest is computed on the raw bytes.
 */
export const buildFeaPackage = async ({
  body,
  keyTag,
  nonce,
  publicKey,
  publicKeyThumbprint,
  signer
}: FeaPackageInput): Promise<FeaPackage> => {
  const headers: Record<string, string> = {
    [constants.HEADERS.CONTENT_TYPE]: FEA_DEFAULT_CONTENT_TYPE,
    [constants.HEADERS.CONTENT_DIGEST]: generateBytesDigestHeader(body),
    [constants.X_PAGOPA_LOLLIPOP_METHOD]: FEA_HTTP_METHOD,
    [constants.X_PAGOPA_LOLLIPOP_ORIGINAL_URL]: FEA_ORIGINAL_URL
  };

  const config: SignatureConfig = {
    nonce,
    signAlgorithm: getSignAlgorithm(publicKey),
    signKeyId: publicKeyThumbprint,
    signKeyTag: keyTag,
    signatureComponents: toSignatureComponents(
      FEA_HTTP_METHOD,
      new URLParse(FEA_ORIGINAL_URL, true)
    ),
    signatureParams: [
      constants.HEADERS.CONTENT_DIGEST,
      constants.HEADERS.CONTENT_TYPE,
      constants.X_PAGOPA_LOLLIPOP_METHOD,
      constants.X_PAGOPA_LOLLIPOP_ORIGINAL_URL
    ]
  };

  const { signatureBase, signatureInput } = generateSignatureBase(
    headers,
    config
  );
  const signature = await signer.sign(signatureBase, keyTag);

  return {
    body,
    headers: {
      ...headers,
      "signature-input": signatureInput,
      signature: toSignatureHeaderValue(signature)
    }
  };
};
