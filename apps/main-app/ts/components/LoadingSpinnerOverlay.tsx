import {
  H3,
  IOButton,
  IOButtonProps,
  useIOColors,
  withAlpha
} from "@io-app/design-system";
import I18n from "i18next";
import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import BoxedRefreshIndicator from "./ui/BoxedRefreshIndicator";

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    justifyContent: "center"
  },
  content: {
    zIndex: 0
  },
  textCaption: {
    padding: 24
  }
});

type Props = Readonly<{
  cancelButtonVariant?: IOButtonProps["variant"];
  children?: ReactNode;
  isLoading: boolean;
  loadingCaption?: string;
  loadingOpacity?: number;
  onCancel?: () => void;
}>;

/** A Component to display and overlay spinner conditionally */
const LoadingSpinnerOverlay = ({
  cancelButtonVariant = "outline",
  children,
  isLoading,
  loadingCaption,
  loadingOpacity = 0.7,
  onCancel
}: Props) => {
  const colors = useIOColors();

  return (
    <View style={styles.container} testID="overlayComponent">
      {isLoading && (
        <View
          style={[
            styles.overlay,
            {
              backgroundColor: withAlpha(
                colors.background.default,
                loadingOpacity
              )
            }
          ]}
        >
          <BoxedRefreshIndicator
            action={
              onCancel && (
                <View style={{ alignSelf: "center" }}>
                  <IOButton
                    label={I18n.t("global.buttons.cancel")}
                    onPress={onCancel}
                    testID="loadingSpinnerOverlayCancelButton"
                    variant={cancelButtonVariant}
                  />
                </View>
              )
            }
            caption={
              <View style={styles.textCaption}>
                <H3
                  accessible={true}
                  color={colors.text.heading.secondary}
                  style={{ textAlign: "center" }}
                >
                  {loadingCaption || I18n.t("global.remoteStates.wait")}
                </H3>
              </View>
            }
          />
        </View>
      )}
      <View style={[styles.container, styles.content]}>{children}</View>
    </View>
  );
};

export default LoadingSpinnerOverlay;
