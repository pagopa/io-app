import { IODimensions, ListItemHeader, VSpacer } from "@io-app/design-system";
import I18n from "i18next";
import { View } from "react-native";

import {
  FeaturedServicesCarousel,
  FeaturedServicesCarouselSkeleton
} from "../../../../services/home/components/FeaturedServicesCarousel";
import {
  CGN_FEATURED_OPPORTUNITIES_MAX_ITEMS,
  ResolvedCgnFeaturedOpportunity
} from "../../store/actions/merchants";

const SECTION_BOTTOM_SPACING = 24;

const SectionHeader = () => (
  <ListItemHeader
    accessibilityLabel={I18n.t(
      "bonus.cgn.merchantsList.featuredOpportunities.title"
    )}
    label={I18n.t("bonus.cgn.merchantsList.featuredOpportunities.title")}
  />
);

export const CgnFeaturedOpportunities = ({
  hasConfiguredOpportunities,
  isLoading,
  opportunities,
  onSelect
}: {
  hasConfiguredOpportunities: boolean;
  isLoading: boolean;
  onSelect: (opportunity: ResolvedCgnFeaturedOpportunity) => void;
  opportunities: ReadonlyArray<ResolvedCgnFeaturedOpportunity>;
}) => {
  const items = opportunities.slice(0, CGN_FEATURED_OPPORTUNITIES_MAX_ITEMS);

  if (items.length === 0) {
    return isLoading && hasConfiguredOpportunities ? (
      <View style={{ paddingHorizontal: IODimensions.padding.screen.default }}>
        <SectionHeader />
        <FeaturedServicesCarouselSkeleton
          testID="CgnFeaturedOpportunitiesSkeleton"
          variant="wide"
        />
        <VSpacer size={SECTION_BOTTOM_SPACING} />
      </View>
    ) : null;
  }

  return (
    <View
      style={{ paddingHorizontal: IODimensions.padding.screen.default }}
      testID="CgnFeaturedOpportunitiesSection"
    >
      <SectionHeader />
      <FeaturedServicesCarousel
        services={items.map(opportunity => {
          const { merchant, discount } = opportunity;
          const description = discount.description ?? discount.name;
          return {
            accessibilityLabel: `${merchant.name}. ${description}`,
            id: `${merchant.id}-${discount.id}`,
            logoUri: merchant.imageUrl ? { uri: merchant.imageUrl } : null,
            name: merchant.name,
            onPress: () => onSelect(opportunity),
            organizationName: description
          };
        })}
        testID="CgnFeaturedOpportunities"
        variant="wide"
      />
      <VSpacer size={SECTION_BOTTOM_SPACING} />
    </View>
  );
};
