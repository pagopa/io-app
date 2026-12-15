import {
  IoColorPalette,
  IoPictograms,
  IoText,
  Pictogram
} from "@io-app/design-system";
import { ColorValue, Platform, StyleSheet } from "react-native";
import Animated, { LinearTransition } from "react-native-reanimated";

import { CircularProgress } from "../../../../../../components/ui/CircularProgress";
import { ReadStatus } from "../types/ReadStatus";

const pictogramMap: Record<ReadStatus, IoPictograms> = {
  idle: "smile",
  reading: Platform.select({ ios: "nfcScaniOS", default: "nfcScanAndroid" }),
  success: "success",
  error: "fatalError"
};

const statusColorMap: Record<ReadStatus, ColorValue> = {
  idle: IoColorPalette.blueIO[500],
  reading: IoColorPalette.blueIO[500],
  success: IoColorPalette.green[500],
  error: IoColorPalette.red[500]
};

type ReadStatusComponentProps = {
  progress?: number;
  status: ReadStatus;
  step?: string;
};

export const ReadStatusComponent = ({
  progress = 0,
  status,
  step
}: ReadStatusComponentProps) => (
  <Animated.View layout={LinearTransition} style={styles.statusContainer}>
    <CircularProgress
      progress={progress * 100}
      radius={125}
      size={250}
      strokeBgColor={IoColorPalette.greyscale[100]}
      strokeColor={statusColorMap[status]}
      strokeWidth={8}
    >
      <>
        <Animated.View layout={LinearTransition}>
          <Pictogram name={pictogramMap[status]} size={180} />
        </Animated.View>
        {status === "reading" && step && (
          <IoText
            color={IoColorPalette.greyscale.black}
            font="FiraCode"
            size={12}
            weight="Bold"
          >
            {step}
          </IoText>
        )}
      </>
    </CircularProgress>
  </Animated.View>
);

const styles = StyleSheet.create({
  statusContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});
