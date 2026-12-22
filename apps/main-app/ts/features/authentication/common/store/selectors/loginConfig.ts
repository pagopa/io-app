import { GlobalState } from "../../../../../store/reducers/types";
import { getDeviceId } from "../../../../../utils/device";
import { isFeatureEnabled } from "../../../../../utils/featureRollout";
import {
  oneIdentityRolloutPercentageSelector,
  SMpt4RolloutPercentageSelector
} from "./remoteConfig";

export const oneIdentityEnvSelector = (state: GlobalState) =>
  state.features.loginFeatures.loginConfig.oneIdentityEnv;

/**
 * Retrieves the local feature flag for the OneIdentity login flow.
 *
 * - `true` / `false`: Forces the feature on or off locally.
 * - `undefined`: Indicates no local setting, deferring to the remote rollout.
 */
export const oneIdentityLocalFeatureFlagSelector = (state: GlobalState) =>
  state.features.loginFeatures.loginConfig.oneIdentityLocalFeatureFlag;

/**
 * Determines whether the OneIdentity login flow should be used.
 *
 * Evaluates the local flag (`true` or `false`) first. If undefined, it falls
 * back to the deterministic remote rollout percentage for this device.
 */
export const isOneIdentityLoginEnabledSelector = (state: GlobalState) => {
  const localFeatureFlag = oneIdentityLocalFeatureFlagSelector(state);
  const rolloutPercentage = oneIdentityRolloutPercentageSelector(state);
  return (
    localFeatureFlag ??
    isFeatureEnabled(getDeviceId(), rolloutPercentage, "OneIdentityRollout")
  );
};

/**
 * Retrieves the local feature flag for SMpt4.
 *
 * - `true` / `false`: Forces the feature on or off locally.
 * - `undefined`: Indicates no local setting, deferring to the remote rollout.
 */
export const SMpt4LocalFeatureFlagSelector = (state: GlobalState) =>
  state.features.loginFeatures.loginConfig.SMpt4LocalFeatureFlag;

/**
 * Determines whether SMpt4 should be used.
 *
 * Evaluates the local flag (`true` or `false`) first. If undefined, it falls
 * back to the deterministic remote rollout percentage for this device.
 */
export const isSMpt4EnabledSelector = (state: GlobalState) => {
  const localFeatureFlag = SMpt4LocalFeatureFlagSelector(state);
  const rolloutPercentage = SMpt4RolloutPercentageSelector(state);
  return (
    localFeatureFlag ??
    isFeatureEnabled(getDeviceId(), rolloutPercentage, "SMpt4Rollout")
  );
};

export const SESSION_MANAGER_BASE_PATHS = {
  V1: "/api/auth/v1",
  V2: "/api/auth/v2"
} as const;

export const sessionManagerBasePathSelector = (state: GlobalState) =>
  isSMpt4EnabledSelector(state)
    ? SESSION_MANAGER_BASE_PATHS.V2
    : SESSION_MANAGER_BASE_PATHS.V1;
