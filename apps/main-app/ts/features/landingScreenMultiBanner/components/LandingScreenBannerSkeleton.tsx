import { IoDimensions, IoSkeleton } from "@io-app/design-system";
import { View } from "react-native";

/** Approximates the height of the landing screen banners */
const BANNER_SKELETON_HEIGHT = 120;

export const LandingScreenBannerSkeleton = () => (
  <View
    accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
    style={{
      marginHorizontal: IoDimensions.padding.screen.default,
      marginVertical: 16
    }}
    testID="landingScreenBannerSkeleton"
  >
    <IoSkeleton
      height={BANNER_SKELETON_HEIGHT}
      radius={IoDimensions.radius.banner}
      shape="rectangle"
      width="100%"
    />
  </View>
);
