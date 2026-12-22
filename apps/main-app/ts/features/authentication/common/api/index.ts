import { createRetriableFetch, RetriableFetch } from "../utils/fetch";
import { createApiClient } from "./apiClient";
import {
  AccessTokenSchema,
  GetSessionStateParams,
  PublicSessionSchema,
  ReserveRequestBody,
  ReserveSchema,
  SuccessResponseSchema,
  TestLoginParams
} from "./types";

export type AuthenticatedSessionManagerClient = ReturnType<
  typeof createAuthenticatedSessionManagerClient
>;

export type PublicSessionManagerClient = ReturnType<
  typeof createPublicSessionManagerClient
>;

/**
 * Creates a retriable fetch which adds the Authorization header with the bearer
 * token to every request, so the endpoints do not take the token.
 *
 * @param token The session token to be included in the Authorization header.
 * @param fetchApi The fetch the request goes through.
 */
export const createBearerFetch =
  (
    token: string,
    fetchApi: RetriableFetch = createRetriableFetch()
  ): RetriableFetch =>
  (input: RequestInfo, init?: RequestInit) =>
    fetchApi(input, {
      ...init,
      headers: { ...init?.headers, Authorization: `Bearer ${token}` }
    });

/**
 * Creates the client for the Session Manager calls of an authenticated user:
 * every request carries the session token.
 *
 * @param baseUrl The backend base URL, e.g. `apiUrlPrefix`
 * @param basePath The Session Manager base path, e.g. `/api/auth/v1`
 * @param token The session token sent as bearer
 * @param fetchApi The fetch the requests go through
 */
export const createAuthenticatedSessionManagerClient = (
  baseUrl: string,
  basePath: string,
  token: string,
  fetchApi?: RetriableFetch
) => {
  const api = createApiClient({
    baseUrl,
    basePath,
    fetchApi: createBearerFetch(token, fetchApi)
  });

  return {
    getSessionState: (params?: GetSessionStateParams, signal?: AbortSignal) =>
      api.get("/session", PublicSessionSchema, {
        query: { fields: params?.fields },
        signal
      }),

    logout: (signal?: AbortSignal) =>
      api.post("/logout", SuccessResponseSchema, { signal })
  };
};

/**
 * Creates the client for the Session Manager calls made before the login, which
 * need no session token.
 *
 * @param baseUrl The backend base URL, e.g. `apiUrlPrefix`
 * @param basePath The Session Manager base path, e.g. `/api/auth/v1`
 * @param fetchApi The fetch the requests go through
 */
export const createPublicSessionManagerClient = (
  baseUrl: string,
  basePath: string,
  fetchApi?: RetriableFetch
) => {
  const api = createApiClient({ baseUrl, basePath, fetchApi });

  return {
    reserve: (body: ReserveRequestBody, signal?: AbortSignal) =>
      api.post("/reserve", ReserveSchema, { body, signal }),

    testLogin: ({ body, headers }: TestLoginParams, signal?: AbortSignal) =>
      api.post("/test-login", AccessTokenSchema, { body, headers, signal })
  };
};
