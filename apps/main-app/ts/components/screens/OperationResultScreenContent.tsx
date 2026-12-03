import {
  H3,
  IoButton,
  IoButtonProps,
  IoDimensions,
  IoMarkdownLite,
  IoPictograms,
  Pictogram,
  VSpacer,
  WithTestID
} from "@io-app/design-system";
import {
  cloneElement,
  isValidElement,
  PropsWithChildren,
  ReactNode,
  Ref,
  useState
} from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AnimatedPictogram,
  IoAnimatedPictograms,
  IoAnimatedPictogramsAssets
} from "../ui/AnimatedPictogram";

type ActionButtonProps = BaseButtonProps &
  Pick<IoButtonProps, "disabled" | "loading">;

type BaseButtonProps = Pick<
  IoButtonProps,
  | "accessibilityLabel"
  | "color"
  | "icon"
  | "iconPosition"
  | "label"
  | "onPress"
  | "testID"
>;

type OperationResultScreenContentProps = WithTestID<{
  action?: ActionButtonProps;
  disableAnimatedPictogram?: boolean;
  isHeaderVisible?: boolean;
  onSubtitleLinkPress?: (url: string) => void;
  pictogram: IoAnimatedPictograms | IoPictograms;
  ref?: Ref<View>;
  secondaryAction?: BaseButtonProps;
  subtitle?: string;
  title: string;
  topElement?: ReactNode;
}>;

/** Check if a pictogram has an animated version or not */
const hasAnimatedVersion = (
  pictogram: IoAnimatedPictograms | IoPictograms
): pictogram is IoAnimatedPictograms => pictogram in IoAnimatedPictogramsAssets;

const OperationResultScreenContent = ({
  ref,
  disableAnimatedPictogram = false,
  pictogram,
  title,
  subtitle,
  onSubtitleLinkPress,
  action,
  secondaryAction,
  children,
  testID,
  isHeaderVisible = false,
  topElement = undefined
}: PropsWithChildren<OperationResultScreenContentProps>) => {
  const [actionButtonWidth, setActionButtonWidth] = useState<number>();
  const isAnimatedPictogram =
    !disableAnimatedPictogram && hasAnimatedVersion(pictogram);
  const actionCanLoad = action?.loading !== undefined;

  return (
    <SafeAreaView
      edges={isHeaderVisible ? ["bottom"] : undefined}
      ref={ref}
      style={{ flexGrow: 1 }}
      testID={testID}
    >
      <ScrollView
        alwaysBounceVertical={false}
        centerContent={true}
        contentContainerStyle={[
          styles.wrapper,
          /* Android fallback because `centerContent` is only an iOS property */
          Platform.OS === "android" && styles.wrapperAndroid
        ]}
      >
        {pictogram && (
          <View style={{ alignItems: "center" }}>
            {isAnimatedPictogram ? (
              <AnimatedPictogram
                name={pictogram}
                size={IoDimensions.size.pictogram.screen}
              />
            ) : (
              <Pictogram
                name={pictogram as IoPictograms}
                size={IoDimensions.size.pictogram.screen}
              />
            )}
            <VSpacer size={24} />
          </View>
        )}
        {topElement}
        <H3 accessibilityRole="header" style={{ textAlign: "center" }}>
          {title}
        </H3>
        {subtitle && (
          <>
            <VSpacer size={8} />
            <IoMarkdownLite
              content={subtitle}
              onLinkPress={onSubtitleLinkPress}
              textAlign="center"
            />
          </>
        )}
        {action && (
          <View style={{ alignItems: "center" }}>
            <VSpacer size={24} />
            <View
              onLayout={
                actionCanLoad && actionButtonWidth === undefined
                  ? ({ nativeEvent: { layout } }) => {
                      if (layout.width > 0) {
                        setActionButtonWidth(layout.width);
                      }
                    }
                  : undefined
              }
              style={
                actionCanLoad && actionButtonWidth !== undefined
                  ? { width: actionButtonWidth }
                  : undefined
              }
              testID={action.testID ? `${action.testID}-container` : undefined}
            >
              <IoButton variant="solid" {...action} />
            </View>
          </View>
        )}
        {secondaryAction && (
          <View style={{ alignItems: "center" }}>
            <VSpacer size={24} />
            <View>
              <IoButton variant="link" {...secondaryAction} />
            </View>
          </View>
        )}

        {isValidElement(children) && cloneElement(children)}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 1,
    alignItems: "stretch",
    justifyContent: "center",
    alignContent: "center",
    paddingHorizontal: IoDimensions.padding.screen.centred,
    paddingVertical: IoDimensions.padding.screen.default
  },
  wrapperAndroid: {
    flexGrow: 1,
    justifyContent: "center"
  }
});

export { OperationResultScreenContent };
export type { OperationResultScreenContentProps };
