import { ComponentProps, memo, useMemo, useState } from "react";
import { Image, ImageSourcePropType, StyleSheet, View } from "react-native";
import { SvgCssUri } from "react-native-svg/css";

import { Icon } from "../../components/icons";
import { useIOColors } from "../../context";
import { IODimensions } from "../../core";
import { addCacheTimestampToUri } from "../../utils/image";
import avatarSearchPlaceholder from "./placeholder/avatar-placeholder.png";

type Avatar = {
  imageResizeMode?: "contain" | "cover";
  logoUri?: ImageSourcePropType;
  preserveLogoUri?: boolean;
  size: "medium" | "small";
};

const styles = StyleSheet.create({
  avatarWrapper: {
    overflow: "hidden",
    borderWidth: IODimensions.stroke.default,
    borderCurve: "continuous"
  },
  avatarInnerWrapper: {
    overflow: "hidden",
    borderCurve: "continuous"
  },
  avatarImage: {
    resizeMode: "contain",
    height: "100%",
    width: "100%"
  },
  avatarImageCover: {
    resizeMode: "cover"
  }
});

/**
 * Avatar component is used to display the logo of an organization. It accepts
 * the following props:
 *
 * - `logoUri`: the uri of the image to display. If not provided, a placeholder
 *   icon will be displayed. It can be a single uri or an array of uris, in
 *   which case the first one that is available will be used.
 * - `imageResizeMode`: controls how the logo fills its frame. Defaults to
 *   "contain"; "cover" fills the frame and may crop the image.
 * - `preserveLogoUri`: skips the daily Android cache timestamp for logos whose
 *   URL must be requested unchanged.
 * - `shape`: the shape of the avatar, can be "circle" or "square"
 * - `size`: the size of the avatar, can be "small" or "medium"
 *
 * @param AvatarProps
 * @returns
 */
export const Avatar = ({
  imageResizeMode = "contain",
  logoUri,
  preserveLogoUri = false,
  size
}: Avatar) => {
  const avatarColors = useIOColors().component.avatar;
  const [imageIndex, setImageIndex] = useState(0);

  const [source, setSource] = useState(logoUri);
  const imageSource = useMemo(
    () =>
      source === undefined || preserveLogoUri
        ? source
        : addCacheTimestampToUri(source),
    [source, preserveLogoUri]
  );
  const logoKey = JSON.stringify(logoUri);
  const [prevLogoKey, setPrevLogoKey] = useState(logoKey);

  // A recycled list cell receives a different logo: restart from its first
  // source instead of keeping the previous logo or its fallback
  if (logoKey !== prevLogoKey) {
    setPrevLogoKey(logoKey);
    setImageIndex(0);
    setSource(logoUri);
  }

  const onError = () => {
    if (Array.isArray(logoUri) && imageIndex + 1 < logoUri.length) {
      setImageIndex(imageIndex + 1);
      setSource(logoUri[imageIndex + 1]);
      return;
    }
    setSource(undefined);
  };

  const avatarSize = IODimensions.size.avatar[size];
  const avatarPadding = IODimensions.padding.avatar[size];
  const avatarRadius = IODimensions.radius.avatar[size];

  return (
    <View
      accessibilityIgnoresInvertColors
      style={[
        styles.avatarWrapper,
        {
          height: avatarSize,
          width: avatarSize,
          borderRadius: avatarRadius,
          borderColor: avatarColors.border,
          backgroundColor:
            imageSource === undefined
              ? avatarColors.background.placeholder
              : avatarColors.background.logo,
          padding:
            imageSource === undefined
              ? avatarPadding.placeholder
              : avatarPadding.logo
        }
      ]}
    >
      {imageSource === undefined ? (
        <Icon color={avatarColors.icon} name="institution" size={"100%"} />
      ) : (
        <View
          style={[
            styles.avatarInnerWrapper,
            {
              backgroundColor: avatarColors.background.logo,
              borderRadius: avatarRadius - avatarPadding.logo
            }
          ]}
        >
          <Image
            accessibilityIgnoresInvertColors
            onError={onError}
            source={imageSource}
            style={
              imageResizeMode === "cover"
                ? [styles.avatarImage, styles.avatarImageCover]
                : styles.avatarImage
            }
            testID="avatar_image"
          />
        </View>
      )}
    </View>
  );
};

export type AvatarSearchProps = Pick<
  ComponentProps<typeof Image>,
  "defaultSource" | "source"
> & {
  onError?: () => void;
};

/**
 * Displays an institution logo in search results and informational list items,
 * including credential issuance metadata. Despite its name, this component is
 * not limited to search.
 *
 * Supports native image sources and inline SVG data URIs. A placeholder is
 * displayed when no source is provided; callers can handle loading failures
 * through `onError`.
 *
 * Note: On Android, the default source prop is ignored on debug builds.
 *
 * @param AvatarSearchProps
 * @returns
 */
export const AvatarSearch = memo(
  ({ defaultSource, source, onError }: AvatarSearchProps) => {
    const avatarColors = useIOColors().component.avatar;

    // Visual attributes
    const avatarSize = IODimensions.size.avatar.small;
    const borderRadius = IODimensions.radius.avatar.small;
    const internalSpace = IODimensions.padding.avatar.small.logo;
    const innerRadius = borderRadius - internalSpace;
    const defaultPlaceholder = defaultSource ?? avatarSearchPlaceholder;
    const imageUri =
      source === undefined ? undefined : Image.resolveAssetSource(source)?.uri;
    const svgUri = imageUri?.startsWith("data:image/svg+xml;base64")
      ? imageUri
      : undefined;

    return (
      <View
        accessibilityIgnoresInvertColors
        style={[
          styles.avatarWrapper,
          {
            borderRadius,
            height: avatarSize,
            width: avatarSize,
            borderColor: avatarColors.border,
            backgroundColor: avatarColors.background.logo,
            padding: internalSpace
          }
        ]}
      >
        <View
          style={[
            styles.avatarInnerWrapper,
            {
              backgroundColor: avatarColors.background.logo,
              borderRadius: innerRadius
            }
          ]}
        >
          {svgUri ? (
            <SvgCssUri
              height="100%"
              onError={onError}
              preserveAspectRatio="xMidYMid meet"
              uri={svgUri}
              width="100%"
            />
          ) : source === undefined ? (
            <Image
              accessibilityIgnoresInvertColors
              source={defaultPlaceholder}
              style={styles.avatarImage}
            />
          ) : (
            <Image
              accessibilityIgnoresInvertColors
              onError={onError}
              source={source}
              style={styles.avatarImage}
            />
          )}
        </View>
      </View>
    );
  }
);
