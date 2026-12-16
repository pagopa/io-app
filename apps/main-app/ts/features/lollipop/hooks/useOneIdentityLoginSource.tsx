import { PublicKey } from "@io-app/expo-crypto";
import CookieManager from "@react-native-cookies/cookies";
import { useCallback, useEffect, useRef, useState } from "react";
import { WebViewSourceUri } from "react-native-webview/lib/WebViewTypes";
import URLParse from "url-parse";

import { regenerateEphemeralKey } from "..";
import { apiUrlPrefix } from "../../../config";
import { useIODispatch, useIOSelector, useIOStore } from "../../../store/hooks";
import { hashedProfileFiscalCodeSelector } from "../../../store/reducers/crossSessions";
import { isMixpanelEnabled } from "../../../store/reducers/persistedPreferences";
import { trackLollipopIdpLoginFailure } from "../../../utils/analytics";
import { getAppVersion } from "../../../utils/appVersion";
import { isLocalEnv } from "../../../utils/environment";
import { isActiveSessionFastLoginEnabledSelector } from "../../authentication/activeSessionLogin/store/selectors";
import { trackLoginOIConfigurationError } from "../../authentication/common/analytics";
import { oneIdentityEnvSelector } from "../../authentication/common/store/selectors/loginConfig";
import {
  AUTH_LEVELS,
  AuthLevel,
  isOneIdentityErrorUrl,
  LOGIN_TYPES,
  SPID_AUTH_LEVEL_MAP
} from "../../authentication/common/utils";
import { createRetriableFetch } from "../../authentication/common/utils/fetch";
import { LoginType } from "../../authentication/common/utils/index";
import { jsonFetchToSchema } from "../../authentication/common/utils/jsonFetchToSchema";
import { LoginFailure } from "../../authentication/common/utils/loginFailure";
import { isFastLoginEnabledSelector } from "../../authentication/fastLogin/store/selectors";
import {
  ephemeralKeyTagSelector,
  ephemeralPublicKeySelector
} from "../store/reducers/lollipop";
import { Reserve, ReserveSchema } from "../types";
import { toBase64EncodedThumbprint } from "../utils/crypto";
import {
  DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER,
  followNativeRedirectsAndVerifySaml,
  lollipopSamlVerify
} from "../utils/login";

const fetch = createRetriableFetch();

/**
 * Path of the Session Manager endpoint that reserves the public key and returns
 * the `/authorize` parameters.
 */
const reserveEndpointPath = "/api/auth/v1/reserve";

/**
 * State of the OneIdentity login source flow. At any given moment the flow is
 * in exactly one of the following statuses:
 *
 * - `assertion-ref-verified`: the lollipop check succeeded; `webviewSource` is
 *   the IDP SSO URL, safe to (re)load without triggering another check.
 * - `following-redirects`: the `/authorize` redirects are being followed natively
 *   and the lollipop assertion-ref is being verified, outside the WebView (only
 *   when `followRedirectsNatively` is enabled).
 * - `one-identity-authorize`: the initial `/authorize` WebView source is
 *   available to load, but has not gone through the lollipop SAMLRequest check
 *   yet.
 * - `reserving-public-key`: `/reserve` (and ephemeral key generation) is in
 *   progress.
 * - `verifying-assertion-ref`: the WebView navigated to the IDP SSO URL and its
 *   lollipop assertion-ref is being verified locally; navigation is blocked
 *   meanwhile. `webviewSource` is still the `/authorize` source, so that the
 *   WebView can stay mounted without navigating: OneIdentity binds the flow to
 *   a session cookie set by `/authorize`, which an `incognito` WebView would
 *   lose if remounted.
 * - `failure`: ephemeral key generation, the `/reserve` request, the native
 *   redirects or the SAML verification failed.
 */
type LoginSourceState =
  | { failure: LoginFailure; status: "failure" }
  | {
      status: "assertion-ref-verified" | "one-identity-authorize";
      webviewSource: WebViewSourceUri;
    }
  | { status: "following-redirects" }
  | { status: "reserving-public-key" }
  | {
      status: "verifying-assertion-ref";
      url: string;
      webviewSource: WebViewSourceUri;
    };

/** Builds the request body for the `/reserve` endpoint. */
const buildReserveRequestBody = (
  env: string,
  minAuthLevel: AuthLevel,
  publicKey: PublicKey,
  hashAlgorithm: string,
  isFastLogin: boolean,
  hashedFiscalCode?: string
) => ({
  env: env.toUpperCase(),
  min_auth_level: SPID_AUTH_LEVEL_MAP[minAuthLevel],
  lollipop_pub_key: Buffer.from(JSON.stringify(publicKey)).toString(
    "base64url"
  ),
  lollipop_hash_algo: hashAlgorithm,
  login_type: isFastLogin ? "LV" : "LEGACY",
  ...(hashedFiscalCode && { current_user: hashedFiscalCode })
});

