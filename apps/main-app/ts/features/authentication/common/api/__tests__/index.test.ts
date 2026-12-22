import { Result } from "neverthrow";

import {
  createAuthenticatedSessionManagerClient,
  createBearerFetch,
  createPublicSessionManagerClient
} from "..";
import { apiUrlPrefix } from "../../../../../config";
import { SESSION_MANAGER_BASE_PATHS } from "../../store/selectors/loginConfig";
import { TestLoginParams } from "../types";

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
const token = "session-token";

const aResponse = (status: number, body?: unknown): Response =>
  ({
    ok: status >= 200 && status < 300,
    status,
    headers: new Headers(),
    json: () => Promise.resolve(body)
  }) as unknown as Response;

// Spies the global fetch used by the client fetches
const mockFetch = (status: number, body?: unknown) =>
  jest.spyOn(globalThis, "fetch").mockResolvedValue(aResponse(status, body));

const requestOf = (fetchSpy: jest.Mock | jest.SpyInstance) => {
  const [url, init] = fetchSpy.mock.calls[0] as [string, RequestInit];
  return { url, init };
};

describe("Session Manager clients", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("testLogin", () => {
    test.each(basePaths)(
      "should send the credentials and headers to the %s test-login endpoint",
      async basePath => {
        const fetchSpy = mockFetch(200, { token: "test-token" });
        const passwordLogin = { username: "user", password: "password" };

        const result = await createPublicSessionManagerClient({
          baseUrl,
          basePath
        }).testLogin({
          body: passwordLogin as TestLoginParams["body"],
          headers: { "x-pagopa-lollipop-pub-key": "key" }
        });

        const { url, init } = requestOf(fetchSpy);
        expect(url).toBe(`${baseUrl}${basePath}/test-login`);
        expect(init).toMatchObject({
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-pagopa-lollipop-pub-key": "key"
          },
          body: JSON.stringify(passwordLogin)
        });
        expect(unwrap(result)).toEqual({ token: "test-token" });
      }
    );
  });

  describe("reserve", () => {
    const body = {
      env: "PROD",
      min_auth_level: "SpidL2",
      lollipop_pub_key: "key",
      lollipop_hash_algo: "sha256",
      login_type: "LV" as const
    };
    const reserveResponse = {
      acr_values: "acr",
      authorization_endpoint: "https://oneidentity.example.com/authorize",
      client_id: "client",
      nonce: "nonce",
      redirect_uri: "https://example.com/callback",
      state: "state"
    };

    test.each(basePaths)(
      "should send the body and the signal to the %s reserve endpoint",
      async basePath => {
        const fetchSpy = mockFetch(200, reserveResponse);
        const { signal } = new AbortController();

        const result = await createPublicSessionManagerClient({
          baseUrl,
          basePath
        }).reserve(body, signal);

        const { url, init } = requestOf(fetchSpy);
        expect(url).toBe(`${baseUrl}${basePath}/reserve`);
        expect(init).toMatchObject({
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal
        });
        expect(unwrap(result)).toEqual(reserveResponse);
      }
    );

    it("should return an error when the response does not match the schema", async () => {
      mockFetch(200, { state: "state" });

      const result = await createPublicSessionManagerClient({
        baseUrl,
        basePath: basePaths[0]
      }).reserve(body);

      expect(unwrapErr(result).reason).toEqual(expect.any(String));
    });
  });

  describe("getSessionState", () => {
    test.each(basePaths)(
      "should call the %s session endpoint with the token",
      async basePath => {
        const fetchSpy = mockFetch(200, {});

        await createAuthenticatedSessionManagerClient({
          baseUrl,
          basePath,
          token
        }).getSessionState({ fields: "(walletToken,zendeskToken)" });

        const { url, init } = requestOf(fetchSpy);
        expect(url).toBe(
          `${baseUrl}${basePath}/session?fields=${encodeURIComponent(
            "(walletToken,zendeskToken)"
          )}`
        );
        expect(init).toMatchObject({
          method: "GET",
          headers: { Authorization: `Bearer ${token}` }
        });
      }
    );

    it("should parse the session and convert the expiration date", async () => {
      mockFetch(200, {
        walletToken: "walletToken",
        expirationDate: "2030-01-01T00:00:00.000Z"
      });

      const result = await createAuthenticatedSessionManagerClient({
        baseUrl,
        basePath: basePaths[0],
        token
      }).getSessionState();

      expect(unwrap(result)).toEqual({
        walletToken: "walletToken",
        expirationDate: new Date("2030-01-01T00:00:00.000Z")
      });
    });

    test.each([
      {
        name: "a 401 with its status",
        status: 401,
        body: undefined,
        expected: { reason: "Unexpected HTTP status 401", status: 401 }
      },
      {
        name: "a body not matching the schema without a status",
        status: 200,
        body: { lollipopAssertionRef: "not-an-assertion-ref" },
        expected: { reason: expect.any(String) }
      }
    ])(
      "should return an error on $name",
      async ({ status, body, expected }) => {
        mockFetch(status, body);

        const result = await createAuthenticatedSessionManagerClient({
          baseUrl,
          basePath: basePaths[0],
          token
        }).getSessionState();

        expect(unwrapErr(result)).toEqual(expected);
      }
    );
  });

  describe("logout", () => {
    test.each(basePaths)(
      "should send an authenticated POST to the %s logout endpoint",
      async basePath => {
        const fetchSpy = mockFetch(200, { message: "ok" });

        const result = await createAuthenticatedSessionManagerClient({
          baseUrl,
          basePath,
          token
        }).logout();

        const { url, init } = requestOf(fetchSpy);
        expect(url).toBe(`${baseUrl}${basePath}/logout`);
        expect(init.method).toBe("POST");
        expect(init.headers).toEqual({ Authorization: `Bearer ${token}` });
        expect(init.body).toBeUndefined();
        expect(unwrap(result)).toEqual({ message: "ok" });
      }
    );

    it("should default the base URL to apiUrlPrefix", async () => {
      const fetchSpy = mockFetch(200, {});

      await createAuthenticatedSessionManagerClient({
        basePath: basePaths[0],
        token
      }).logout();

      expect(requestOf(fetchSpy).url).toBe(
        `${apiUrlPrefix}${basePaths[0]}/logout`
      );
    });
  });
});

describe("createBearerFetch", () => {
  it("should add the bearer token keeping the other headers", async () => {
    const fetchApi = jest.fn().mockResolvedValue({
      type: "success",
      response: { ok: true, status: 200 }
    });

    await createBearerFetch(token, fetchApi)(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });

    expect(fetchApi).toHaveBeenCalledWith(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      }
    });
  });
});
