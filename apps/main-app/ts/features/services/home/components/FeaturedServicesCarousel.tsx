import { HSpacer, IODimensions, IODimensionScale } from "@io-app/design-system";
import { FlatList, FlatListProps, StyleSheet } from "react-native";

import { TestID, WithTestID } from "../../../../types/WithTestID";
import {
  FeaturedServiceCard,
  FeaturedServiceCardProps,
  FeaturedServiceCardSkeleton,
  FeaturedServiceCardVariant,
  useFeaturedServiceCardWidth
} from "./FeaturedServiceCard";

export type FeaturedServicesCarouselProps = WithTestID<
  VariantProps & {
    services: ReadonlyArray<Omit<FeaturedServiceCardProps, "variant">>;
  }
>;

type VariantProps = { variant?: FeaturedServiceCardVariant };

const CARD_SPACING: IODimensionScale = 8;

const style = StyleSheet.create({
  list: {
    marginHorizontal: -IODimensions.padding.screen.default,
    paddingHorizontal: IODimensions.padding.screen.default
  }
});

const FeaturedServicesCarouselBaseComponent = <T,>({
  data,
  variant,
  ...props
}: VariantProps & WithTestID<FlatListProps<T>>) => {
  const cardTotalWidth = useFeaturedServiceCardWidth(variant) + CARD_SPACING;
  return (
    <FlatList
      {...props}
      data={data}
      decelerationRate="fast"
      getItemLayout={(_, index) => ({
        offset: cardTotalWidth * index,
        length: cardTotalWidth,
        index
      })}
      horizontal={true}
      ItemSeparatorComponent={() => <HSpacer size={CARD_SPACING} />}
      keyExtractor={(_, index) => `featured_service_card_${index.toString()}`}
      ListFooterComponent={() => <HSpacer size={48} />}
      showsHorizontalScrollIndicator={false}
      snapToAlignment="start"
      snapToInterval={cardTotalWidth}
      style={style.list}
    />
  );
};

const FeaturedServicesCarousel = ({
  services,
  testID,
  variant
}: FeaturedServicesCarouselProps) => (
  <FeaturedServicesCarouselBaseComponent
    data={services}
    renderItem={({ item }) => (
      <FeaturedServiceCard {...item} variant={variant} />
    )}
    testID={testID}
    variant={variant}
  />
);

const FeaturedServicesCarouselSkeleton = ({
  testID,
  variant
}: TestID & VariantProps) => (
  <FeaturedServicesCarouselBaseComponent
    data={Array.from({ length: variant === "wide" ? 2 : 5 })}
    renderItem={() => <FeaturedServiceCardSkeleton variant={variant} />}
    scrollEnabled
    testID={testID}
    variant={variant}
  />
);

export { FeaturedServicesCarousel, FeaturedServicesCarouselSkeleton };
