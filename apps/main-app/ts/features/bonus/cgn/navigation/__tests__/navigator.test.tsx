import { CommonActions } from "@react-navigation/native";
import { act } from "@testing-library/react-native";
import { createStore } from "redux";

import { navigationRef } from "../../../../../navigation/NavigationService";
import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import { CgnDetailsNavigator } from "../navigator";
import CGN_ROUTES from "../routes";

it("opens and closes the code modal without transitioning the merchant stack", () => {
  const { MERCHANTS } = CGN_ROUTES.DETAILS;
  const store = createStore(appReducer);
  store.dispatch(applicationChangeState("active"));
  renderScreenWithNavigationStoreContext(
    CgnDetailsNavigator,
    CGN_ROUTES.DETAILS.MAIN,
    { screen: MERCHANTS.DISCOUNT_MAIN },
    store
  );
  const navigation = navigationRef.current;
  if (!navigation) {
    throw new Error("Navigation container is not mounted");
  }
  const merchantStackRoutes = () =>
    navigation.getRootState().routes[0].state?.routes.map(route => route.key);
  const before = merchantStackRoutes();
  expect(navigation.getCurrentRoute()?.name).toBe(MERCHANTS.DISCOUNT);

  act(() =>
    navigation.dispatch(CommonActions.navigate(MERCHANTS.DISCOUNT_CODE))
  );
  expect(navigation.getCurrentRoute()?.name).toBe(MERCHANTS.DISCOUNT_CODE);
  expect(merchantStackRoutes()).toEqual(before);

  act(() => navigation.goBack());
  expect(navigation.getCurrentRoute()?.name).toBe(MERCHANTS.DISCOUNT);
});
