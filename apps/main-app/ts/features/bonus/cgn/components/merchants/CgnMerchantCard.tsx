import {
  H6,
  Icon,
  IoCategoryIcons,
  IoDimensions,
  IoDimensionScale,
  IoText
} from "@io-app/design-system";
import I18n from "i18next";
import { StyleSheet, View } from "react-native";

import { useFeatureColors } from "../../../../../hooks/useFeatureColors";
import { WithTestID } from "../../../../../types/WithTestID";
import { CardPressableBase } from "../../../../services/common/components/CardPressableBase";
import { cgnColors } from "../../colors";

type CgnMerchantCardProps = WithTestID<{
  accessibilityLabel?: string;
  backgroundColor: string;
  icon: IoCategoryIcons;
  isNew?: boolean;
  name: string;
  onPress?: () => void;
  textColor: "black" | "white";
}>;

const iconSize = 32;
const cardMinHeight = 116;
const cardSafeInnerSpace: IoDimensionScale = 24;
const badgeTextLetterSpacing = 0.5;
const badgeTextLineHeight = 16;
const badgeTextSize = 12;

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    width: "100%",
    minHeight: cardMinHeight,
    padding: IoDimensions.padding.card,
    borderRadius: IoDimensions.radius.card,
    borderCurve: "continuous",
    borderWidth: IoDimensions.stroke.default,
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between"
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    width: "100%"
  },
  cardTitle: {
    width: "100%",
    marginBottom: cardSafeInnerSpace
  },
  /** @deprecated Replace with `Badge` (see the TODO below) */
  // TODO: replace with `<Badge forceLightMode variant="cgn" />` once `Badge` supports `forceLightMode`, like `Tag`
  newsBadge: {
    alignItems: "center",
    borderRadius: IoDimensions.radius.badge,
    borderCurve: "continuous",
    flexDirection: "row",
    justifyContent: "center",
    overflow: "hidden",
    paddingHorizontal: IoDimensions.padding.badge.horizontal,
    paddingVertical: IoDimensions.padding.badge.vertical
  },
  newsBadgeText: {
    letterSpacing: badgeTextLetterSpacing,
    textTransform: "uppercase"
  }
});

const CgnMerchantCard = ({
  onPress,
  testID,
  accessibilityLabel,
  isNew,
  backgroundColor,
  icon,
  name,
  textColor
}: CgnMerchantCardProps) => {
  const colors = useFeatureColors(cgnColors);
  const contentColor = colors.category.content[textColor];

  return (
    <CardPressableBase
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      testID={testID ? `${testID}-pressable` : undefined}
    >
      <View
        style={[
          styles.cardContainer,
          {
            backgroundColor,
            borderColor: colors.merchantCard.border
          }
        ]}
        testID={testID}
      >
        <View style={styles.cardTitle}>
          <H6 color={contentColor} numberOfLines={3}>
            {name}
          </H6>
        </View>
        <View style={styles.cardFooter}>
          {isNew && (
            <View
              accessible={false}
              style={[
                styles.newsBadge,
                { backgroundColor: colors.merchantCard.newsBadge.background }
              ]}
            >
              <IoText
                color={colors.merchantCard.newsBadge.text}
                lineHeight={badgeTextLineHeight}
                numberOfLines={1}
                size={badgeTextSize}
                style={styles.newsBadgeText}
                weight="Semibold"
              >
                {I18n.t("bonus.cgn.merchantsList.news")}
              </IoText>
            </View>
          )}
          <Icon color={contentColor} name={icon} size={iconSize} />
        </View>
      </View>
    </CardPressableBase>
  );
};

export { CgnMerchantCard };
