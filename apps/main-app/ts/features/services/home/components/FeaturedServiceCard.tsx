import {
  Avatar,
  Badge,
  BodySmall,
  H4,
  H6,
  IODimensions,
  IODimensionScale,
  IOSkeleton,
  IOText,
  IOTypography,
  TestID,
  VSpacer
} from "@io-app/design-system";
import I18n from "i18next";
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";

import { WithTestID } from "../../../../types/WithTestID";
import { CardPressableBase } from "../../common/components/CardPressableBase";
import { useServiceCardStyle } from "../hooks/useServiceCardStyle";
import { logoForService } from "../utils";

export type FeaturedServiceCardProps = WithTestID<{
  accessibilityLabel?: string;
  id: string;
  isNew?: boolean;
  /** Overrides the default service logo. `null` renders the avatar placeholder */
  logoUri?: ImageSourcePropType | null;
  name: string;
  onPress?: () => void;
  organizationName?: string;
  variant?: FeaturedServiceCardVariant;
}>;

/**
 * - `default`: fixed-width card with the avatar on top
 * - `wide`: full-width card with the image on the trailing side, if any
 */
export type FeaturedServiceCardVariant = "default" | "wide";

export const CARD_WIDTH = 210;
const WIDE_CARD_MIN_HEIGHT = 92;
const WIDE_CARD_TITLE_MIN_HEIGHT = IOTypography.h6.lineHeight * 2;
const WIDE_LOGO_SIZE = IODimensions.size.avatar.small;
const WIDE_LOGO_RADIUS = IODimensions.radius.avatar.medium;

export const useFeaturedServiceCardWidth = (
  variant: FeaturedServiceCardVariant = "default"
) => {
  const { width } = useWindowDimensions();
  return variant === "wide"
    ? width - IODimensions.padding.screen.default * 2
    : CARD_WIDTH;
};

/* Space between the `Avatar` and the content below */
const cardSafeInnerSpace: IODimensionScale = 16;

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    width: CARD_WIDTH,
    padding: IODimensions.padding.card,
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between"
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    width: "100%"
  },
  cardTitle: {
    width: "100%",
    marginTop: cardSafeInnerSpace
  },
  wideCardContainer: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: WIDE_CARD_MIN_HEIGHT,
    padding: IODimensions.padding.card
  },
  wideCardContent: {
    flex: 1,
    marginRight: IODimensions.gap.trailing
  },
  wideCardTitle: {
    minHeight: WIDE_CARD_TITLE_MIN_HEIGHT
  },
  skeletonSubtitle: {
    marginTop: 10
  },
  wideImage: {
    width: WIDE_LOGO_SIZE,
    height: WIDE_LOGO_SIZE,
    borderRadius: WIDE_LOGO_RADIUS
  }
});

