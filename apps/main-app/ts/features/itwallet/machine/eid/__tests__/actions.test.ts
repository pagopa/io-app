import {
  CommonActions,
  ParamListBase,
  StackNavigationState,
  StackRouter
} from "@react-navigation/native";
import _ from "lodash";
import { ActionArgs } from "xstate";

import ROUTES from "../../../../../navigation/routes";
import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { GlobalState } from "../../../../../store/reducers/types";
import { itwShowBanner } from "../../../common/store/actions/banners";
import {
  itwSetL2Fallback,
  itwSetWalletActivationFeedbackBannerData
} from "../../../common/store/actions/preferences";
import { itwSetActivationExitSurvey } from "../../../common/store/actions/ui";
import { ITW_ROUTES } from "../../../navigation/routes";
import { testEidIssuanceDeps, testMachineStore } from "../../utils/testDeps";
import {
  closeIssuanceAction,
  navigateToCiePinPreparationScreenAction,
  navigateToCredentialCatalogAction,
  navigateToWalletAction,
  storeL2FallbackAction,
  storeWalletActivationFeedbackBannerDataAction
} from "../actions";
import {
  Context,
  EidIssuanceLevel,
  EidIssuanceMode,
  InitialContext
} from "../context";
import { EidIssuanceEvents } from "../events";

type EidActionArgs = ActionArgs<Context, EidIssuanceEvents, EidIssuanceEvents>;

const baseState = appReducer(undefined, applicationChangeState("active"));

const buildArgs = ({
  mode,
  level,
  event = { type: "close" },
  credentialType
}: {
  credentialType?: string;
  event?: EidIssuanceEvents;
  level: EidIssuanceLevel;
  mode: EidIssuanceMode;
}) => {
  const dispatch = jest.fn();
  const state: GlobalState = _.cloneDeep(baseState);
  const deps = testEidIssuanceDeps({
    store: testMachineStore({ dispatch, getState: () => state })
  });
  const args = {
    context: { ...InitialContext, deps, mode, level, credentialType },
    event
  } as unknown as EidActionArgs;
  return { args, dispatch };
};

describe("navigateToCredentialCatalogAction", () => {
  test.each<{ expected: string; level: EidIssuanceLevel; name: string }>([
    {
      name: "L2 fallback",
      level: "l2-fallback",
      expected: ITW_ROUTES.L3_ONBOARDING
    },
    { name: "IT-Wallet", level: "l3", expected: ITW_ROUTES.L3_ONBOARDING },
    {
      name: "legacy Documenti su IO",
      level: "l2",
      expected: ITW_ROUTES.ONBOARDING
    }
  ])(
    "opens the correct catalogue after $name activation",
    ({ level, expected }) => {
      const { args } = buildArgs({ level, mode: "issuance" });
      const navigate = jest.spyOn(args.context.deps.navigation, "navigate");
      navigateToCredentialCatalogAction(args);
      expect(navigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
        state: {
          routes: [
            {
              name: expected,
              params: { entryPoint: ITW_ROUTES.ISSUANCE.EID_RESULT }
            }
          ]
        }
      });
    }
  );
});

// React Navigation v7 `navigate` pushes a second main navigator instead of popping back to it
describe("wallet return navigation", () => {
  test.each([
    { name: "navigateToWalletAction", action: navigateToWalletAction },
    { name: "closeIssuanceAction", action: closeIssuanceAction }
  ])("$name pops back to the existing wallet", ({ action }) => {
    const { args } = buildArgs({ level: "l3", mode: "issuance" });
    const { navigation } = args.context.deps;
    const popTo = jest.spyOn(navigation, "popTo");
    const navigate = jest.spyOn(navigation, "navigate");
    action(args);
    expect(popTo).toHaveBeenCalledWith(
      ROUTES.MAIN,
      expect.objectContaining({ screen: ROUTES.WALLET_HOME })
    );
    expect(navigate).not.toHaveBeenCalled();
  });
});

describe("back target navigation", () => {
  it("pops back to an existing screen instead of pushing a duplicate", () => {
    const { PIN_SCREEN, PREPARATION } = ITW_ROUTES.IDENTIFICATION.CIE;
    const routeNames = [PREPARATION.PIN_SCREEN, PIN_SCREEN];
    const config = { routeNames, routeParamList: {}, routeGetIdList: {} };
    const router = StackRouter({});
    const state = router.getStateForAction(
      router.getInitialState(config),
      CommonActions.navigate(PIN_SCREEN),
      config
    ) as StackNavigationState<ParamListBase>;

    const { args } = buildArgs({ level: "l3", mode: "issuance" });
    const navigate = jest.spyOn(args.context.deps.navigation, "navigate");
    navigateToCiePinPreparationScreenAction(args);
    const [, { screen, pop }] = navigate.mock.calls[0] as unknown as [
      string,
      { pop?: boolean; screen: string }
    ];

    const nextState = router.getStateForAction(
      state,
      { type: "NAVIGATE", payload: { name: screen, pop } },
      config
    );
    expect(nextState?.routes.map(({ name }) => name)).toEqual([
      PREPARATION.PIN_SCREEN
    ]);
  });
});

