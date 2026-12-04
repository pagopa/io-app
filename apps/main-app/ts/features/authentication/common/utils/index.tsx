import { IdpData } from "@io-app/api-types/generated/definitions/content/IdpData";
import { PublicKey } from "@io-app/expo-crypto";
import { WebViewNavigation } from "react-native-webview/lib/WebViewTypes";
import URLParse from "url-parse";

import { apiUrlPrefix, spidRelayState } from "../../../../config";
import { getAppVersion } from "../../../../utils/appVersion";
import { isDevEnv, isLocalEnv } from "../../../../utils/environment";
import { isStringNullyOrEmpty } from "../../../../utils/strings";
import { safeUrlParse } from "../../../../utils/url";
import { getIdpErrorCodeDescription } from "../../login/idp/utils/idpErrorCode";
import {
  trackSessionTokenFragmentFailure,
  trackSessionTokenSource
} from "../analytics";
import { trackLoginSpidError } from "../analytics/spidAnalytics";
import { LoginFailure, LoginFailureOf } from "./loginFailure";

export const LOGIN_TYPES = {
  AUTH: "auth",
  FCI_AUTH: "FCI_auth",
  REAUTH: "reauth"
} as const;
export type LoginType = (typeof LOGIN_TYPES)[keyof typeof LOGIN_TYPES];
export type ReauthLoginType = Exclude<LoginType, typeof LOGIN_TYPES.AUTH>;

export const AUTH_LEVELS = { L2: "L2", L3: "L3" } as const;
export type AuthLevel = (typeof AUTH_LEVELS)[keyof typeof AUTH_LEVELS];

export type SpidAuthLevel = `Spid${AuthLevel}`;
export const SPID_AUTH_LEVEL_MAP: Record<AuthLevel, SpidAuthLevel> = {
  [AUTH_LEVELS.L2]: "SpidL2",
  [AUTH_LEVELS.L3]: "SpidL3"
};

type LoginResult = LoginResultFailure | LoginSuccess;

type LoginResultFailure = {
  errorCode?: string;
  errorMessage?: string;
  success: false;
};

type LoginSuccess = {
  success: true;
  token: string;
};

/**
 * Return string if the given input is a valid intent and it has the fallback
 * url more info https://developer.chrome.com/docs/multidevice/android/intents/
 *
 * @param intentUrl
 */
export const getIntentFallbackUrl = (intentUrl: string): string | undefined => {
  const intentProtocol = URLParse.extractProtocol(intentUrl);
  if (intentProtocol.protocol !== "intent:" || !intentProtocol.slashes) {
    return undefined;
  }
  const hook = "S.browser_fallback_url=";
  const hookIndex = intentUrl.indexOf(hook);
  const endIndex = intentUrl.indexOf(";end", hookIndex + hook.length);
  if (hookIndex !== -1 && endIndex !== -1) {
    return intentUrl.substring(hookIndex + hook.length, endIndex);
  }
  return undefined;
};

/**
 * Extracts the session token from the URL hash fragment
 *
 * @param urlParse
 */
const getTokenFromUrlParse = (urlParse: URLParse): string | undefined => {
  const { hash } = urlParse;
  if (!hash || typeof hash !== "string") {
    return undefined;
  }

  try {
    const paramsString = hash.startsWith("#") ? hash.slice(1) : hash;
    const searchParams = new URLSearchParams(paramsString);
    const token = searchParams.get("token") || undefined;
    if (token) {
      trackSessionTokenSource("fragment");
    }
    return token;
  } catch (e) {
    trackSessionTokenFragmentFailure(
      e instanceof Error ? e.message : String(e)
    );
    return undefined;
  }
};

// Prefixes for LOGIN SUCCESS/ERROR
const LOGIN_SUCCESS_PAGE = "profile.html";
const LOGIN_FAILURE_PAGE = "error.html";

export const extractLoginResult = (
  url: string,
  idp?: keyof IdpData,
  flow: LoginType = "auth"
): LoginResult | undefined => {
  const urlParse = new URLParse(url, true);

  // LOGIN_SUCCESS
  if (urlParse.pathname.includes(LOGIN_SUCCESS_PAGE)) {
    const token = getTokenFromUrlParse(urlParse);
    if (!isStringNullyOrEmpty(token)) {
      return { success: true, token: token as string };
    }
    return { success: false };
  }
  // LOGIN_FAILURE
  if (urlParse.pathname.includes(LOGIN_FAILURE_PAGE)) {
    const errorCode = urlParse.query.errorCode;
    const errorMessage = urlParse.query.errorMessage;
    // TODO: move the error tracking in the `AuthErrorScreen` & properly type `idp`
    if (idp !== "cie" && idp !== "cieid") {
      trackLoginSpidError(errorCode, {
        idp: idp || "not_set",
        ...(errorMessage ? { "error message": errorMessage } : {}),
        flow
      });
    }
    return {
      success: false,
      errorCode: isStringNullyOrEmpty(errorCode) ? undefined : errorCode,
      errorMessage: isStringNullyOrEmpty(errorMessage)
        ? undefined
        : errorMessage
    };
  }
  // Url is not LOGIN related
  return undefined;
};