const FeaturedServiceCard = ({
  onPress,
  testID,
  accessibilityLabel,
  isNew,
  id,
  logoUri,
  name,
  organizationName,
  variant = "default"
}: FeaturedServiceCardProps) => {
  const { default: defaultThemeStyle, new: newThemeStyle } =
    useServiceCardStyle();
  const cardWidth = useFeaturedServiceCardWidth(variant);

  if (variant === "wide") {
    // Like before the refactor: no image means no logo at all
    const wideLogo =
      logoUri !== undefined && logoUri !== null ? (
        <Image
          accessibilityIgnoresInvertColors
          resizeMode="cover"
          source={logoUri}
          style={styles.wideImage}
        />
      ) : null;
    return (
      <CardPressableBase
        accessibilityLabel={accessibilityLabel}
        hapticType="impactMedium"
        onPress={onPress}
        testID={`${testID}-pressable`}
      >
        <View
          style={[
            styles.wideCardContainer,
            defaultThemeStyle.card,
            { width: cardWidth }
          ]}
          testID={testID}
        >
          <View style={styles.wideCardContent}>
            <H6
              color={defaultThemeStyle.foreground.primary}
              numberOfLines={2}
              style={styles.wideCardTitle}
            >
              {name}
            </H6>
            {organizationName && (
              <>
                <VSpacer size={4} />
                <IOText
                  color={defaultThemeStyle.foreground.secondary}
                  numberOfLines={1}
                  size={12}
                >
                  {organizationName}
                </IOText>
              </>
            )}
          </View>
          {wideLogo}
        </View>
      </CardPressableBase>
    );
  }

  return (
    <CardPressableBase
      accessibilityLabel={accessibilityLabel}
      hapticType="impactMedium"
      onPress={onPress}
      testID={`${testID}-pressable`}
    >
      <View
        style={[
          styles.cardContainer,
          defaultThemeStyle.card,
          isNew && newThemeStyle.card
        ]}
        testID={testID}
      >
        <View style={styles.cardHeader}>
          <Avatar
            logoUri={
              logoUri === undefined
                ? logoForService(id, "")
                : (logoUri ?? undefined)
            }
            size="medium"
          />
          {isNew && <Badge text={I18n.t("services.new")} variant="cgn" />}
        </View>
        <View style={styles.cardTitle}>
          <H4
            color={
              isNew
                ? newThemeStyle.foreground.primary
                : defaultThemeStyle.foreground.primary
            }
            numberOfLines={3}
          >
            {name}
          </H4>
          {organizationName && (
            <>
              <VSpacer size={4} />
              <BodySmall
                color={
                  isNew
                    ? newThemeStyle.foreground.secondary
                    : defaultThemeStyle.foreground.secondary
                }
                numberOfLines={1}
                weight="Regular"
              >
                {organizationName}
              </BodySmall>
            </>
          )}
        </View>
      </View>
    </CardPressableBase>
  );
};

const FeaturedServiceCardSkeleton = ({
  testID,
  variant = "default"
}: TestID & { variant?: FeaturedServiceCardVariant }) => {
  const { default: defaultThemeStyle, skeletonColor } = useServiceCardStyle();
  const cardWidth = useFeaturedServiceCardWidth(variant);

  if (variant === "wide") {
    return (
      <View
        style={[
          styles.wideCardContainer,
          defaultThemeStyle.card,
          { width: cardWidth }
        ]}
        testID={testID && `${testID}-skeleton`}
      >
        <View style={styles.wideCardContent}>
          <IOSkeleton
            color={skeletonColor}
            height={16}
            radius={8}
            shape="rectangle"
            width={"70%"}
          />
          <View style={styles.skeletonSubtitle}>
            <IOSkeleton
              color={skeletonColor}
              height={8}
              radius={8}
              shape="rectangle"
              width={"100%"}
            />
          </View>
        </View>
        <IOSkeleton
          color={skeletonColor}
          radius={WIDE_LOGO_RADIUS}
          shape="square"
          size={WIDE_LOGO_SIZE}
        />
      </View>
    );
  }

  return (
    <View
      style={[styles.cardContainer, defaultThemeStyle.card]}
      testID={testID && `${testID}-skeleton`}
    >
      <View style={styles.cardHeader}>
        <IOSkeleton
          color={skeletonColor}
          radius={IODimensions.radius.avatar.medium}
          shape="square"
          size={IODimensions.size.avatar.medium}
        />
      </View>
      <View style={styles.cardTitle}>
        <IOSkeleton
          color={skeletonColor}
          height={16}
          radius={8}
          shape="rectangle"
          width={"100%"}
        />
        <View style={styles.skeletonSubtitle}>
          <IOSkeleton
            color={skeletonColor}
            height={16}
            radius={8}
            shape="rectangle"
            width={"70%"}
          />
        </View>
        <View style={styles.skeletonSubtitle}>
          <IOSkeleton
            color={skeletonColor}
            height={8}
            radius={8}
            shape="rectangle"
            width={"100%"}
          />
        </View>
      </View>
    </View>
  );
};

export { FeaturedServiceCard, FeaturedServiceCardSkeleton };
