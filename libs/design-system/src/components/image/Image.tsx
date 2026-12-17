import { useMemo } from "react";
import { FlexStyle, Image, ImageProps, StyleSheet } from "react-native";

type IoAspectRatioScale = "1:1" | "3:4" | "4:3" | "16:9" | "21:9";

const IoAspectRatioScaleMap: Record<IoAspectRatioScale, number> = {
  "1:1": 1,
  "4:3": 4 / 3,
  "16:9": 16 / 9,
  "3:4": 3 / 4,
  "21:9": 21 / 9
};

type IoImageProps = {
  alt: string;
  aspectRatio?: IoAspectRatioScale;
  imageProps: Omit<ImageProps, "alt" | "style">;
};

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: undefined,
    resizeMode: "cover"
  }
});

/**
 * Image component that supports specific aspect ratio scales and sets alt text
 * as mandatory.
 *
 * @param imageProps
 * @param alt
 * @param aspectRatio
 */
export const IoImage = ({
  imageProps,
  alt,
  aspectRatio = "1:1"
}: IoImageProps) => {
  const aspectRatioStyle: Pick<FlexStyle, "aspectRatio"> = useMemo(
    () => ({
      aspectRatio: IoAspectRatioScaleMap[aspectRatio]
    }),
    [aspectRatio]
  );

  return (
    <Image
      accessibilityIgnoresInvertColors
      {...imageProps}
      alt={alt}
      style={[styles.image, aspectRatioStyle]}
    />
  );
};
