import { IoDimensions } from "@io-app/design-system";
import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

type Props = {
  children: ReactNode;
};

const styles = StyleSheet.create({
  container: {
    marginLeft: IoDimensions.padding.screen.default * -1,
    marginRight: IoDimensions.padding.screen.default * -1
  }
});

export const DSFullWidthComponent = ({ children }: Props) => (
  <View style={styles.container}>{children}</View>
);
