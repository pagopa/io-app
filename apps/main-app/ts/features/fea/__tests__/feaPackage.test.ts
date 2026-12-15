import { PublicKey } from "@io-app/expo-crypto";

import {
  buildFeaPackage,
  FEA_ORIGINAL_URL,
  generateBytesDigestHeader
} from "../feaPackage";

const publicKey = { kty: "EC", crv: "P-256", x: "x", y: "y" } as PublicKey;

const build = (body: Uint8Array, sign = jest.fn().mockResolvedValue("c2ln")) =>
  buildFeaPackage({
    body,
    keyTag: "tag",
    nonce: "nonce-1",
    publicKey,
    publicKeyThumbprint: "thumb",
    signer: { sign }
  });

describe("feaPackage", () => {
  it("computes the digest byte per byte, also on non UTF-8 content", () => {
    const body = Uint8Array.from([0, 255, 128, 10, 13, 200]);
    // Reference SHA-256 computed independently (python hashlib)
    expect(generateBytesDigestHeader(body)).toBe(
      "sha-256=:jtSIXPtXTgSBPUSxJjMGQBet3TQiD8ukGru33zn7SIM=:"
    );
  });

  it("builds a package with all the signed fields", async () => {
    const sign = jest.fn().mockResolvedValue("c2ln");
    const body = Uint8Array.from([0, 255, 128, 10, 13, 200]);
    const { headers, body: out } = await build(body, sign);

    expect(out).toBe(body);
    expect(headers["Content-Type"]).toBe("application/octet-stream");
    expect(headers["Content-Digest"]).toBe(generateBytesDigestHeader(body));
    expect(headers["x-pagopa-lollipop-original-method"]).toBe("POST");
    expect(headers["x-pagopa-lollipop-original-url"]).toBe(FEA_ORIGINAL_URL);
    expect(headers.signature).toBe("sig1=:c2ln:");
    expect(headers["signature-input"]).toMatch(
      /^sig1=\("content-digest" "content-type" "x-pagopa-lollipop-original-method" "x-pagopa-lollipop-original-url"\);created=\d+;nonce="nonce-1";alg="ecdsa-p256-sha256";keyid="thumb"$/
    );
    expect(sign).toHaveBeenCalledWith(
      expect.stringContaining(
        `"content-digest": ${headers["Content-Digest"]}\n`
      ),
      "tag"
    );
  });

  it("signs a different base when the nonce changes", async () => {
    const sign = jest.fn().mockResolvedValue("c2ln");
    const input = {
      body: Uint8Array.from([1]),
      keyTag: "tag",
      publicKey,
      publicKeyThumbprint: "thumb",
      signer: { sign }
    };
    await buildFeaPackage({ ...input, nonce: "a" });
    await buildFeaPackage({ ...input, nonce: "b" });
    expect(sign.mock.calls[0][0]).not.toBe(sign.mock.calls[1][0]);
  });
});
