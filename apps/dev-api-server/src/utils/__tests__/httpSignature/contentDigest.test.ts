import * as crypto from "crypto";
import { httpbis } from "http-message-signatures";
import * as jose from "jose";

import {
  signAlgorithmToVerifierMap,
  verifySignatureHeader
} from "../../httpSignature";

const { privateKey, publicKey } = crypto.generateKeyPairSync("ec", {
  namedCurve: "P-256"
});
const publicJwk = publicKey.export({ format: "jwk" }) as jose.JWK;

const URL = "https://example.com/api/test";
const BODY = { message: "hello", nested: { a: 1 } };

const digestOf = (body: string, algorithm: "sha256" | "sha512") =>
  `${algorithm === "sha256" ? "sha-256" : "sha-512"}=:${crypto
    .createHash(algorithm)
    .update(body)
    .digest("base64")}:`;

const signedHeaders = async (
  contentDigest: string,
  params = ["created", "keyid", "alg"]
) => {
  const signed = await httpbis.signMessage(
    {
      name: "sig1",
      fields: ["content-digest", "x-pagopa-lollipop-original-method"],
      params,
      key: {
        id: "key-id",
        alg: "ecdsa-p256-sha256",
        sign: async data =>
          crypto.createSign("sha256").update(data).sign(privateKey)
      }
    },
    {
      method: "POST",
      url: URL,
      headers: {
        "content-digest": contentDigest,
        "x-pagopa-lollipop-original-method": "POST"
      }
    }
  );
  return signed.headers;
};

const verify = (
  httpHeaders: Record<string, Array<string> | string>,
  body: unknown
) =>
  verifySignatureHeader({
    verifier: {
      verify: signAlgorithmToVerifierMap["ecdsa-p256-sha256"].verify(
        publicJwk as JsonWebKey
      )
    },
    url: URL,
    method: "POST",
    httpHeaders,
    body
  });

describe("verifySignatureHeader content-digest", () => {
  it.each(["sha256", "sha512"] as const)(
    "should verify a signed %s digest matching the body",
    async algorithm => {
      const headers = await signedHeaders(
        digestOf(JSON.stringify(BODY), algorithm)
      );
      await expect(verify(headers, BODY)).resolves.toEqual({ verified: true });
    }
  );

  it("should verify a string body as is", async () => {
    const body = '{ "message": "hello" }';
    const headers = await signedHeaders(digestOf(body, "sha256"));
    await expect(verify(headers, body)).resolves.toEqual({ verified: true });
  });

  it("should fail when the body does not match the signed digest", async () => {
    const headers = await signedHeaders(
      digestOf(JSON.stringify(BODY), "sha256")
    );
    await expect(
      verify(headers, { ...BODY, message: "tampered" })
    ).resolves.toEqual({
      verified: false,
      error: "ContentDigestMismatch"
    });
  });

  it("should fail when no body is provided", async () => {
    const headers = await signedHeaders(digestOf("anything", "sha256"));
    await expect(verify(headers, undefined)).resolves.toEqual({
      verified: false,
      error: "ContentDigestMismatch"
    });
  });

  it("should reject digest algorithms that match inherited object properties", async () => {
    const headers = await signedHeaders("constructor=:AAAA:");
    await expect(verify(headers, BODY)).resolves.toEqual({
      verified: false,
      error: "Content-Digest algorithm not supported"
    });
  });

  it("should fail when the signature has no alg parameter", async () => {
    const headers = await signedHeaders(
      digestOf(JSON.stringify(BODY), "sha256"),
      ["created", "keyid"]
    );
    await expect(verify(headers, BODY)).resolves.toEqual({
      verified: false,
      error: "Missing required signature parameters"
    });
  });
});
