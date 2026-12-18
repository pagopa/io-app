import { createStackNavigator } from "@react-navigation/stack";
import { useMemo } from "react";

import type {
  AppParamsList,
  IOStackNavigationRouteProps
} from "../../../navigation/params/AppParamsList";

import { FeaMachineProvider } from "../machine/provider";
import { FeaFailureScreen } from "../screens/FeaFailureScreen";
import { FeaSigningScreen } from "../screens/FeaSigningScreen";
import { FeaParamsList } from "./params";
import { FEA_ROUTES } from "./routes";

const Stack = createStackNavigator<FeaParamsList>();

type Props = IOStackNavigationRouteProps<AppParamsList, typeof FEA_ROUTES.MAIN>;

/** Hosts the FEA machine and the screens it drives */
export const FeaNavigator = ({ route }: Props) => {
  const { body, returnTo } = route.params;
  // Memoised on the immutable inputs: the params also carry the nested screen
  const mainParams = useMemo(() => ({ body, returnTo }), [body, returnTo]);

  return (
    <FeaMachineProvider mainParams={mainParams}>
      <Stack.Navigator
        initialRouteName={FEA_ROUTES.SIGNING}
        screenOptions={{ gestureEnabled: false, headerShown: false }}
      >
        <Stack.Screen component={FeaSigningScreen} name={FEA_ROUTES.SIGNING} />
        <Stack.Screen component={FeaFailureScreen} name={FEA_ROUTES.FAILURE} />
      </Stack.Navigator>
    </FeaMachineProvider>
  );
};
