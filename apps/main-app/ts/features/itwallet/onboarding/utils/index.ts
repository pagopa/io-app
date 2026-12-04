import {
  NavigationProp,
  NavigationState,
  ParamListBase,
  PartialState
} from "@react-navigation/native";

/** Route params shared by the credentials catalogue screens */
export type ItwCredentialsCatalogueParams = {
  /**
   * Screen the catalogue was opened from, for analytics. Set it when the
   * navigation resets the stack and removes that screen
   */
  entryPoint?: string;
};

type NestedRoute = NavigationState["routes"][number];

const getFocusedRouteName = (route: NestedRoute): string => {
  const nested = route.state as
    | NavigationState
    | PartialState<NavigationState>
    | undefined;
  if (!nested?.routes.length) {
    return route.name;
  }
  const index = nested.index ?? nested.routes.length - 1;
  return getFocusedRouteName(nested.routes[index] as NestedRoute);
};

/**
 * Returns the name of the screen displayed before the current one, looking up
 * the parent navigators when the current screen is the first of its stack.
 */
export const getPreviousRouteName = (
  navigation: NavigationProp<ParamListBase> | undefined
): string | undefined => {
  if (!navigation) {
    return undefined;
  }
  const state = navigation.getState();
  // Only stacks keep the previous screens: in a tab navigator a lower index is
  // just another tab
  if (state?.type === "stack" && state.index > 0) {
    return getFocusedRouteName(state.routes[state.index - 1]);
  }
  return getPreviousRouteName(navigation.getParent());
};
