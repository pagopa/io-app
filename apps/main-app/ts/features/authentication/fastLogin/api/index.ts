import { LollipopConfig } from "../../../lollipop";
import { KeyInfo } from "../../../lollipop/utils/crypto";
import { createLollipopFetch } from "../../../lollipop/utils/fetch";
import { createApiClient } from "../../common/api/apiClient";
import { AccessTokenSchema } from "../../common/api/types";
import { createRetriableFetch } from "../../common/utils/fetch";
import { NonceResponseSchema } from "./types";

// A single attempt: the token refresh saga retries the whole nonce + fast
// login sequence, and each lollipop signature is bound to a one-time nonce
const fetch = createRetriableFetch({
  maxAttempts: 1,
  retryOnStatusCodes: []
});

export const createNonceClient = (baseUrl: string, basePath: string) => {
  const api = createApiClient({ baseUrl, basePath, fetchApi: fetch });

  return {
    generateNonce: (signal?: AbortSignal) =>
      api.post("/fast-login/nonce/generate", NonceResponseSchema, { signal })
  };
};

export const createFastLoginClient = (
  baseUrl: string,
  basePath: string,
  lollipopConfig: LollipopConfig,
  keyInfo: KeyInfo
) => {
  const api = createApiClient({
    baseUrl,
    basePath,
    fetchApi: createLollipopFetch(lollipopConfig, keyInfo, fetch)
  });

  return {
    fastLogin: (signal?: AbortSignal) =>
      api.post("/fast-login", AccessTokenSchema, { signal })
  };
};
