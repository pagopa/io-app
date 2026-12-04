import { IODimensions } from "@io-app/design-system";
import { NonEmptyString } from "@pagopa/ts-commons/lib/strings";
import { fireEvent, render } from "@testing-library/react-native";
import I18n from "i18next";
import { FlatList, Platform, StyleSheet } from "react-native";

import { ResolvedCgnFeaturedOpportunity } from "../../../store/actions/merchants";
import { CgnFeaturedOpportunities } from "../CgnFeaturedOpportunities";

const makeOpportunity = (index: number): ResolvedCgnFeaturedOpportunity => ({
  merchant: {
    id: `merchant-${index}` as NonEmptyString,
    name: `Partner ${index}` as NonEmptyString,
    discounts: [],
    allNationalAddresses: false
  },
  discount: {
    id: `discount-${index}` as NonEmptyString,
    name: `Description ${index}` as NonEmptyString,
    startDate: new Date("2020-01-01"),
    endDate: new Date("2099-12-31"),
    productCategories: []
  }
});

describe("CgnFeaturedOpportunities", () => {
  afterEach(() => jest.restoreAllMocks());

  test.each([
    {
      name: "no configured opportunities",
      isLoading: false,
      hasConfiguredOpportunities: false,
      showSkeleton: false
    },
    {
      name: "loading without configured opportunities",
      isLoading: true,
      hasConfiguredOpportunities: false,
      showSkeleton: false
    },
    {
      name: "loading configured opportunities",
      isLoading: true,
      hasConfiguredOpportunities: true,
      showSkeleton: true
    },
    {
      name: "no available configured opportunities",
      isLoading: false,
      hasConfiguredOpportunities: true,
      showSkeleton: false
    }
  ])(
    "handles $name",
    ({ isLoading, hasConfiguredOpportunities, showSkeleton }) => {
      const { queryByTestId } = render(
        <CgnFeaturedOpportunities
          hasConfiguredOpportunities={hasConfiguredOpportunities}
          isLoading={isLoading}
          onSelect={jest.fn()}
          opportunities={[]}
        />
      );

      expect(queryByTestId("CgnFeaturedOpportunities")).toBeNull();
      expect(!!queryByTestId("CgnFeaturedOpportunitiesSkeleton")).toBe(
        showSkeleton
      );
    }
  );

  test.each([
    { name: "loaded", isLoading: false },
    { name: "refreshing", isLoading: true }
  ])(
    "renders the section title and the opportunities when $name",
    ({ isLoading }) => {
      const { getByTestId, getByText, queryByTestId } = render(
        <CgnFeaturedOpportunities
          hasConfiguredOpportunities
          isLoading={isLoading}
          onSelect={jest.fn()}
          opportunities={[makeOpportunity(1)]}
        />
      );

      expect(getByTestId("CgnFeaturedOpportunities")).toBeTruthy();
      expect(queryByTestId("CgnFeaturedOpportunitiesSkeleton")).toBeNull();
      expect(
        getByText(I18n.t("bonus.cgn.merchantsList.featuredOpportunities.title"))
      ).toBeTruthy();
      expect(getByText("Partner 1")).toBeTruthy();
      expect(getByText("Description 1")).toBeTruthy();
    }
  );

  it("does not add trailing scroll space after a single opportunity", () => {
    const { UNSAFE_getByType } = render(
      <CgnFeaturedOpportunities
        hasConfiguredOpportunities
        isLoading={false}
        onSelect={jest.fn()}
        opportunities={[makeOpportunity(1)]}
      />
    );

    expect(
      UNSAFE_getByType(FlatList).props.ListFooterComponent
    ).toBeUndefined();
  });

  it("renders at most 3 opportunities", () => {
    const opportunities = [1, 2, 3, 4, 5].map(makeOpportunity);

    const { getByText, queryByText } = render(
      <CgnFeaturedOpportunities
        hasConfiguredOpportunities
        isLoading={false}
        onSelect={jest.fn()}
        opportunities={opportunities}
      />
    );

    expect(getByText("Partner 1")).toBeTruthy();
    expect(getByText("Partner 2")).toBeTruthy();
    expect(getByText("Partner 3")).toBeTruthy();
    expect(queryByText("Partner 4")).toBeNull();
    expect(queryByText("Partner 5")).toBeNull();
  });

  it("keeps the screen gutter after the last opportunity when scrolling to the end", () => {
    const { getByTestId } = render(
      <CgnFeaturedOpportunities
        hasConfiguredOpportunities
        isLoading={false}
        onSelect={jest.fn()}
        opportunities={[makeOpportunity(1), makeOpportunity(2)]}
      />
    );

    const list = getByTestId("CgnFeaturedOpportunities");
    expect(StyleSheet.flatten(list.props.contentContainerStyle)).toMatchObject({
      paddingHorizontal: IODimensions.padding.screen.default
    });
  });

  it("requests the original merchant logo URL including its query on Android", () => {
    jest.replaceProperty(Platform, "OS", "android");
    const opportunity = makeOpportunity(1);
    const uri = "https://example.com/logo?id=42&v=1" as NonEmptyString;
    const { getByTestId } = render(
      <CgnFeaturedOpportunities
        hasConfiguredOpportunities
        isLoading={false}
        onSelect={jest.fn()}
        opportunities={[
          {
            ...opportunity,
            merchant: { ...opportunity.merchant, imageUrl: uri }
          }
        ]}
      />
    );

    expect(getByTestId("avatar_image").props.source).toEqual({ uri });
  });

  it("stretches cards with and without a logo to fill the carousel row", () => {
    const first = makeOpportunity(1);
    const second = makeOpportunity(2);
    const withLogo = {
      ...second,
      merchant: {
        ...second.merchant,
        imageUrl: "https://example.com/logo.png" as NonEmptyString
      }
    };
    const { getByTestId, getByText } = render(
      <CgnFeaturedOpportunities
        hasConfiguredOpportunities
        isLoading={false}
        onSelect={jest.fn()}
        opportunities={[first, withLogo]}
      />
    );

    for (const { merchant, discount } of [first, withLogo]) {
      expect(
        getByTestId(`cgn-opportunity-${merchant.id}-${discount.id}`)
      ).toHaveStyle({
        flexGrow: 1
      });
      expect(getByText(merchant.name).props.numberOfLines).toBe(1);
    }
    expect(getByTestId("avatar_image")).toHaveStyle({ resizeMode: "cover" });
  });

  it.each([
    {
      name: "uses the opportunity description when available",
      description: "Save 20% on your purchase" as NonEmptyString,
      expected: "Save 20% on your purchase"
    },
    {
      name: "falls back to the opportunity name when the description is missing",
      description: undefined,
      expected: "Description 1"
    }
  ])("$name", ({ description, expected }) => {
    const opportunity = makeOpportunity(1);
    const onSelect = jest.fn();
    const resolvedOpportunity = {
      ...opportunity,
      discount: { ...opportunity.discount, description }
    };
    const { getByText, getByRole } = render(
      <CgnFeaturedOpportunities
        hasConfiguredOpportunities
        isLoading={false}
        onSelect={onSelect}
        opportunities={[resolvedOpportunity]}
      />
    );

    const descriptionText = getByText(expected);
    expect(descriptionText.props.numberOfLines).toBe(1);
    expect(StyleSheet.flatten(descriptionText.props.style)).toMatchObject({
      fontSize: 12
    });
    fireEvent.press(getByRole("button", { name: `Partner 1. ${expected}` }));
    expect(onSelect).toHaveBeenCalledWith(resolvedOpportunity);
  });

  it("selects the resolved merchant and discount when pressed", () => {
    const onSelect = jest.fn();
    const opportunity = makeOpportunity(1);
    const { getByLabelText } = render(
      <CgnFeaturedOpportunities
        hasConfiguredOpportunities
        isLoading={false}
        onSelect={onSelect}
        opportunities={[opportunity]}
      />
    );

    fireEvent.press(getByLabelText("Partner 1. Description 1"));

    expect(onSelect).toHaveBeenCalledWith(opportunity);
    expect(
      getByLabelText("Partner 1. Description 1").props.accessibilityRole
    ).toBe("button");
  });
});
