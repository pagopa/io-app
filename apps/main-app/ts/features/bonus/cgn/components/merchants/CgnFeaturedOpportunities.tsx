import {
  H6,
  IODimensions,
  IODimensionScale,
  IOSkeleton,
  IOText,
  ListItemHeader,
  VSpacer
} from "@io-app/design-system";
import I18n from "i18next";
import {
  FlatList,
  Image,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";

import { CardPressableBase } from "../../../../services/common/components/CardPressableBase";
import { useServiceCardStyle } from "../../../../services/home/hooks/useServiceCardStyle";
import {
  CGN_FEATURED_OPPORTUNITIES_MAX_ITEMS,
  ResolvedCgnFeaturedOpportunity
} from "../../store/actions/merchants";

const CARD_SPACING: IODimensionScale = 8;
const CARD_PADDING: IODimensionScale = 12;
const CARD_BORDER_RADIUS = 8;
const CARD_HEIGHT = 92;
const LOGO_SIZE = 44;
const SECTION_BOTTOM_SPACING: IODimensionScale = 24;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: CARD_HEIGHT,
    padding: CARD_PADDING,
    borderRadius: CARD_BORDER_RADIUS,
    borderCurve: "continuous",
    borderWidth: 1
  },
  cardTextContainer: {
    flex: 1
  },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    marginLeft: CARD_SPACING,
    borderRadius: 12
  }
});

const FeaturedOpportunityCard = ({
  cardWidth,
  opportunity,
  onSelect
}: {
  cardWidth: number;
  onSelect: (opportunity: ResolvedCgnFeaturedOpportunity) => void;
  opportunity: ResolvedCgnFeaturedOpportunity;
}) => {
  const { default: defaultThemeStyle } = useServiceCardStyle();
  const { merchant, discount } = opportunity;
  const description = discount.description ?? discount.name;
  return (
    <CardPressableBase
      accessibilityLabel={`${merchant.name}. ${description}`}
      onPress={() => onSelect(opportunity)}
    >
      <View
        style={[
          styles.card,
          defaultThemeStyle.card,
          {
            width: cardWidth
          }
        ]}
      >
        <View style={styles.cardTextContainer}>
          <H6 color={defaultThemeStyle.foreground.primary} numberOfLines={2}>
            {merchant.name}
          </H6>
          <VSpacer size={4} />
          <IOText
            color={defaultThemeStyle.foreground.secondary}
            numberOfLines={1}
            size={12}
          >
            {description}
          </IOText>
        </View>
        {merchant.imageUrl && (
          <Image
            accessibilityIgnoresInvertColors
            resizeMode="cover"
            source={{ uri: merchant.imageUrl }}
            style={styles.logo}
          />
        )}
      </View>
    </CardPressableBase>
  );
};

const CgnFeaturedOpportunitiesSkeleton = () => (
  <View
    style={{ paddingHorizontal: IODimensions.padding.screen.default }}
    testID="CgnFeaturedOpportunitiesSkeleton"
  >
    <View
      style={{
        paddingVertical: IODimensions.padding.listItem.default.vertical
      }}
    >
      <IOSkeleton height={24} radius={4} shape="rectangle" width="50%" />
    </View>
    <VSpacer size={CARD_SPACING} />
    <IOSkeleton
      height={CARD_HEIGHT}
      radius={CARD_BORDER_RADIUS}
      shape="rectangle"
      width="100%"
    />
  </View>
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
  const cardWidth = width - IODimensions.padding.screen.default * 2;
  const items = opportunities.slice(0, CGN_FEATURED_OPPORTUNITIES_MAX_ITEMS);

  if (items.length === 0) {
    return isLoading && hasConfiguredOpportunities ? (
      <>
        <CgnFeaturedOpportunitiesSkeleton />
        <VSpacer size={SECTION_BOTTOM_SPACING} />
      </>
    ) : null;
  }

  return (
    <View testID="CgnFeaturedOpportunitiesSection">
      <View testID="CgnFeaturedOpportunities">
        <View
          style={{ paddingHorizontal: IODimensions.padding.screen.default }}
        >
          <ListItemHeader
            accessibilityLabel={I18n.t(
              "bonus.cgn.merchantsList.featuredOpportunities.title"
            )}
            label={I18n.t(
              "bonus.cgn.merchantsList.featuredOpportunities.title"
            )}
          />
        </View>
        <VSpacer size={CARD_SPACING} />
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: IODimensions.padding.screen.default
          }}
          data={items}
          horizontal
          ItemSeparatorComponent={() => (
            <View style={{ width: CARD_SPACING }} />
          )}
          keyExtractor={item => `${item.merchant.id}-${item.discount.id}`}
          renderItem={({ item }) => (
            <FeaturedOpportunityCard
              cardWidth={cardWidth}
              onSelect={onSelect}
              opportunity={item}
            />
          )}
          showsHorizontalScrollIndicator={false}
          snapToInterval={cardWidth + CARD_SPACING}
        />
      </View>
      <VSpacer size={SECTION_BOTTOM_SPACING} />
    </View>
  );
};