// TODO: remove together with the IO login flow
/** For a given idp id get the relative login uri */
export const getIdpLoginUri = (
  idpId: string,
  authLevel: AuthLevel,
  apiLoginUrlPrefix: string
) =>
  `${apiLoginUrlPrefix}/api/auth/v1/login?authLevel=${SPID_AUTH_LEVEL_MAP[authLevel]}&entityID=${idpId}&RelayState=${spidRelayState}`;

/**
 * Extract the login result from the given url. Return true if the url contains
 * login pattern & token
 */
export const onLoginUriChanged =
  (
    onFailure: (failure: LoginFailureOf<"loginErrorPage">) => void,
    onSuccess: (_: string) => void,
    idp?: keyof IdpData,
    flow: LoginType = "auth"
  ) =>
  (navState: WebViewNavigation): boolean => {
    if (navState.url) {
      // If the url is not related to login this will be `null`
      const loginResult = extractLoginResult(navState.url, idp, flow);
      if (loginResult) {
        if (loginResult.success) {
          // In case of successful login
          onSuccess(loginResult.token);
          return true;
        } else {
          // In case of login failure
          const { errorCode = "N/A", errorMessage } = loginResult;
          onFailure({
            kind: "loginErrorPage",
            details: { errorCode, errorMessage },
            reason: `login failure with code (${errorCode}) and message (${getIdpErrorCodeDescription(errorCode)})`
          });
          return true;
        }
      }
    }
    return false;
  };

/**
 * Generates the headers required for login.
 *
 * @remarks
 *   - The `x-pagopa-current-user` header is included only if `hashedFiscalCode`
 *     is provided.
 *   - The `x-pagopa-login-type` header is included only if `isFastLogin` is true.
 *   - The `x-pagopa-idp-id` and `x-pagopa-app-version` headers are used only in
 *     local/dev environments.
 *   - The function relies on `isLocalEnv` and `getAppVersion()` from the
 *     surrounding scope.
 *   - The `x-pagopa-current-user` header contains the fiscal code hashed using
 *     the sha256 algorithm. It is used by the backend to verify, during an
 *     active session login, that the user is logging in with the same fiscal
 *     code. If a different fiscal code is used, error 1004
 *     (AUTH_ERRORS.ERROR_1004) will be triggered.
 * @param publicKey - The public key used for authentication, encoded in base64.
 * @param hashAlgorithm - The hash algorithm used for the public key.
 * @param isFastLogin - Indicates if fast login (LV) is enabled.
 * @param idpId - (Optional) The identity provider ID, used in local/dev
 *   environments.
 * @param hashedFiscalCode - (Optional) The hashed fiscal code of the current
 *   user, used for active session verification.
 * @returns An object containing the necessary headers for the login request.
 */
export const getLoginHeaders = (
  publicKey: PublicKey,
  hashAlgorithm: string,
  isFastLogin: boolean,
  idpId?: string,
  hashedFiscalCode?: string
) => ({
  // Headers required by the backend to enable lollipop-based login
  "x-pagopa-lollipop-pub-key": Buffer.from(JSON.stringify(publicKey)).toString(
    "base64"
  ),
  "x-pagopa-lollipop-pub-key-hash-algo": hashAlgorithm,
  ...(hashedFiscalCode && { "x-pagopa-current-user": hashedFiscalCode }),
  ...(isFastLogin && { "x-pagopa-login-type": "LV" }),
  // the below headers are used only in local/dev env (dev server)
  ...(idpId && { "x-pagopa-idp-id": idpId }),
  ...(isLocalEnv && { "x-pagopa-app-version": getAppVersion() })
});

// if the app is running in dev env, add "http" to allow the dev-server usage
export const originSchemasWhiteList = [
  "https://*",
  "intent://*",
  "iologin://*",
  ...(isDevEnv ? ["http://*"] : [])
];

/**
 * Checks whether `url` is an exact match of one of the OIDC callback endpoints
 * (`v1` or `v2`) exposed by the backend at `apiUrlPrefix`. Both versions are
 * accepted.
 */
export const isValidCallbackUrl = (url: string) => {
  const validUrls = [
    `${apiUrlPrefix}/api/auth/v1/callback`,
    `${apiUrlPrefix}/api/auth/v2/callback`
  ];

  return validUrls.includes(url);
};

/**
 * Whether an HTTP failure is a 403 on a page outside the IO APIs (e.g. an IdP
 * page), which the first login ignores.
 */
export const isForbiddenOutsideIoApi = (failure: LoginFailure) =>
  failure.kind === "webViewHttp" &&
  failure.details.statusCode === 403 &&
  !failure.details.url.includes(apiUrlPrefix);

/** The path used to identify OneIdentity error page. */
const ONE_IDENTITY_ERROR_PATH = "/login/error";

/**
 * Checks whether the given URL corresponds to a OneIdentity error page.
 *
 * @param url - The URL to check.
 * @returns `true` if the URL corresponds to a OneIdentity error page, `false`
 *   otherwise.
 */
export const isOneIdentityErrorUrl = (url?: string): url is string => {
  if (!url) {
    return false;
  }
  return safeUrlParse(url).match(
    ({ pathname }) => pathname.includes(ONE_IDENTITY_ERROR_PATH),
    () => false
  );
};
