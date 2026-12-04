import { IODimensions, ListItemHeader, VSpacer } from "@io-app/design-system";
import I18n from "i18next";
import { useWindowDimensions, View } from "react-native";

import { FeaturedCardsCarousel } from "../../../../../components/FeaturedCardsCarousel";
import {
  CGN_FEATURED_OPPORTUNITIES_MAX_ITEMS,
  ResolvedCgnFeaturedOpportunity
} from "../../store/actions/merchants";
import {
  CgnFeaturedOpportunityCard,
  CgnFeaturedOpportunityCardSkeleton
} from "./CgnFeaturedOpportunityCard";

const SECTION_BOTTOM_SPACING = 24;
const skeletonItems = [0, 1];

const SectionHeader = () => (
  <ListItemHeader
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
  const { width } = useWindowDimensions();
  const cardWidth = width - 2 * IODimensions.padding.screen.default;
  const items = opportunities.slice(0, CGN_FEATURED_OPPORTUNITIES_MAX_ITEMS);
  const showSkeleton = items.length === 0;
  if (showSkeleton && !(isLoading && hasConfiguredOpportunities)) {
    return null;
  }

  return (
    <View
      style={{ paddingHorizontal: IODimensions.padding.screen.default }}
      testID="CgnFeaturedOpportunitiesSection"
    >
      <SectionHeader />
      {showSkeleton ? (
        <FeaturedCardsCarousel
          cardWidth={cardWidth}
          data={skeletonItems}
          renderItem={() => (
            <CgnFeaturedOpportunityCardSkeleton width={cardWidth} />
          )}
          testID="CgnFeaturedOpportunitiesSkeleton"
        />
      ) : (
        <FeaturedCardsCarousel
          cardWidth={cardWidth}
          data={items}
          keyExtractor={({ merchant, discount }) =>
            `${merchant.id}-${discount.id}`
          }
          renderItem={({ item }) => (
            <CgnFeaturedOpportunityCard
              onSelect={onSelect}
              opportunity={item}
              width={cardWidth}
            />
          )}
          testID="CgnFeaturedOpportunities"
        />
      )}
      <VSpacer size={SECTION_BOTTOM_SPACING} />
    </View>
  );
};
