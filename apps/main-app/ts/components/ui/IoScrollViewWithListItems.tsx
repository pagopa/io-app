import {
  Divider,
  H2,
  IoMarkdownLite,
  ListItemHeader,
  ListItemInfo,
  VSpacer
} from "@io-app/design-system";
import { View } from "react-native";

import { IoScrollView, IoScrollViewActions } from "./IoScrollView";

export type IoScrollViewWithListItems = {
  actions: IoScrollViewActions;
  isHeaderVisible?: boolean;
  listItemHeaderLabel?: string;
  renderItems: Array<ListItemInfo>;
  subtitle?: string;
  title?: string;
};

const ItemsList = ({ items }: { items: Array<ListItemInfo> }) =>
  items.map((item, index) => (
    <View key={`${item.value}-${index}`}>
      <ListItemInfo
        {...item}
        accessibilityLabel={`${item.label}; ${item.value}`}
      />
      {index < items.length - 1 && <Divider />}
    </View>
  ));

export const IoScrollViewWithListItems = ({
  title,
  subtitle,
  actions,
  renderItems,
  listItemHeaderLabel
}: IoScrollViewWithListItems) => (
  <IoScrollView actions={actions}>
    <H2>{title}</H2>
    {subtitle && (
      <>
        <VSpacer size={8} />
        <IoMarkdownLite content={subtitle} />
      </>
    )}
    {listItemHeaderLabel && (
      <>
        <VSpacer size={16} />
        <ListItemHeader label={listItemHeaderLabel} />
      </>
    )}
    <ItemsList items={renderItems} />
  </IoScrollView>
);
