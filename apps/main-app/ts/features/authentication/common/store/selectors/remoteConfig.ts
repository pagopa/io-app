import { remoteConfigSelector } from "../../../../../store/reducers/backendStatus/remoteConfig";
import { GlobalState } from "../../../../../store/reducers/types";
import { isTestEnv } from "../../../../../utils/environment";
import { serializedToUndefined } from "../../../../../utils/serializedOption";
import { OneIdentityEnv } from "../reducers/loginConfig";
import { oneIdentityEnvSelector } from "./loginConfig";

const oneIdentityRemoteConfigSelector = (state: GlobalState) =>
  serializedToUndefined(remoteConfigSelector(state))?.oneIdentity;

/**
 * Retrieves the remote rollout percentage (0-100) for the OneIdentity login.
 *
 * Defaults to `100` (enabled) if the remote configuration is not yet loaded or
 * if the field is missing.
 */
export const oneIdentityRolloutPercentageSelector = (state: GlobalState) => {
  const oneIdentityConfig = oneIdentityRemoteConfigSelector(state);
  return oneIdentityConfig?.rolloutPercentage ?? 100;
};

/**
 * Stable empty array reference, so the selector doesn't return a new array on
 * every call when the field is missing (which would break memoization).
 */
const EMPTY_ALLOWED_CIE_ORIGINS: ReadonlyArray<string> = [];

/**
 * Retrieves the list of allowed CIE origins for the OneIdentity login.
 *
 * Defaults to an empty array (no origin allowed) if the remote configuration is
 * not yet loaded or if the field is missing, so CIE ID login is blocked until a
 * valid list is received from the remote config.
 */
export const oneIdentityAllowedCieOriginsSelector = (state: GlobalState) => {
  const oneIdentityConfig = oneIdentityRemoteConfigSelector(state);
  return oneIdentityConfig?.allowedCieOrigins ?? EMPTY_ALLOWED_CIE_ORIGINS;
};

/**
 * Whether the OneIdentity CIE + PIN login follows the `/authorize` redirects up
 * to the CIE IDP `SAMLRequest` natively instead of inside the WebView.
 *
 * Defaults to `false` (WebView) if the remote configuration is not yet loaded
 * or if the field is missing.
 */
export const oneIdentityCieNativeRedirectsEnabledSelector = (
  state: GlobalState
) => oneIdentityRemoteConfigSelector(state)?.cieNativeRedirectsEnabled ?? false;

/**
 * Whether the OneIdentity CIE + PIN login on Android removes the WebView
 * session cookies before every login attempt.
 *
 * Defaults to `false` (cookies kept) if the remote configuration is not yet
 * loaded or if the field is missing.
 */
export const oneIdentityCieAndroidClearSessionCookiesEnabledSelector = (
  state: GlobalState
) =>
  oneIdentityRemoteConfigSelector(state)
    ?.cieAndroidClearSessionCookiesEnabled ?? false;

type OneIdentityEnvConfig = {
  idpFriendlyNamesUrl: string;
  idpsUrl: string;
};

/** OneIdentity fallback configurations for each environment. */
const FALLBACK_ONE_IDENTITY_CONFIG: Record<
  OneIdentityEnv,
  OneIdentityEnvConfig
> = {
  prod: {
    idpsUrl: "https://io.oneid.pagopa.it/idps",
    idpFriendlyNamesUrl:
      "https://assets.io.oneid.pagopa.it/assets/idpFriendlyNameList.json"
  },
  uat: {
    idpsUrl: "https://uat.io.oneid.pagopa.it/idps",
    idpFriendlyNamesUrl:
      "https://assets.uat.io.oneid.pagopa.it/assets/idpFriendlyNameList.json"
  }
};

/** Creates a selector for a specific OneIdentity environment field. */
const makeOneIdentityEnvFieldSelector =
  (field: keyof OneIdentityEnvConfig) => (state: GlobalState) => {
    const env = oneIdentityEnvSelector(state);
    const oneIdentityConfig = oneIdentityRemoteConfigSelector(state);

    return (
      oneIdentityConfig?.environments?.[env]?.[field] ??
      FALLBACK_ONE_IDENTITY_CONFIG[env][field]
    );
  };

/** Retrieves the URL of the OneIdentity IDP list for the current environment. */
export const oneIdentityIdpsUrlSelector =
  makeOneIdentityEnvFieldSelector("idpsUrl");

/**
 * Retrieves the URL of the OneIdentity IDP friendly names for the current
 * environment.
 */
export const oneIdentityIdpFriendlyNamesUrlSelector =
  makeOneIdentityEnvFieldSelector("idpFriendlyNamesUrl");

const SMpt4RemoteConfigSelector = (state: GlobalState) =>
  serializedToUndefined(remoteConfigSelector(state))?.SMpt4;

/**
 * Retrieves the remote rollout percentage (0-100) for SMpt4.
 *
 * Defaults to `100` (enabled) if the remote configuration is not yet loaded or
 * if the field is missing.
 */
export const SMpt4RolloutPercentageSelector = (state: GlobalState) =>
  SMpt4RemoteConfigSelector(state)?.rolloutPercentage ?? 100;

export const testable = isTestEnv
  ? {
      FALLBACK_ONE_IDENTITY_CONFIG
    }
  : undefined;
