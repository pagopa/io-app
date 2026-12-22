import { Result } from "neverthrow";

import { createFastLoginClient, createNonceClient } from "..";
import { createLollipopFetch } from "../../../../lollipop/utils/fetch";
import { SESSION_MANAGER_BASE_PATHS } from "../../../common/store/selectors/loginConfig";

jest.mock("../../../../lollipop/utils/fetch", () => ({
  createLollipopFetch: jest.fn()
}));

const unwrap = <T, E>(result: Result<T, E>): T =>
  result.match(
    value => value,
    () => {
      throw new Error("Expected an Ok result");
    }
  );

const unwrapErr = <T, E>(result: Result<T, E>): E =>
  result.match(
    () => {
      throw new Error("Expected an Err result");
    },
    error => error
  );

const baseUrl = "https://example.com";
const basePaths = Object.values(SESSION_MANAGER_BASE_PATHS);

const aResponse = (status: number, body?: unknown): Response =>
  ({
    ok: status >= 200 && status < 300,
    status,
    headers: new Headers(),
    json: () => Promise.resolve(body)
  }) as unknown as Response;

const mockFetch = (status: number, body?: unknown) =>
  jest.spyOn(globalThis, "fetch").mockResolvedValue(aResponse(status, body));

const requestOf = (fetchSpy: jest.SpyInstance) => {
  const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
  return { url, init };
};

describe("fastLogin clients", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("createNonceClient", () => {
    const aNonce = "0d1b2a3c-4d5e-6f70-8192-a3b4c5d6e7f8";

    test.each(basePaths)(
      "should call the %s nonce endpoint",
      async basePath => {
        const fetchSpy = mockFetch(200, { nonce: aNonce });

        const result = await createNonceClient({
          baseUrl,
          basePath
        }).generateNonce();

        const { url, init } = requestOf(fetchSpy);
        expect(url).toBe(`${baseUrl}${basePath}/fast-login/nonce/generate`);
        expect(init.method).toBe("POST");
        expect(init.headers).toEqual({});
        expect(init.body).toBeUndefined();
        expect(unwrap(result)).toEqual({ nonce: aNonce });
      }
    );

    it("should not retry on 429 and return an error with the status", async () => {
      const fetchSpy = mockFetch(429);

      const result = await createNonceClient({
        baseUrl,
        basePath: basePaths[0]
      }).generateNonce();

      expect(fetchSpy).toHaveBeenCalledTimes(1);
      expect(unwrapErr(result)).toEqual(
        expect.objectContaining({ status: 429 })
      );
    });

    it("should retry on a network error", async () => {
      const fetchSpy = jest
        .spyOn(globalThis, "fetch")
        .mockRejectedValueOnce(new TypeError("Network request failed"))
        .mockResolvedValueOnce(aResponse(200, { nonce: aNonce }));

      const result = await createNonceClient({
        baseUrl,
        basePath: basePaths[0]
      }).generateNonce();

      expect(fetchSpy).toHaveBeenCalledTimes(2);
      expect(unwrap(result)).toEqual({ nonce: aNonce });
    });
  });

  describe("createFastLoginClient", () => {
    const keyInfo = { keyTag: "keyTag" };
    const lollipopConfig = { nonce: "nonce" };
    const signedHeaders = { signature: "signature" };

    beforeEach(() => {
      jest
        .mocked(createLollipopFetch)
        .mockImplementation(
          (_config, _keyInfo, fetchApi) => (input, init) =>
            fetchApi(input, { ...init, headers: signedHeaders })
        );
    });

    test.each(basePaths)(
      "should send the signed request to the %s fast-login endpoint",
      async basePath => {
        const fetchSpy = mockFetch(200, { token: "new-token" });

        const result = await createFastLoginClient({
          baseUrl,
          basePath,
          lollipopConfig,
          keyInfo
        }).fastLogin();

        expect(createLollipopFetch).toHaveBeenCalledWith(
          lollipopConfig,
          keyInfo,
          expect.any(Function)
        );
        const { url, init } = requestOf(fetchSpy);
        expect(url).toBe(`${baseUrl}${basePath}/fast-login`);
        expect(init.method).toBe("POST");
        expect(init.headers).toEqual(signedHeaders);
        expect(init.body).toBeUndefined();
        expect(unwrap(result)).toEqual({ token: "new-token" });
      }
    );

    it("should not retry and return an error with the 403 status", async () => {
      const fetchSpy = mockFetch(403);

      const result = await createFastLoginClient({
        baseUrl,
        basePath: basePaths[0],
        lollipopConfig,
        keyInfo
      }).fastLogin();

      expect(fetchSpy).toHaveBeenCalledTimes(1);
      expect(unwrapErr(result)).toEqual({
        reason: "Unexpected HTTP status 403",
        status: 403
      });
    });

    it("should not retry on a network error", async () => {
      const fetchSpy = jest
        .spyOn(globalThis, "fetch")
        .mockRejectedValue(new TypeError("Network request failed"));

      const result = await createFastLoginClient({
        baseUrl,
        basePath: basePaths[0],
        lollipopConfig,
        keyInfo
      }).fastLogin();

      expect(fetchSpy).toHaveBeenCalledTimes(1);
      expect(unwrapErr(result).status).toBeUndefined();
    });
  });
});
