import { Result } from "neverthrow";
import { z } from "zod";

import { createApiClient } from "../apiClient";

const unwrap = <T, E>(result: Result<T, E>): T =>
  result.match(
    value => value,
    () => {
      throw new Error("Expected an Ok result");
    }
  );

const baseUrl = "https://example.com";
const basePath = "/api/auth/v1";
const schema = z.object({ message: z.string() });

const mockFetchApi = () =>
  jest.fn().mockResolvedValue({
    type: "success",
    response: {
      ok: true,
      status: 200,
      headers: new Headers(),
      json: () => Promise.resolve({ message: "ok" })
    }
  });

const requestOf = (fetchApi: jest.Mock) =>
  fetchApi.mock.calls[0] as [string, RequestInit];

describe("createApiClient", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should send the request through the given fetchApi and parse the response", async () => {
    const globalFetchSpy = jest.spyOn(globalThis, "fetch");
    const fetchApi = mockFetchApi();

    const result = await createApiClient({ baseUrl, basePath, fetchApi }).get(
      "/session",
      schema
    );

    expect(fetchApi).toHaveBeenCalledTimes(1);
    expect(globalFetchSpy).not.toHaveBeenCalled();
    expect(unwrap(result)).toEqual({ message: "ok" });
  });

  test.each([
    { name: "no slashes", url: "https://example.com", path: "api/auth/v1" },
    { name: "both slashes", url: "https://example.com/", path: "/api/auth/v1/" }
  ])(
    "should join the url parts with a single slash with $name",
    async ({ url, path }) => {
      const fetchApi = mockFetchApi();

      await createApiClient({ baseUrl: url, basePath: path, fetchApi }).get(
        "/session",
        schema
      );

      expect(requestOf(fetchApi)[0]).toBe(
        "https://example.com/api/auth/v1/session"
      );
    }
  );

  it("should encode the query and skip the undefined parameters", async () => {
    const fetchApi = mockFetchApi();

    await createApiClient({ baseUrl, basePath, fetchApi }).get(
      "/session",
      schema,
      { query: { fields: "(a,b c)", page: 2, missing: undefined } }
    );

    expect(requestOf(fetchApi)[0]).toBe(
      `${baseUrl}${basePath}/session?fields=${encodeURIComponent("(a,b c)")}&page=2`
    );
  });

  test.each([
    { name: "GET", call: "get" },
    { name: "DELETE", call: "delete" },
    { name: "POST", call: "post" },
    { name: "PUT", call: "put" },
    { name: "PATCH", call: "patch" }
  ] as const)(
    "should send a $name without body and content type when no body is given",
    async ({ name, call }) => {
      const fetchApi = mockFetchApi();

      await createApiClient({ baseUrl, basePath, fetchApi })[call](
        "/resource",
        schema,
        { headers: { "x-header": "value" } }
      );

      const [, init] = requestOf(fetchApi);
      expect(init.method).toBe(name);
      expect(init.body).toBeUndefined();
      expect(init.headers).toEqual({ "x-header": "value" });
    }
  );

  test.each([
    { name: "POST", call: "post" },
    { name: "PUT", call: "put" },
    { name: "PATCH", call: "patch" }
  ] as const)(
    "should send a $name with the JSON body and content type",
    async ({ name, call }) => {
      const fetchApi = mockFetchApi();

      await createApiClient({ baseUrl, basePath, fetchApi })[call](
        "/resource",
        schema,
        { body: { key: "value" }, headers: { "x-header": "value" } }
      );

      const [, init] = requestOf(fetchApi);
      expect(init.method).toBe(name);
      expect(init.body).toBe(JSON.stringify({ key: "value" }));
      expect(init.headers).toEqual({
        "Content-Type": "application/json",
        "x-header": "value"
      });
    }
  );
});
