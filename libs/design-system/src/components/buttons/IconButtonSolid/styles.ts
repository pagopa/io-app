import { StyleSheet } from "react-native";

import { IoDimensions } from "../../../core/tokens";

export const iconButtonSolidStyles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center"
  },
  size: {
    width: IoDimensions.size.iconButton.large,
    height: IoDimensions.size.iconButton.large,
    borderRadius: IoDimensions.size.iconButton.large
  }
});
