import { CgnFeaturedOpportunity } from "@io-app/api-types/generated/definitions/content/CgnFeaturedOpportunity";
import { act, fireEvent } from "@testing-library/react-native";
import I18n from "i18next";
import { createStore } from "redux";
import { getType } from "typesafe-actions";

import { remoteLoading } from "../../../../../../common/model/RemoteValue";
import { setLocale } from "../../../../../../i18n";
import { useIONavigation } from "../../../../../../navigation/params/AppParamsList";
import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import * as remoteConfigSelectors from "../../../../../../store/reducers/backendStatus/remoteConfig";
import { GlobalState } from "../../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import CGN_ROUTES from "../../../navigation/routes";
import { cgnFeaturedOpportunities } from "../../../store/actions/merchants";
import CgnMerchantsCategoriesSelectionScreen, {
  CgnMerchantsHomeTabRoutes
} from "../CgnMerchantsCategoriesSelectionScreen";

jest.mock("../../../../../../navigation/params/AppParamsList", () => ({
  useIONavigation: jest.fn()
}));

jest.mock("../../../hooks/useDisableRootNavigatorGesture", () => ({
  useDisableRootNavigatorGesture: jest.fn()
}));

jest.mock("../../../components/CgnAnimatedBackground", () => {
  const React = require("react");
  const { View } = require("react-native");

  return {
    CgnAnimatedBackground: () =>
      React.createElement(View, {
        testID: "cgn-animated-background-mock"
      })
  };
});

const globalState = appReducer(undefined, applicationChangeState("active"));

const defaultState: GlobalState = {
  ...globalState,
  bonus: {
    ...globalState.bonus,
    cgn: {
      ...globalState.bonus.cgn
    }
  }
};

const renderComponent = (state: GlobalState) => {
  const store = createStore(appReducer, state as any);

  return renderScreenWithNavigationStoreContext(
    CgnMerchantsCategoriesSelectionScreen,
    CGN_ROUTES.DETAILS.MERCHANTS.CATEGORIES,
    {},
    store
  );
};

const mockNavigate = jest.fn();
(useIONavigation as jest.Mock).mockReturnValue({ navigate: mockNavigate });

describe("CgnMerchantsCategoriesSelectionScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    setLocale("it");
  });

  it("should render the tab labels in the locale set after module import", () => {
    setLocale("en");
    const { getByText } = renderComponent(defaultState);

    expect(
      getByText(I18n.t("bonus.cgn.merchantsList.tabs.perInitiative"))
    ).toBeTruthy();
    expect(
      getByText(I18n.t("bonus.cgn.merchantsList.tabs.perMerchant"))
    ).toBeTruthy();
  });

  it("should render correctly", () => {
    const component = renderComponent(defaultState);
    expect(component).toBeTruthy();
  });

  it("should not render the featured opportunities section when no opportunities are configured", () => {
    const { queryByTestId } = renderComponent(defaultState);

    expect(queryByTestId("CgnFeaturedOpportunitiesSection")).toBeNull();
    expect(queryByTestId("CgnFeaturedOpportunitiesSkeleton")).toBeNull();
  });

  it("should render the featured opportunities heading and skeleton while they are loading", () => {
    jest
      .spyOn(remoteConfigSelectors, "cgnFeaturedOpportunitiesSelector")
      .mockReturnValue([
        {
          merchantId: "merchant-1",
          discountId: "discount-1"
        } as CgnFeaturedOpportunity
      ]);
    const { getByRole, getByTestId, queryByTestId } = renderComponent({
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          featuredOpportunities: remoteLoading
        }
      }
    });

    expect(
      getByRole("header", {
        name: I18n.t("bonus.cgn.merchantsList.featuredOpportunities.title")
      })
    ).toBeTruthy();
    expect(getByTestId("CgnFeaturedOpportunitiesSkeleton")).toBeTruthy();
    expect(queryByTestId("CgnFeaturedOpportunities")).toBeNull();
  });

  it("should not render the featured opportunities skeleton when no references are configured", () => {
    jest
      .spyOn(remoteConfigSelectors, "cgnFeaturedOpportunitiesSelector")
      .mockReturnValue([]);
    const { queryByTestId } = renderComponent({
      ...defaultState,
      bonus: {
        ...defaultState.bonus,
        cgn: {
          ...defaultState.bonus.cgn,
          featuredOpportunities: remoteLoading
        }
      }
    });

    expect(queryByTestId("CgnFeaturedOpportunitiesSkeleton")).toBeNull();
  });

  it("should not request featured opportunities again when the references content is unchanged", () => {
    const references = [
      {
        merchantId: "merchant-1",
        discountId: "discount-1"
      } as CgnFeaturedOpportunity
    ];
    const selectorSpy = jest
      .spyOn(remoteConfigSelectors, "cgnFeaturedOpportunitiesSelector")
      .mockImplementation(() =>
        references.map(reference => ({ ...reference }))
      );
    const store = createStore(appReducer, defaultState as any);
    const dispatchSpy = jest.spyOn(store, "dispatch");
    renderScreenWithNavigationStoreContext(
      CgnMerchantsCategoriesSelectionScreen,
      CGN_ROUTES.DETAILS.MERCHANTS.CATEGORIES,
      {},
      store
    );
    const countFeaturedRequests = () =>
      dispatchSpy.mock.calls.filter(
        ([action]) => action.type === getType(cgnFeaturedOpportunities.request)
      ).length;
    expect(countFeaturedRequests()).toBe(1);

    act(() => {
      store.dispatch({ type: "UNRELATED_ACTION" } as any);
    });

    expect(countFeaturedRequests()).toBe(1);
    selectorSpy.mockRestore();
    dispatchSpy.mockRestore();
  });

  it("should render the tab navigation with categories and merchants tabs", () => {
    const { getByTestId } = renderComponent(defaultState);

    expect(
      getByTestId(
        `cgn-merchants-tab-${CgnMerchantsHomeTabRoutes.CGN_CATEGORIES}`
      )
    ).toBeTruthy();
    expect(
      getByTestId(
        `cgn-merchants-tab-${CgnMerchantsHomeTabRoutes.CGN_MERCHANTS_ALL}`
      )
    ).toBeTruthy();
  });

  it.each([
    {
      name: "categories",
      tab: CgnMerchantsHomeTabRoutes.CGN_CATEGORIES
    },
    {
      name: "merchants",
      tab: CgnMerchantsHomeTabRoutes.CGN_MERCHANTS_ALL
    }
  ])("opens search from the inline searchbar in the $name tab", ({ tab }) => {
    const { getByRole, getByTestId, queryByTestId } =
      renderComponent(defaultState);

    fireEvent.press(getByTestId(`cgn-merchants-tab-${tab}`));
    fireEvent.press(
      getByRole("button", {
        name: I18n.t("bonus.cgn.merchantSearch.input.placeholder")
      })
    );

    expect(mockNavigate).toHaveBeenCalledWith(CGN_ROUTES.DETAILS.MAIN, {
      screen: CGN_ROUTES.DETAILS.MERCHANTS.SEARCH
    });
    expect(queryByTestId("search-button")).toBeNull();
    expect(
      getByRole("button", {
        name: I18n.t("global.accessibility.contextualHelp.open.label")
      })
    ).toBeTruthy();
  });

  it("should navigate to categories screen when categories tab is pressed", () => {
    const { getByTestId, getByText } = renderComponent(defaultState);

    const categoriesTab = getByTestId(
      `cgn-merchants-tab-${CgnMerchantsHomeTabRoutes.CGN_CATEGORIES}`
    );

    fireEvent.press(categoriesTab);

    expect(
      getByText(I18n.t("bonus.cgn.merchantsList.tabs.perMerchant"))
    ).toBeTruthy();
  });
});
