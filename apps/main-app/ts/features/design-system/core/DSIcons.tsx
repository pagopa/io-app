import {
  H4,
  Icon,
  IoBiometricIcons,
  IoCategoryIcons,
  IoIcons,
  IoIconSizeScale,
  IoIconsNew,
  IoNavIcons,
  IoProductIcons,
  IoSystemIcons,
  SVGIconProps,
  useIOColors,
  VStack
} from "@io-app/design-system";
import { JSX, useCallback } from "react";
import { FlatList, ListRenderItemInfo, StyleSheet, View } from "react-native";

import { DesignSystemScreen } from "../components/DesignSystemScreen";
import { DSIconViewerBox, iconItemGutter } from "../components/DSIconViewerBox";

interface IconSetObject {
  [key: string]: ({ size, style }: SVGIconProps) => JSX.Element;
}
// Filter the main object, removing already displayed icons in the other sets
type IconSubsetObject = Record<
  string,
  ({ size, style }: SVGIconProps) => JSX.Element
>;
const filterIconSet = (
  iconSubsetObject: IconSubsetObject,
  iconSetObject: IconSetObject
): IconSetObject =>
  Object.fromEntries(
    Object.entries(iconSetObject).filter(
      ([key]) => !Object.keys(iconSubsetObject).includes(key)
    )
  );

const filteredIOIcons = filterIconSet(
  {
    ...IoNavIcons,
    ...IoCategoryIcons,
    ...IoProductIcons,
    ...IoBiometricIcons,
    ...IoSystemIcons
  },
  IoIcons
);

const IoIconsNewKeys = new Set(Object.keys(IoIconsNew));
const iconGridNumColumns = 6;

// Pad with empty strings so the last row is always full,
// preventing flex: 1 from stretching partial rows.
const filteredIOIconKeys = (() => {
  const keys = Object.keys(filteredIOIcons);
  const remainder = keys.length % iconGridNumColumns;
  if (remainder === 0) {
    return keys;
  }
  const placeholders = Array.from<string>({
    length: iconGridNumColumns - remainder
  }).fill("");
  return [...keys, ...placeholders];
})();

// Just for demo purposes
// Once we defined a general set of icon sizes,
// just replace the following array:
const IoIconSizes: Array<IoIconSizeScale> = [16, 24, 32, 48];

const styles = StyleSheet.create({
  itemsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    marginLeft: (iconItemGutter / 2) * -1,
    marginRight: (iconItemGutter / 2) * -1,
    rowGap: 16
  },
  gridColumnWrapper: {
    columnGap: "1%"
  },
  gridContentContainer: {
    rowGap: 16
  },
  gridItem: {
    flex: 1
  }
});

const sectionMargin = 40;
const sectionTitleMargin = 16;

const keyExtractor = (item: string, index: number) =>
  item || `placeholder-${index}`;

export const DSIcons = () => {
  const colors = useIOColors();
  const iconColor = colors.icon.default;

  const renderGeneralIconItem = useCallback(
    ({ item }: ListRenderItemInfo<string>) => (
      <View style={styles.gridItem}>
        {item ? (
          <DSIconViewerBox
            fullWidth
            image={
              <Icon color={iconColor} name={item as IoIcons} size="100%" />
            }
            name={item}
            size="small"
            withDot={IoIconsNewKeys.has(item)}
          />
        ) : null}
      </View>
    ),
    [iconColor]
  );

  return (
    <DesignSystemScreen title={"Icons"}>
      <VStack space={sectionMargin}>
        {/* General Set */}
        <FlatList
          columnWrapperStyle={styles.gridColumnWrapper}
          contentContainerStyle={styles.gridContentContainer}
          data={filteredIOIconKeys}
          initialNumToRender={30}
          keyExtractor={keyExtractor}
          maxToRenderPerBatch={30}
          numColumns={iconGridNumColumns}
          renderItem={renderGeneralIconItem}
          scrollEnabled={false}
          windowSize={5}
        />

        {/* Navigation */}
        <VStack space={sectionTitleMargin}>
          <H4>Navigation</H4>
          <View style={styles.itemsWrapper}>
            {Object.entries(IoNavIcons).map(([iconItemName]) => (
              <DSIconViewerBox
                image={
                  <Icon
                    color={colors.icon.default}
                    name={iconItemName as IoNavIcons}
                    size="100%"
                  />
                }
                key={iconItemName}
                name={iconItemName}
                size="medium"
              />
            ))}
          </View>
        </VStack>

        {/* Biometric */}
        <VStack space={sectionTitleMargin}>
          <H4>Biometric</H4>
          <View style={styles.itemsWrapper}>
            {Object.entries(IoBiometricIcons).map(([iconItemName]) => (
              <DSIconViewerBox
                image={
                  <Icon
                    color={colors.icon.default}
                    name={iconItemName as IoBiometricIcons}
                    size="100%"
                  />
                }
                key={iconItemName}
                name={iconItemName}
                size="medium"
              />
            ))}
          </View>
        </VStack>

        {/* Categories */}
        <VStack space={sectionTitleMargin}>
          <H4>Categories</H4>
          <View style={styles.itemsWrapper}>
            {Object.entries(IoCategoryIcons).map(([iconItemName]) => (
              <DSIconViewerBox
                image={
                  <Icon
                    color={colors.icon.default}
                    name={iconItemName as IoCategoryIcons}
                    size="100%"
                  />
                }
                key={iconItemName}
                name={iconItemName}
                size="medium"
              />
            ))}
          </View>
        </VStack>

        {/* Product */}
        <VStack space={sectionTitleMargin}>
          <H4>Product</H4>
          <View style={styles.itemsWrapper}>
            {Object.entries(IoProductIcons).map(([iconItemName]) => (
              <DSIconViewerBox
                image={
                  <Icon
                    color={colors.icon.default}
                    name={iconItemName as IoProductIcons}
                    size="100%"
                  />
                }
                key={iconItemName}
                name={iconItemName}
                size="medium"
              />
            ))}
          </View>
        </VStack>

        {/* System */}
        <VStack space={sectionTitleMargin}>
          <H4>System</H4>
          <View style={styles.itemsWrapper}>
            {Object.entries(IoSystemIcons).map(([iconItemName]) => (
              <DSIconViewerBox
                image={
                  <Icon
                    color={colors.icon.default}
                    name={iconItemName as IoSystemIcons}
                    size="100%"
                  />
                }
                key={iconItemName}
                name={iconItemName}
                size="medium"
              />
            ))}
          </View>
        </VStack>

        {/* Sizes */}
        <VStack space={sectionTitleMargin}>
          <H4>Sizes</H4>
          <View style={styles.itemsWrapper}>
            {IoIconSizes.map(size => (
              <DSIconViewerBox
                image={
                  <Icon
                    color={colors.icon.default}
                    name="creditCard"
                    size={size}
                  />
                }
                key={`iconSize-${size}`}
                name={`${size}`}
              />
            ))}
          </View>
        </VStack>
      </VStack>
    </DesignSystemScreen>
  );
};
