import { KeyInfo } from "../crypto";
import { createLollipopFetch } from "../fetch";

const lollipopConfig = { nonce: "nonce" };
const url = "https://localhost:3000/method";

describe("createLollipopFetch", () => {
  it("should send the signed request to the wrapped fetch", async () => {
    const fetchApi = jest.fn().mockResolvedValue({ type: "success" });
    const keyInfo: KeyInfo = {
      keyTag: "a12e9221-c056-4bbc-8623-ca92df29361e",
      publicKey: {
        crv: "P-256",
        x: "dyLTwacs5ej/nnXIvCMexUBkmdh6ArJ4GPKjHob61mE=",
        kty: "EC",
        y: "Tz0xNv++cOeLVapU/BhBS0FJydIcNcV25/ALb1HVu+s="
      },
      publicKeyThumbprint: "SXn6l6BNlwAb60cJUKpvKB3H-UQbe2slQ_8LBR70cfA"
    };

    const result = await createLollipopFetch(
      lollipopConfig,
      keyInfo,
      fetchApi
    )(url, { method: "POST", headers: {} });

    expect(result).toEqual({ type: "success" });
    expect(fetchApi).toHaveBeenCalledWith(
      url,
      expect.objectContaining({
        headers: expect.objectContaining({
          signature: expect.any(String),
          "signature-input": expect.any(String)
        })
      })
    );
  });

  it("should resolve to a failure without sending when the signature fails", async () => {
    const fetchApi = jest.fn();

    const result = await createLollipopFetch(
      lollipopConfig,
      {},
      fetchApi
    )(url, { method: "POST" });

    expect(fetchApi).not.toHaveBeenCalled();
    expect(result).toEqual({
      type: "failure",
      reason: "network-error",
      message: expect.stringContaining("Bad input parameters")
    });
  });
});
