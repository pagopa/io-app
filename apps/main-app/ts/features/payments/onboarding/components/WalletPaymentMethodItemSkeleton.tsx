import { IoDimensions, IoSkeleton, VSpacer } from "@io-app/design-system";
import { View } from "react-native";

export const WalletPaymentMethodItemSkeleton = () => (
  <>
    <VSpacer />
    <View style={{ flexDirection: "row" }}>
      <View>
        <IoSkeleton
          radius={8}
          shape="square"
          size={IoDimensions.size.icon.listItem}
        />
      </View>
      <View
        style={{
          flex: 1,
          paddingLeft: IoDimensions.gap.listItem.default.leading
        }}
      >
        <IoSkeleton height={24} radius={8} shape="rectangle" width={"100%"} />
      </View>
    </View>
    <VSpacer />
  </>
);
