import { CommonActions } from "@react-navigation/native";

import type { useIONavigation } from "../../../navigation/params/AppParamsList";
import type { Context } from "./context";

import { FeaFlowInput, FeaResultParams } from "../navigation/params";
import { FEA_ROUTES } from "../navigation/routes";

export const createActionsImplementation = (
  navigation: ReturnType<typeof useIONavigation>,
  mainParams: FeaFlowInput
) => ({
  closeFlow: () => navigation.goBack(),
  navigateToFailure: () =>
    navigation.navigate(FEA_ROUTES.MAIN, {
      ...mainParams,
      screen: FEA_ROUTES.FAILURE
    }),
  navigateToSigning: () =>
    navigation.navigate(FEA_ROUTES.MAIN, {
      ...mainParams,
      pop: true,
      screen: FEA_ROUTES.SIGNING
    }),
  returnPackage: ({ context }: { context: Context }) => {
    const params: FeaResultParams = {
      feaHeaders: context.feaPackage?.headers
    };
    const { name, screen } = mainParams.returnTo;
    // pop goes back to the existing caller route, closing the FEA flow
    navigation.dispatch(
      CommonActions.navigate({
        name,
        params: screen === undefined ? params : { screen, params },
        pop: true
      })
    );
  }
});