describe("storeL2FallbackAction", () => {
  test.each<{
    expected: boolean;
    level: EidIssuanceLevel;
    mode: EidIssuanceMode;
    name: string;
  }>([
    {
      name: "fallback activation",
      mode: "issuance",
      level: "l2-fallback",
      expected: true
    },
    {
      name: "standard L2 activation",
      mode: "issuance",
      level: "l2",
      expected: false
    },
    { name: "L3 activation", mode: "issuance", level: "l3", expected: false },
    { name: "L3 upgrade", mode: "upgrade", level: "l3", expected: false },
    { name: "L3 reissuance", mode: "reissuance", level: "l3", expected: false }
  ])("records fallback provenance for $name", ({ mode, level, expected }) => {
    const { args, dispatch } = buildArgs({ mode, level });
    storeL2FallbackAction(args);
    expect(dispatch).toHaveBeenCalledWith(itwSetL2Fallback(expected));
  });

  it("preserves fallback provenance during L2 reissuance", () => {
    const { args, dispatch } = buildArgs({ mode: "reissuance", level: "l2" });
    storeL2FallbackAction(args);
    expect(dispatch).not.toHaveBeenCalled();
  });
});

describe("closeIssuanceAction", () => {
  test.each([
    { name: "activation", mode: "issuance" },
    { name: "upgrade", mode: "upgrade" }
  ] as const)(
    "returns to IT-Wallet settings from the $name intro",
    ({ mode }) => {
      const { args, dispatch } = buildArgs({
        mode,
        level: "l3",
        event: { type: "close", surveyStep: "intro" }
      });
      const { navigation } = args.context.deps;
      jest.spyOn(navigation, "getState").mockReturnValue({
        ...navigation.getState(),
        index: 1,
        routes: [
          {
            key: "main",
            name: ROUTES.MAIN,
            state: { routes: [{ name: ROUTES.WALLET_HOME }] }
          },
          {
            key: "itw",
            name: ITW_ROUTES.MAIN,
            state: {
              index: 1,
              routes: [
                { name: ITW_ROUTES.SETTINGS },
                { name: ITW_ROUTES.DISCOVERY.INFO }
              ]
            }
          }
        ]
      });
      const navigate = jest.spyOn(navigation, "navigate");
      const popTo = jest.spyOn(navigation, "popTo");

      closeIssuanceAction(args);

      expect(navigate).toHaveBeenCalledWith(ITW_ROUTES.MAIN, {
        screen: ITW_ROUTES.SETTINGS,
        pop: true
      });
      expect(popTo).not.toHaveBeenCalled();
      expect(dispatch).not.toHaveBeenCalled();
    }
  );

  // SIW-5526: the eID reissuance surveys have been removed
  test.each<{ level: EidIssuanceLevel; name: string }>([
    { name: "Documenti su IO (L2)", level: "l2" },
    { name: "IT-Wallet (L3)", level: "l3" }
  ])("does not show any survey on $name reissuance exit", ({ level }) => {
    const { args, dispatch } = buildArgs({
      mode: "reissuance",
      level,
      event: { type: "close", surveyStep: "select_method" }
    });
    closeIssuanceAction(args);
    expect(dispatch).not.toHaveBeenCalled();
  });

  // SIW-4993: the IT-Wallet activation exit survey must never leak into Documenti su IO flows
  test.each<{ level: EidIssuanceLevel; name: string }>([
    { name: "Documenti su IO (L2)", level: "l2" },
    { name: "Documenti su IO fallback from IT-Wallet", level: "l2-fallback" }
  ])("does not show any survey on $name issuance exit", ({ level }) => {
    const { args, dispatch } = buildArgs({
      mode: "issuance",
      level,
      event: { type: "close", surveyStep: "select_method" }
    });
    closeIssuanceAction(args);
    expect(dispatch).not.toHaveBeenCalledWith(
      itwSetActivationExitSurvey({ step: "select_method" })
    );
  });

  it("shows the activation exit survey on IT-Wallet (L3) issuance exit", () => {
    const { args, dispatch } = buildArgs({
      mode: "issuance",
      level: "l3",
      event: { type: "close", surveyStep: "select_method" }
    });
    closeIssuanceAction(args);
    expect(dispatch).toHaveBeenCalledWith(
      itwSetActivationExitSurvey({ step: "select_method" })
    );
  });
});

describe("storeWalletActivationFeedbackBannerDataAction", () => {
  test.each<{ level: EidIssuanceLevel; mode: EidIssuanceMode; name: string }>([
    {
      name: "Documenti su IO fallback",
      mode: "issuance",
      level: "l2-fallback"
    },
    { name: "Documenti su IO", mode: "issuance", level: "l2" },
    { name: "Documenti su IO reissuance", mode: "reissuance", level: "l2" },
    { name: "IT-Wallet reissuance", mode: "reissuance", level: "l3" }
  ])(
    "does not show the IT-Wallet activation banner for $name",
    ({ mode, level }) => {
      const { args, dispatch } = buildArgs({
        mode,
        level,
        credentialType: "mDL"
      });
      storeWalletActivationFeedbackBannerDataAction(args);
      expect(dispatch).not.toHaveBeenCalledWith(
        itwShowBanner("activationSuccessFeedback")
      );
    }
  );

  test.each<{
    credentialType?: string;
    docStatus: "active" | "not_active";
    mode: EidIssuanceMode;
    name: string;
  }>([
    {
      name: "standard activation",
      mode: "issuance",
      docStatus: "not_active"
    },
    {
      name: "activation from a credential",
      mode: "issuance",
      credentialType: "mDL",
      docStatus: "not_active"
    },
    { name: "upgrade", mode: "upgrade", docStatus: "active" }
  ])(
    "shows the IT-Wallet activation banner for $name",
    ({ mode, credentialType, docStatus }) => {
      const { args, dispatch } = buildArgs({
        mode,
        level: "l3",
        credentialType
      });
      storeWalletActivationFeedbackBannerDataAction(args);
      expect(dispatch).toHaveBeenCalledWith(
        itwSetWalletActivationFeedbackBannerData({
          docStatus,
          authMethod: ""
        })
      );
      expect(dispatch).toHaveBeenCalledWith(
        itwShowBanner("activationSuccessFeedback")
      );
    }
  );
});
