import { StyleSheet } from "react-native";

import { IoDimensions } from "../../../core/tokens";

export const iconButtonStyles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center"
  },
  size: {
    width: IoDimensions.size.iconButton.small,
    height: IoDimensions.size.iconButton.small
  }
});
