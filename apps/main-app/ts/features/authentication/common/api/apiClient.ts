import { z } from "zod";

import { createRetriableFetch, RetriableFetch } from "../utils/fetch";
import { jsonFetchToSchema } from "../utils/jsonFetchToSchema";

export type ApiClientConfig = {
  basePath: string;
  baseUrl: string;
  /** The fetch every request goes through, e.g. a bearer or lollipop fetch. */
  fetchApi?: RetriableFetch;
};

type BodyRequestOptions = RequestOptions & {
  body?: unknown;
};

type Method = "DELETE" | "GET" | "PATCH" | "POST" | "PUT";

type Query = Record<string, boolean | number | string | undefined>;

type RequestOptions = {
  headers?: Record<string, string>;
  query?: Query;
  signal?: AbortSignal;
};

const joinPath = (base: string, path: string): string => {
  if (!base) {
    return path;
  }
  if (!path) {
    return base;
  }
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
};

const withQuery = (url: string, query: Query = {}): string => {
  const qs = Object.entries(query)
    .filter(
      (entry): entry is [string, boolean | number | string] =>
        entry[1] !== undefined
    )
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");

  if (!qs) {
    return url;
  }
  return `${url}${url.includes("?") ? "&" : "?"}${qs}`;
};

/**
 * Creates a client for the JSON APIs under `baseUrl` + `basePath`: every
 * response is validated against the given zod schema.
 */
export const createApiClient = ({
  basePath,
  baseUrl,
  fetchApi = createRetriableFetch()
}: ApiClientConfig) => {
  const prefix = joinPath(baseUrl, basePath);

  const send = <S extends z.ZodType>(
    method: Method,
    path: string,
    schema: S,
    { body, headers, query, signal }: BodyRequestOptions = {}
  ) => {
    const hasBody = body !== undefined;

    return jsonFetchToSchema(
      fetchApi(withQuery(joinPath(prefix, path), query), {
        method,
        headers: {
          ...(hasBody ? { "Content-Type": "application/json" } : {}),
          ...headers
        },
        signal,
        body: hasBody ? JSON.stringify(body) : undefined
      }),
      schema
    );
  };

  return {
    get: <S extends z.ZodType>(
      path: string,
      schema: S,
      options?: RequestOptions
    ) => send("GET", path, schema, options),

    delete: <S extends z.ZodType>(
      path: string,
      schema: S,
      options?: RequestOptions
    ) => send("DELETE", path, schema, options),

    post: <S extends z.ZodType>(
      path: string,
      schema: S,
      options?: BodyRequestOptions
    ) => send("POST", path, schema, options),

    put: <S extends z.ZodType>(
      path: string,
      schema: S,
      options?: BodyRequestOptions
    ) => send("PUT", path, schema, options),

    patch: <S extends z.ZodType>(
      path: string,
      schema: S,
      options?: BodyRequestOptions
    ) => send("PATCH", path, schema, options)
  };
};
