import * as O from "fp-ts/lib/Option";

import { GlobalState } from "../../../../../../store/reducers/types";
import {
  LoginConfigState,
  ONE_IDENTITY_ENVS
} from "../../reducers/loginConfig";
import {
  isOneIdentityLoginEnabledSelector,
  isSMpt4EnabledSelector,
  oneIdentityEnvSelector,
  oneIdentityLocalFeatureFlagSelector,
  SMpt4LocalFeatureFlagSelector
} from "../loginConfig";

jest.mock("../../../../../../utils/device", () => ({
  getDeviceId: () => "test-device-id"
}));

const makeState = (
  loginConfig: LoginConfigState,
  rolloutPercentage?: number,
  SMpt4RolloutPercentage?: number
): GlobalState =>
  ({
    features: { loginFeatures: { loginConfig } },
    remoteConfig:
      rolloutPercentage === undefined && SMpt4RolloutPercentage === undefined
        ? O.none
        : O.some({
            oneIdentity: { rolloutPercentage },
            SMpt4: { rolloutPercentage: SMpt4RolloutPercentage }
          })
  }) as GlobalState;

describe("oneIdentityLocalFeatureFlagSelector", () => {
  it.each([true, false, undefined])(
    "should return %s as the local feature flag value",
    value => {
      const state = makeState({
        oneIdentityLocalFeatureFlag: value,
        oneIdentityEnv: ONE_IDENTITY_ENVS.PROD,
        SMpt4LocalFeatureFlag: undefined
      });
      expect(oneIdentityLocalFeatureFlagSelector(state)).toBe(value);
    }
  );
});

describe("oneIdentityEnvSelector", () => {
  it.each([ONE_IDENTITY_ENVS.PROD, ONE_IDENTITY_ENVS.UAT])(
    "should return %s as the OneIdentity environment",
    value => {
      const state = makeState({
        oneIdentityLocalFeatureFlag: undefined,
        oneIdentityEnv: value,
        SMpt4LocalFeatureFlag: undefined
      });
      expect(oneIdentityEnvSelector(state)).toBe(value);
    }
  );
});

describe("isOneIdentityLoginEnabledSelector", () => {
  const scenarios = [
    {
      name: "the local feature flag is true, ignoring a 0% rollout",
      oneIdentityLocalFeatureFlag: true,
      rolloutPercentage: 0,
      expected: true
    },
    {
      name: "the local feature flag is false, ignoring a 100% rollout",
      oneIdentityLocalFeatureFlag: false,
      rolloutPercentage: 100,
      expected: false
    },
    {
      name: "the local feature flag is undefined and the rollout percentage is 0%",
      oneIdentityLocalFeatureFlag: undefined,
      rolloutPercentage: 0,
      expected: false
    },
    {
      name: "the local feature flag is undefined and the rollout percentage is 100%",
      oneIdentityLocalFeatureFlag: undefined,
      rolloutPercentage: 100,
      expected: true
    },
    {
      name: "the local feature flag is undefined and the remote config isn't loaded",
      oneIdentityLocalFeatureFlag: undefined,
      rolloutPercentage: undefined,
      expected: true
    }
  ];

  test.each(scenarios)(
    "should return $expected when $name",
    ({ oneIdentityLocalFeatureFlag, rolloutPercentage, expected }) => {
      const state = makeState(
        {
          oneIdentityLocalFeatureFlag,
          oneIdentityEnv: ONE_IDENTITY_ENVS.PROD,
          SMpt4LocalFeatureFlag: undefined
        },
        rolloutPercentage
      );
      expect(isOneIdentityLoginEnabledSelector(state)).toBe(expected);
    }
  );
});

describe("SMpt4LocalFeatureFlagSelector", () => {
  it.each([true, false, undefined])(
    "should return %s as the local feature flag value",
    value => {
      const state = makeState({
        oneIdentityLocalFeatureFlag: undefined,
        oneIdentityEnv: ONE_IDENTITY_ENVS.PROD,
        SMpt4LocalFeatureFlag: value
      });
      expect(SMpt4LocalFeatureFlagSelector(state)).toBe(value);
    }
  );
});

describe("isSMpt4EnabledSelector", () => {
  const scenarios = [
    {
      name: "the local feature flag is true, ignoring a 0% rollout",
      SMpt4LocalFeatureFlag: true,
      rolloutPercentage: 0,
      expected: true
    },
    {
      name: "the local feature flag is false, ignoring a 100% rollout",
      SMpt4LocalFeatureFlag: false,
      rolloutPercentage: 100,
      expected: false
    },
    {
      name: "the local feature flag is undefined and the rollout percentage is 0%",
      SMpt4LocalFeatureFlag: undefined,
      rolloutPercentage: 0,
      expected: false
    },
    {
      name: "the local feature flag is undefined and the rollout percentage is 100%",
      SMpt4LocalFeatureFlag: undefined,
      rolloutPercentage: 100,
      expected: true
    },
    {
      name: "the local feature flag is undefined and the remote config isn't loaded",
      SMpt4LocalFeatureFlag: undefined,
      rolloutPercentage: undefined,
      expected: true
    }
  ];

  test.each(scenarios)(
    "should return $expected when $name",
    ({ SMpt4LocalFeatureFlag, rolloutPercentage, expected }) => {
      const state = makeState(
        {
          oneIdentityLocalFeatureFlag: undefined,
          oneIdentityEnv: ONE_IDENTITY_ENVS.PROD,
          SMpt4LocalFeatureFlag
        },
        undefined,
        rolloutPercentage
      );
      expect(isSMpt4EnabledSelector(state)).toBe(expected);
    }
  );

  test.each([
    { oneIdentityRollout: 0, SMpt4Rollout: 100 },
    { oneIdentityRollout: 100, SMpt4Rollout: 0 }
  ])(
    "should be independent of OneIdentity (OneIdentity rollout $oneIdentityRollout%, SMpt4 rollout $SMpt4Rollout%)",
    ({ oneIdentityRollout, SMpt4Rollout }) => {
      const state = makeState(
        {
          oneIdentityLocalFeatureFlag: undefined,
          oneIdentityEnv: ONE_IDENTITY_ENVS.PROD,
          SMpt4LocalFeatureFlag: undefined
        },
        oneIdentityRollout,
        SMpt4Rollout
      );
      expect(isOneIdentityLoginEnabledSelector(state)).toBe(
        oneIdentityRollout === 100
      );
      expect(isSMpt4EnabledSelector(state)).toBe(SMpt4Rollout === 100);
    }
  );
});
