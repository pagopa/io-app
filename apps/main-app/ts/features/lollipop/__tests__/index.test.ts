import { PublicKey } from "@io-app/expo-crypto";
import * as global from "@io-app/expo-crypto";
import { err, ok } from "neverthrow";
import URLParse from "url-parse";

import {
  getSignAlgorithm,
  regenerateEphemeralKey,
  toSignatureComponents
} from "..";

jest.mock("expo-application", () => ({
  nativeApplicationVersion: "1.2.3.4",
  nativeBuildVersion: "4"
}));

jest.mock("../../../utils/environment", () => ({
  isLocalEnv: true
}));

describe("toSignatureComponents", () => {
  it("should return correct SignatureComponents", () => {
    const method = "GET";
    const inputUrl = new URLParse("https://example.com/path");
    const result = toSignatureComponents(method, inputUrl);

    expect(result).toEqual({
      method,
      authority: "example.com",
      path: "/path",
      scheme: "https:",
      targetUri: "https://example.com/path",
      originalUrl: "https://example.com/path"
    });
  });
});

describe("getSignAlgorithm", () => {
  it("should return ecdsa-p256-sha256 for EC key type", () => {
    const publicKey: PublicKey = {
      kty: "EC",
      crv: "P-256",
      x: "x-coordinate",
      y: "y-coordinate"
    };
    expect(getSignAlgorithm(publicKey)).toBe("ecdsa-p256-sha256");
  });

  it("should return rsa-pss-sha256 for RSA key type", () => {
    const publicKey: PublicKey = {
      kty: "RSA",
      alg: "RS256",
      e: "AQAB",
      n: "some-modulus-value"
    };
    expect(getSignAlgorithm(publicKey)).toBe("rsa-pss-sha256");
  });
});

describe("regenerateEphemeralKey", () => {
  it("should dispatch success action and track success on key regeneration", async () => {
    const dispatch = jest.fn();
    const keyTag = "testKey";
    const isMixpanelEnabled = true;

    jest.spyOn(global, "generate").mockResolvedValue({
      kty: "EC"
    } as PublicKey);
    jest.spyOn(global, "deleteKey").mockResolvedValue(undefined);

    const result = await regenerateEphemeralKey(
      keyTag,
      isMixpanelEnabled,
      dispatch
    );

    expect(result).toEqual(ok({ kty: "EC" }));
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({ type: "LOLLIPOP_SET_EPHEMERAL_PUBLIC_KEY" })
    );
  });

  it("should dispatch failure action and track failure on key regeneration error", async () => {
    const dispatch = jest.fn();
    const keyTag = "testKey";
    const isMixpanelEnabled = true;

    jest
      .spyOn(global, "deleteKey")
      .mockRejectedValue(new Error("Delete key error"));

    const result = await regenerateEphemeralKey(
      keyTag,
      isMixpanelEnabled,
      dispatch
    );

    expect(result).toEqual(err("Delete key error"));
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({ type: "LOLLIPOP_REMOVE_EPHEMERAL_PUBLIC_KEY" })
    );
  });
});