/** Builds the OneIdentity `/authorize` URL to open in the login WebView. */
const buildAuthorizationUrl = (
  {
    acr_values,
    authorization_endpoint,
    client_id,
    nonce,
    redirect_uri,
    state
  }: Reserve,
  idp: string
) => {
  const authorizationUrl = new URLParse(authorization_endpoint, true);
  authorizationUrl.set("query", {
    idp,
    client_id,
    redirect_uri,
    scope: "openid",
    state,
    nonce,
    response_type: "code",
    acr_values
  });
  return authorizationUrl.toString();
};

/**
 * Builds the headers for the OneIdentity `/authorize` request:
 *
 * - `x-pagopa-lollipop-assertion-ref`, required so that OneIdentity can associate
 *   the incoming request with the lollipop session just reserved via
 *   `/reserve`.
 * - `x-pagopa-app-version`, sent only in local env: the dev server needs it to
 *   evaluate the feature flags bound to a minimum app version (e.g. fast
 *   login).
 */
const buildAuthorizeHeaders = (publicKey: PublicKey) => ({
  "x-pagopa-lollipop-assertion-ref": `${DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER}-${toBase64EncodedThumbprint(
    publicKey
  )}`,
  ...(isLocalEnv && { "x-pagopa-app-version": getAppVersion() })
});

/**
 * Builds the WebView source for the OneIdentity `/authorize` request: the URL
 * (via `buildAuthorizationUrl`) plus the headers from `buildAuthorizeHeaders`.
 */
const buildWebviewSource = (
  uri: string,
  publicKey: PublicKey
): WebViewSourceUri => ({
  uri,
  headers: buildAuthorizeHeaders(publicKey)
});

export type UseOneIdentityLoginSource = (params: {
  /**
   * When `true`, the WebView session cookies are removed before every login
   * attempt, so that stale cookies left by a previous session cannot break the
   * IDP session. Defaults to `false`.
   */
  clearSessionCookies?: boolean;
  /** The login flow this source is generated for. */
  flow: LoginType;
  /**
   * When `true`, the `/authorize` redirects up to the IDP `SAMLRequest` are
   * followed natively via `getRedirects` (as in the legacy login flow) instead
   * of inside the WebView, which then directly loads the verified IDP SSO URL.
   * Intended for devices where the WebView fails to follow those redirects.
   * Defaults to `false`.
   */
  followRedirectsNatively?: boolean;
  /** The ID of the identity provider the user selected to login with. */
  idpId: string;
  /**
   * The minimum required SPID level for the authentication flow. Defaults to
   * "L2".
   */
  minAuthLevel?: AuthLevel;
  /** Handler called upon a failure during the login flow. */
  onFailure: (failure: LoginFailure) => void;
}) => {
  /**
   * Handler that restarts the login flow by generating a new login source. It
   * automatically resets the internal state and safely aborts any ongoing
   * network requests.
   */
  generateLoginSource: () => Promise<void>;
  /** The current state of the OneIdentity OIDC flow. */
  loginSourceState: LoginSourceState;
  /**
   * Handler to be passed to the WebView's `onShouldStartLoadWithRequest` prop.
   * Intercepts navigation towards the identity provider and verifies the
   * lollipop assertion-ref.
   */
  shouldBlockUrlNavigationWhileCheckingLollipop: (url: string) => boolean;
};

