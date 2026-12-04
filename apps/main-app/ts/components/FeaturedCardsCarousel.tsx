import { HSpacer, IODimensions } from "@io-app/design-system";
import { FlatList, FlatListProps, StyleSheet } from "react-native";

type Props<T> = Pick<
  FlatListProps<T>,
  "data" | "keyExtractor" | "ListFooterComponent" | "renderItem" | "testID"
> & { cardWidth: number };

const CARD_SPACING = 8;
const CardSeparator = () => <HSpacer size={CARD_SPACING} />;

const styles = StyleSheet.create({
  list: {
    marginHorizontal: -IODimensions.padding.screen.default
  },
  content: {
    paddingHorizontal: IODimensions.padding.screen.default
  }
});

export const FeaturedCardsCarousel = <T,>({
  cardWidth,
  ...props
}: Props<T>) => {
  const interval = cardWidth + CARD_SPACING;
  return (
    <FlatList
      {...props}
      contentContainerStyle={styles.content}
      decelerationRate="fast"
      getItemLayout={(_, index) => ({
        index,
        length: interval,
        offset: interval * index
      })}
      horizontal
      ItemSeparatorComponent={CardSeparator}
      showsHorizontalScrollIndicator={false}
      snapToAlignment="start"
      snapToInterval={interval}
      style={styles.list}
    />
  );
};
