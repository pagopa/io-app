import {
  Body,
  H6,
  IoDimensions,
  VSpacer,
  VStack,
  WithTestID
} from "@io-app/design-system";
import { StyleSheet, View } from "react-native";

import {
  AnimatedPictogram,
  IoAnimatedPictograms
} from "../../../../components/ui/AnimatedPictogram";

const styles = StyleSheet.create({
  text: {
    textAlign: "center"
  }
});

export type EmptyStateProps = WithTestID<{
  pictogram: IoAnimatedPictograms;
  subtitle?: string;
  title: string;
}>;

export const EmptyState = ({
  pictogram,
  title,
  subtitle,
  testID
}: EmptyStateProps) => (
  <View testID={testID}>
    <VStack space={24} style={{ alignItems: "center" }}>
      <AnimatedPictogram
        name={pictogram}
        size={IoDimensions.size.pictogram.screen}
      />
      <H6 accessibilityRole="header" style={styles.text}>
        {title}
      </H6>
    </VStack>
    {subtitle && (
      <>
        <VSpacer size={8} />
        <Body style={styles.text}>{subtitle}</Body>
      </>
    )}
  </View>
);
