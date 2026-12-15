import { StyleSheet } from "react-native";

import { IoDimensions } from "../../core/tokens";

const { padding } = IoDimensions;

export const IoListItemStyles = StyleSheet.create({
  listItem: {
    paddingVertical: padding.listItem.default.vertical,
    paddingHorizontal: padding.listItem.default.horizontal,
    marginHorizontal: -padding.listItem.default.horizontal
  },
  listItemInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  }
});

export const IoSelectionListItemStyles = StyleSheet.create({
  listItem: {
    paddingVertical: padding.listItem.default.vertical,
    paddingHorizontal: padding.listItem.default.horizontal,
    marginHorizontal: -padding.listItem.default.horizontal
  },
  listItemInner: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between"
  }
});
