import { useMemo } from "react";
import { ColorValue, DimensionValue, ViewStyle } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";

import { useIOColors } from "../../context";
import { IoEasingCurves } from "../../core";
import { WithTestID } from "../../utils/types";

const ANIMATION_DURATION = 1250;
const [OPACITY_MIN, OPACITY_MAX] = [0.35, 0.75];
const OPACITY_REDUCED_MOTION = (OPACITY_MAX + OPACITY_MIN) / 2;

const pulseKeyframes = {
  "0%, 100%": { opacity: OPACITY_MAX },
  "50%": { opacity: OPACITY_MIN }
};

export type IoSkeleton = WithTestID<
  (IoSkeletonRectangle | IoSkeletonSquare) & {
    color?: ColorValue;
  }
>;

type IoSkeletonRectangle = {
  height: number;
  radius?: number;
  shape: "rectangle";
  size?: never;
  width: DimensionValue;
};

type IoSkeletonSquare = {
  height?: never;
  radius?: number;
  shape: "square";
  size: number;
  width?: never;
};

export const IoSkeleton = ({
  shape,
  size,
  width,
  height,
  radius: borderRadius,
  color,
  testID
}: IoSkeleton) => {
  const reduceMotion = useReducedMotion();
  const skeletonColors = useIOColors().component.skeleton;

  const backgroundColor = color ?? skeletonColors.background;

  const baseStyle: ViewStyle = useMemo(
    () => ({
      backgroundColor,
      width: shape === "square" ? size : width,
      height: shape === "square" ? size : height,
      borderRadius,
      borderCurve: "continuous"
    }),
    [backgroundColor, shape, size, width, height, borderRadius]
  );

  return (
    <Animated.View
      style={[
        baseStyle,
        reduceMotion
          ? { opacity: OPACITY_REDUCED_MOTION }
          : {
              animationName: pulseKeyframes,
              animationDuration: `${ANIMATION_DURATION}ms`,
              animationIterationCount: "infinite",
              animationTimingFunction: IoEasingCurves.easeInOutSine
            }
      ]}
      testID={testID}
    />
  );
};
