import { ReactNode, Ref } from "react";
import { View, ViewProps, ViewStyle } from "react-native";

import type { IoScreenPadding } from "../../core";

import { IoDimensions } from "../../core/tokens";
import { WithTestID } from "../../utils/types";

type IoContentWrapperProps = WithTestID<
  Omit<ViewProps, "style"> & {
    children: ReactNode;
    margin?: IoScreenPadding;
    ref?: Ref<View>;
    style?: Omit<
      ViewStyle,
      "paddingHorizontal" | "paddingLeft" | "paddingRight"
    >;
  }
>;

/**
 * `ContentWrapper` is the main wrapper of the application. It automatically
 * sets side margins, depending on the size value
 *
 * @param {IoContentWrapper} margin
 */
export const ContentWrapper = ({
  margin = IoDimensions.padding.screen.default,
  style,
  children,
  testID,
  ref,
  ...rest
}: IoContentWrapperProps) => (
  <View
    ref={ref}
    style={{
      paddingHorizontal: margin,
      ...style
    }}
    testID={testID}
    {...rest}
  >
    {children}
  </View>
);
