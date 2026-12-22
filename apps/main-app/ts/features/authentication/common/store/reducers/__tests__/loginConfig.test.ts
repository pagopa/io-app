import { createStore } from "redux";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import {
  setOneIdentityEnv,
  setOneIdentityLocalFeatureFlag,
  setSMpt4LocalFeatureFlag
} from "../../actions/loginConfig";
import {
  CURRENT_REDUX_LOGIN_CONFIG_STORE_VERSION,
  ONE_IDENTITY_ENVS,
  persistConfig
} from "../loginConfig";

describe("loginConfig reducer", () => {
  it("should have the expected persist config", () => {
    expect(persistConfig.key).toBe("loginConfig");
    expect(persistConfig.version).toBe(
      CURRENT_REDUX_LOGIN_CONFIG_STORE_VERSION
    );
    expect(persistConfig.whitelist).toStrictEqual([
      "oneIdentityLocalFeatureFlag",
      "oneIdentityEnv",
      "SMpt4LocalFeatureFlag"
    ]);
  });

  it("should have initial state", () => {
    const state = appReducer(undefined, applicationChangeState("active"));

    expect(state.features.loginFeatures.loginConfig).toEqual({
      oneIdentityLocalFeatureFlag: undefined,
      oneIdentityEnv: ONE_IDENTITY_ENVS.PROD,
      SMpt4LocalFeatureFlag: undefined
    });
  });

  it.each([true, false, undefined])(
    "should handle setOneIdentityLocalFeatureFlag action with %s",
    value => {
      const state = appReducer(undefined, applicationChangeState("active"));
      const store = createStore(appReducer, state as any);

      store.dispatch(setOneIdentityLocalFeatureFlag(value));

      expect(store.getState().features.loginFeatures.loginConfig).toEqual({
        oneIdentityLocalFeatureFlag: value,
        oneIdentityEnv: ONE_IDENTITY_ENVS.PROD,
        SMpt4LocalFeatureFlag: undefined
      });
    }
  );

  it.each([ONE_IDENTITY_ENVS.PROD, ONE_IDENTITY_ENVS.UAT])(
    "should handle setOneIdentityEnv action with %s",
    value => {
      const state = appReducer(undefined, applicationChangeState("active"));
      const store = createStore(appReducer, state as any);

      store.dispatch(setOneIdentityEnv(value));

      expect(store.getState().features.loginFeatures.loginConfig).toEqual({
        oneIdentityLocalFeatureFlag: undefined,
        oneIdentityEnv: value,
        SMpt4LocalFeatureFlag: undefined
      });
    }
  );

  it.each([true, false, undefined])(
    "should handle setSMpt4LocalFeatureFlag action with %s",
    value => {
      const state = appReducer(undefined, applicationChangeState("active"));
      const store = createStore(appReducer, state as any);

      store.dispatch(setSMpt4LocalFeatureFlag(value));

      expect(store.getState().features.loginFeatures.loginConfig).toEqual({
        oneIdentityLocalFeatureFlag: undefined,
        oneIdentityEnv: ONE_IDENTITY_ENVS.PROD,
        SMpt4LocalFeatureFlag: value
      });
    }
  );
});
