import {
  Avatar,
  H6,
  IoDimensions,
  IoSkeleton,
  IoText,
  VSpacer
} from "@io-app/design-system";
import { PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";

import { CardPressableBase } from "../../../../../components/CardPressableBase";
import { useFeatureColors } from "../../../../../hooks/useFeatureColors";
import { cgnColors } from "../../colors";
import { ResolvedCgnFeaturedOpportunity } from "../../store/actions/merchants";

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "center",
    columnGap: IoDimensions.gap.trailing,
    paddingHorizontal: IoDimensions.padding.card,
    paddingVertical: 12,
    borderRadius: IoDimensions.radius.card,
    borderCurve: "continuous",
    borderWidth: IoDimensions.stroke.default
  },
  content: { flex: 1 }
});

const CardFrame = ({
  width,
  children,
  testID
}: PropsWithChildren<{ testID?: string; width: number }>) => {
  const { featuredOpportunity } = useFeatureColors(cgnColors);
  return (
    <View
      style={[
        styles.card,
        {
          width,
          backgroundColor: featuredOpportunity.background,
          borderColor: featuredOpportunity.border
        }
      ]}
      testID={testID}
    >
      {children}
    </View>
  );
};

export const CgnFeaturedOpportunityCard = ({
  opportunity,
  onSelect,
  width
}: {
  onSelect: (opportunity: ResolvedCgnFeaturedOpportunity) => void;
  opportunity: ResolvedCgnFeaturedOpportunity;
  width: number;
}) => {
  const { featuredOpportunity } = useFeatureColors(cgnColors);
  const { merchant, discount } = opportunity;
  const description = discount.description ?? discount.name;
  return (
    <CardPressableBase
      accessibilityLabel={`${merchant.name}. ${description}`}
      hapticType="impactMedium"
      onPress={() => onSelect(opportunity)}
    >
      <CardFrame
        testID={`cgn-opportunity-${merchant.id}-${discount.id}`}
        width={width}
      >
        <View style={styles.content}>
          <H6 color={featuredOpportunity.title} numberOfLines={1}>
            {merchant.name}
          </H6>
          <VSpacer size={4} />
          <IoText
            color={featuredOpportunity.subtitle}
            numberOfLines={1}
            size={12}
          >
            {description}
          </IoText>
        </View>
        {merchant.imageUrl && (
          <Avatar
            imageResizeMode="cover"
            logoUri={{ uri: merchant.imageUrl }}
            preserveLogoUri
            size="small"
          />
        )}
      </CardFrame>
    </CardPressableBase>
  );
};

export const CgnFeaturedOpportunityCardSkeleton = ({
  width
}: {
  width: number;
}) => {
  const { featuredOpportunity } = useFeatureColors(cgnColors);
  return (
    <CardFrame width={width}>
      <View style={styles.content}>
        <IoSkeleton
          color={featuredOpportunity.skeleton}
          height={16}
          radius={8}
          shape="rectangle"
          width="70%"
        />
        <View style={{ marginTop: 10 }}>
          <IoSkeleton
            color={featuredOpportunity.skeleton}
            height={8}
            radius={8}
            shape="rectangle"
            width="100%"
          />
        </View>
      </View>
      <IoSkeleton
        color={featuredOpportunity.skeleton}
        radius={IoDimensions.radius.avatar.small}
        shape="square"
        size={IoDimensions.size.avatar.small}
      />
    </CardFrame>
  );
};
