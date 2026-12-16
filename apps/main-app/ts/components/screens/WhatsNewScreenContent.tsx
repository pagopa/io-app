import {
  Badge,
  H3,
  IoButton,
  IoButtonProps,
  IoDimensions,
  IoPictograms,
  Pictogram,
  VStack,
  WithTestID
} from "@io-app/design-system";
import { PropsWithChildren, Ref } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AnimatedPictogram,
  IoAnimatedPictograms
} from "../ui/AnimatedPictogram";

export type WhatsNewScreenContentProps = WithTestID<
  GraphicAssetProps & {
    action?: ButtonProps<"fullWidth">;
    badge?: Badge;
    ref?: Ref<View>;
    secondaryAction?: ButtonProps;
    title: string;
  }
>;

type ButtonProps<ExtraProps extends keyof IoButtonProps | never = never> = Pick<
  IoButtonProps,
  "accessibilityLabel" | "icon" | "label" | "onPress" | "testID" | ExtraProps
>;

type GraphicAssetProps =
  | {
      enableAnimatedPictogram: true;
      loop?: AnimatedPictogram["loop"];
      pictogram: IoAnimatedPictograms;
    }
  | {
      enableAnimatedPictogram?: false;
      loop?: never;
      pictogram?: IoPictograms;
    };

export const WhatsNewScreenContent = ({
  ref,
  enableAnimatedPictogram,
  badge,
  pictogram,
  loop,
  title,
  action,
  secondaryAction,
  children,
  testID
}: PropsWithChildren<WhatsNewScreenContentProps>) => (
  <SafeAreaView ref={ref} style={{ flexGrow: 1 }} testID={testID}>
    <ScrollView
      alwaysBounceVertical={false}
      centerContent={true}
      contentContainerStyle={styles.container}
    >
      <VStack space={24} style={styles.mainStack}>
        {pictogram && (
          <View style={styles.centeredItems}>
            {enableAnimatedPictogram ? (
              <AnimatedPictogram
                loop={loop}
                name={pictogram}
                size={IoDimensions.size.pictogram.screen}
              />
            ) : (
              <Pictogram
                name={pictogram}
                size={IoDimensions.size.pictogram.screen}
              />
            )}
          </View>
        )}
        {(title || badge || children) && (
          <VStack space={8}>
            {badge && (
              <View style={styles.centeredItems}>
                <Badge {...badge} />
              </View>
            )}
            <H3 accessibilityRole="header" style={{ textAlign: "center" }}>
              {title}
            </H3>
            {children}
          </VStack>
        )}
        {(action || secondaryAction) && (
          <VStack space={16}>
            {action && (
              <View style={styles.centeredItems}>
                <IoButton variant="solid" {...action} />
              </View>
            )}
            {secondaryAction && (
              <View style={{ alignSelf: "center" }}>
                <IoButton variant="link" {...secondaryAction} />
              </View>
            )}
          </VStack>
        )}
      </VStack>
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  mainStack: {
    padding: IoDimensions.padding.screen.default
  },
  container: {
    flexGrow: 1,
    alignItems: "stretch",
    justifyContent: "center",
    alignContent: "center"
  },
  centeredItems: {
    alignItems: "center"
  }
});
