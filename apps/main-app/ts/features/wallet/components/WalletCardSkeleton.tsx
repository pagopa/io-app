import { IoDimensions, IoSkeleton, VStack } from "@io-app/design-system";
import { StyleSheet, View } from "react-native";

import { useFeatureColors } from "../../../hooks/useFeatureColors";
import { walletColors } from "../colors";
import { withWalletCardBaseComponent } from "./WalletCardBaseComponent";

const WalletCardSkeleton = withWalletCardBaseComponent(() => {
  const colors = useFeatureColors(walletColors);

  const cardColor = colors.cardSkeleton.background;
  const skeletonColor = colors.cardSkeleton.bar;

  return (
    <View style={[styleSheet.card, { backgroundColor: cardColor }]}>
      <View style={styleSheet.wrapper}>
        <View style={styleSheet.paymentInfo}>
          <IoSkeleton
            color={skeletonColor}
            height={24}
            radius={28}
            shape="rectangle"
            width={"60%"}
          />
          <IoSkeleton
            color={skeletonColor}
            height={24}
            radius={28}
            shape="rectangle"
            width={"20%"}
          />
        </View>
        <VStack space={8}>
          <IoSkeleton
            color={skeletonColor}
            height={18}
            radius={28}
            shape="rectangle"
            width={"55%"}
          />
          <IoSkeleton
            color={skeletonColor}
            height={18}
            radius={28}
            shape="rectangle"
            width={"45%"}
          />
        </VStack>
      </View>
    </View>
  );
});

const borderColor = "#0000001F";

const styleSheet = StyleSheet.create({
  card: {
    aspectRatio: 16 / 10,
    borderRadius: IoDimensions.radius.card,
    borderWidth: IoDimensions.stroke.default,
    borderColor,
    paddingTop: 4
  },
  wrapper: {
    padding: IoDimensions.padding.card,
    flex: 1,
    justifyContent: "space-between"
  },
  paymentInfo: {
    flexDirection: "row",
    justifyContent: "space-between"
  }
});

export { WalletCardSkeleton };
