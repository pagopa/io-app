import {
  H3,
  IOButton,
  IOButtonProps,
  IODimensions,
  IOMarkdownLite,
  IOPictograms,
  Pictogram,
  VSpacer,
  WithTestID
} from "@io-app/design-system";
import {
  cloneElement,
  isValidElement,
  PropsWithChildren,
  ReactNode,
  Ref
} from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AnimatedPictogram,
  IOAnimatedPictograms,
  IOAnimatedPictogramsAssets
} from "../ui/AnimatedPictogram";

type ActionButtonProps = BaseButtonProps & Pick<IOButtonProps, "loading">;

type BaseButtonProps = Pick<
  IOButtonProps,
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
  pictogram: IOAnimatedPictograms | IOPictograms;
  ref?: Ref<View>;
  secondaryAction?: BaseButtonProps;
  subtitle?: string;
  title: string;
  topElement?: ReactNode;
}>;

/** Check if a pictogram has an animated version or not */
const hasAnimatedVersion = (
  pictogram: IOAnimatedPictograms | IOPictograms
): pictogram is IOAnimatedPictograms => pictogram in IOAnimatedPictogramsAssets;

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
  const isAnimatedPictogram =
    !disableAnimatedPictogram && hasAnimatedVersion(pictogram);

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
                size={IODimensions.size.pictogram.screen}
              />
            ) : (
              <Pictogram
                name={pictogram as IOPictograms}
                size={IODimensions.size.pictogram.screen}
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
            <IOMarkdownLite
              content={subtitle}
              onLinkPress={onSubtitleLinkPress}
              textAlign="center"
            />
          </>
        )}
        {action && (
          <View style={{ alignItems: "center" }}>
            <VSpacer size={24} />
            <View>
              <IOButton variant="solid" {...action} />
            </View>
          </View>
        )}
        {secondaryAction && (
          <View style={{ alignItems: "center" }}>
            <VSpacer size={24} />
            <View>
              <IOButton variant="link" {...secondaryAction} />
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
    paddingHorizontal: IODimensions.padding.screen.centred,
    paddingVertical: IODimensions.padding.screen.default
  },
  wrapperAndroid: {
    flexGrow: 1,
    justifyContent: "center"
  }
});

export { OperationResultScreenContent };
export type { OperationResultScreenContentProps };