export const useOneIdentityLoginSource: UseOneIdentityLoginSource = ({
  clearSessionCookies = false,
  followRedirectsNatively = false,
  flow,
  idpId,
  onFailure,
  minAuthLevel = AUTH_LEVELS.L2
}) => {
  const abortControllerRef = useRef<AbortController | null>(null);

  const [loginSourceState, setLoginSourceState] = useState<LoginSourceState>({
    status: "reserving-public-key"
  });

  const dispatch = useIODispatch();
  const ephemeralKeyTag = useIOSelector(ephemeralKeyTagSelector);
  const maybeEphemeralPublicKey = useIOSelector(ephemeralPublicKeySelector);
  const mixpanelEnabled = useIOSelector(isMixpanelEnabled);
  const store = useIOStore();
  const hashedFiscalCode =
    flow === LOGIN_TYPES.AUTH
      ? undefined
      : hashedProfileFiscalCodeSelector(store.getState());
  const isFastLogin =
    flow === LOGIN_TYPES.AUTH
      ? isFastLoginEnabledSelector(store.getState())
      : isActiveSessionFastLoginEnabledSelector(store.getState());
  const oneIdentityEnv = useIOSelector(oneIdentityEnvSelector);

  const handleFailure = useCallback(
    (failure: LoginFailure) => {
      setLoginSourceState({ status: "failure", failure });
      onFailure(failure);
    },
    [onFailure]
  );

  const shouldBlockUrlNavigationWhileCheckingLollipop = useCallback(
    (url: string) => {
      if (loginSourceState.status === "verifying-assertion-ref") {
        // Lollipop assertion-ref is being verified, prevent the WebView from
        // loading the current URL.
        return true;
      }

      const urlEncodedSamlRequest = new URLParse(url, true).query?.SAMLRequest;
      if (!urlEncodedSamlRequest) {
        // Not the SAMLRequest redirect: nothing to check, let it load.
        return false;
      }

      if (
        loginSourceState.status === "one-identity-authorize" &&
        maybeEphemeralPublicKey
      ) {
        // If we encounter a SAMLRequest and we are in the authorize phase
        // intercept the flow to verify the lollipop assertion-ref.
        setLoginSourceState({
          status: "verifying-assertion-ref",
          url,
          webviewSource: loginSourceState.webviewSource
        });
        void lollipopSamlVerify(
          urlEncodedSamlRequest,
          maybeEphemeralPublicKey,
          () => {
            setLoginSourceState({
              status: "assertion-ref-verified",
              webviewSource: { uri: url }
            });
          },
          reason => {
            trackLollipopIdpLoginFailure(reason);
            handleFailure({
              kind: "assertionRefVerification",
              details: { url },
              reason
            });
          }
        );
        return true;
      }

      return false;
    },
    [handleFailure, loginSourceState, maybeEphemeralPublicKey]
  );

  const generateLoginSource = useCallback(async () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoginSourceState({ status: "reserving-public-key" });

    if (clearSessionCookies) {
      // Best effort: a failure here must not block the login, at worst the
      // flow runs with the cookies already stored.
      await CookieManager.removeSessionCookies().catch(() => undefined);
    }

    // A new ephemeral key pair is generated to guarantee
    // the public key uniqueness on every request.
    const keyResult = await regenerateEphemeralKey(
      ephemeralKeyTag,
      mixpanelEnabled,
      dispatch
    );

    if (keyResult.isErr()) {
      handleFailure({
        kind: "keyGeneration",
        details: { description: keyResult.error },
        reason: "Unable to generate ephemeral public key"
      });
      return;
    }

    const publicKey = keyResult.value;

    const reserveUrl = `${apiUrlPrefix}${reserveEndpointPath}`;
    const reserveRequestBody = buildReserveRequestBody(
      oneIdentityEnv,
      minAuthLevel,
      publicKey,
      DEFAULT_LOLLIPOP_HASH_ALGORITHM_SERVER,
      isFastLogin,
      hashedFiscalCode
    );

    const reservePromise = fetch(reserveUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reserveRequestBody),
      signal: controller.signal
    });
    const result = await jsonFetchToSchema(reservePromise, ReserveSchema);

    if (result.isErr()) {
      if (controller.signal.aborted) {
        return;
      }

      abortControllerRef.current = null;
      handleFailure({
        kind: "reserve",
        details: { url: reserveUrl },
        reason: result.error
      });
      return;
    }

    const authorizationUrl = buildAuthorizationUrl(result.value, idpId);

    if (followRedirectsNatively) {
      setLoginSourceState({ status: "following-redirects" });

      const redirectResult = await followNativeRedirectsAndVerifySaml(
        authorizationUrl,
        buildAuthorizeHeaders(publicKey),
        publicKey
      );
      // getRedirects cannot be aborted: discard the result of a flow that
      // has been restarted or unmounted in the meantime.
      if (controller.signal.aborted) {
        return;
      }

      if (redirectResult.isErr()) {
        const failure = redirectResult.error;

        if (isOneIdentityErrorUrl(failure.details.url)) {
          trackLoginOIConfigurationError(failure.details.url, flow);
        }

        abortControllerRef.current = null;
        handleFailure(failure);
        return;
      }

      abortControllerRef.current = null;
      setLoginSourceState({
        status: "assertion-ref-verified",
        webviewSource: { uri: redirectResult.value }
      });
      return;
    }

    abortControllerRef.current = null;
    setLoginSourceState({
      status: "one-identity-authorize",
      webviewSource: buildWebviewSource(authorizationUrl, publicKey)
    });
  }, [
    clearSessionCookies,
    followRedirectsNatively,
    idpId,
    ephemeralKeyTag,
    mixpanelEnabled,
    dispatch,
    oneIdentityEnv,
    minAuthLevel,
    isFastLogin,
    hashedFiscalCode,
    handleFailure,
    flow
  ]);

  useEffect(() => {
    void generateLoginSource();

    return () => abortControllerRef.current?.abort();
    // Intentionally run once on mount only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    loginSourceState,
    shouldBlockUrlNavigationWhileCheckingLollipop,
    generateLoginSource
  };
};
