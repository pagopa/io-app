import { HSpacer } from "@io-app/design-system";

import { FeaturedCardsCarousel } from "../../../../components/FeaturedCardsCarousel";
import { TestID, WithTestID } from "../../../../types/WithTestID";
import {
  CARD_WIDTH,
  FeaturedServiceCard,
  FeaturedServiceCardProps,
  FeaturedServiceCardSkeleton
} from "./FeaturedServiceCard";

export type FeaturedServicesCarouselProps = WithTestID<{
  services: ReadonlyArray<FeaturedServiceCardProps>;
}>;

const skeletonItems = Array.from({ length: 5 }, (_, index) => index);
const ServicesFooter = () => <HSpacer size={48} />;

export const FeaturedServicesCarousel = ({
  services,
  testID
}: FeaturedServicesCarouselProps) => (
  <FeaturedCardsCarousel
    cardWidth={CARD_WIDTH}
    data={services}
    keyExtractor={item => item.id}
    ListFooterComponent={ServicesFooter}
    renderItem={({ item }) => <FeaturedServiceCard {...item} />}
    testID={testID}
  />
);

export const FeaturedServicesCarouselSkeleton = ({ testID }: TestID) => (
  <FeaturedCardsCarousel
    cardWidth={CARD_WIDTH}
    data={skeletonItems}
    ListFooterComponent={ServicesFooter}
    renderItem={() => <FeaturedServiceCardSkeleton />}
    testID={testID}
  />
);
