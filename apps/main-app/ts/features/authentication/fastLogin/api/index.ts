import { apiUrlPrefix } from "../../../../config";
import { LollipopConfig } from "../../../lollipop";
import { KeyInfo } from "../../../lollipop/utils/crypto";
import { createLollipopFetch } from "../../../lollipop/utils/fetch";
import { SessionManagerClientOptions } from "../../common/api";
import { createApiClient } from "../../common/api/apiClient";
import { AccessTokenSchema } from "../../common/api/types";
import { createRetriableFetch } from "../../common/utils/fetch";
import { NonceResponseSchema } from "./types";

// Retries only timeouts and network errors (3 attempts)
const nonceFetch = createRetriableFetch({
  retryOnStatusCodes: []
});

// A single attempt: the lollipop signature binds the request to the nonce
const fastLoginFetch = createRetriableFetch({
  maxAttempts: 1,
  retryOnStatusCodes: []
});

type ClientOptions = Omit<SessionManagerClientOptions, "fetchApi">;

export const createNonceClient = ({
  basePath,
  baseUrl = apiUrlPrefix
}: ClientOptions) => {
  const api = createApiClient({ baseUrl, basePath, fetchApi: nonceFetch });

  return {
    generateNonce: (signal?: AbortSignal) =>
      api.post("/fast-login/nonce/generate", NonceResponseSchema, { signal })
  };
};

export const createFastLoginClient = ({
  basePath,
  baseUrl = apiUrlPrefix,
  keyInfo,
  lollipopConfig
}: ClientOptions & { keyInfo: KeyInfo; lollipopConfig: LollipopConfig }) => {
  const api = createApiClient({
    baseUrl,
    basePath,
    fetchApi: createLollipopFetch(lollipopConfig, keyInfo, fastLoginFetch)
  });

  return {
    fastLogin: (signal?: AbortSignal) =>
      api.post("/fast-login", AccessTokenSchema, { signal })
  };
};
