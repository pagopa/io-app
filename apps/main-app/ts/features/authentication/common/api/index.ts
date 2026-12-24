import { apiUrlPrefix } from "../../../../config";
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

export type SessionManagerClientOptions = {
  /** The Session Manager base path, e.g. `/api/auth/v1` */
  basePath: string;
  /** The backend base URL, defaults to `apiUrlPrefix` */
  baseUrl?: string;
  /** The fetch the requests go through */
  fetchApi?: RetriableFetch;
};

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
 * every request carries the session token as bearer.
 */
export const createAuthenticatedSessionManagerClient = ({
  basePath,
  baseUrl = apiUrlPrefix,
  fetchApi,
  token
}: SessionManagerClientOptions & { token: string }) => {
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
 */
export const createPublicSessionManagerClient = ({
  basePath,
  baseUrl = apiUrlPrefix,
  fetchApi
}: SessionManagerClientOptions) => {
  const api = createApiClient({ baseUrl, basePath, fetchApi });

  return {
    reserve: (body: ReserveRequestBody, signal?: AbortSignal) =>
      api.post("/reserve", ReserveSchema, { body, signal }),

    testLogin: ({ body, headers }: TestLoginParams, signal?: AbortSignal) =>
      api.post("/test-login", AccessTokenSchema, { body, headers, signal })
  };
};
