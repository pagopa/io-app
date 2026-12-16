import { isValidElement, ReactElement } from "react";
import {
  Image,
  ImageSourcePropType,
  ImageURISource,
  StyleSheet,
  View
} from "react-native";
import { SvgProps } from "react-native-svg";

import { useIOColors } from "../../context";
import { IoDimensions, IoRoleColor, IoTypography } from "../../core";
import { useIOFontDynamicScale } from "../../utils/accessibility";
import { WithTestID } from "../../utils/types";
import { Badge } from "../badge";
import { Icon, IoIcons } from "../icons";
import { HStack, VStack } from "../layout";
import { LoadingSpinner } from "../loadingSpinner";
import { IoSkeleton } from "../skeleton";
import { BodySmall, LabelMini } from "../typography";
import { ModuleStatic } from "./ModuleStatic";
import {
  PressableModuleBase,
  PressableModuleBaseProps
} from "./PressableModuleBase";
type BaseProps = ImageProps &
  PressableModuleBaseProps & {
    badge?: Badge;
    /* A semantic token: it has a value in both modes */
    iconColor?: IoRoleColor<"foreground">;
    isFetching?: boolean;
    isLoading?: false;
    rightIcon?: IoIcons;
    subtitle?: string;
    title: string;
  };

type ImageProps =
  | { icon: IoIcons; image?: never }
  | {
      icon?: never;
      image: ImageSourcePropType | ImageURISource | ReactElement<SvgProps>;
    };

type LoadingProps = {
  isLoading: true;
  loadingAccessibilityLabel?: string;
};

type ModuleNavigationAltProps = BaseProps | LoadingProps;

export const ModuleNavigationAlt = (
  props: WithTestID<ModuleNavigationAltProps>
) => {
  const moduleColors = useIOColors().component.module;
  const { hugeFontEnabled } = useIOFontDynamicScale();

  if (props.isLoading) {
    return (
      <ModuleNavigationAltSkeleton
        loadingAccessibilityLabel={props.loadingAccessibilityLabel}
      />
    );
  }

  const {
    testID,
    icon,
    iconColor = moduleColors.foreground.icon.action,
    image,
    title,
    subtitle,
    onPress,
    badge,
    isFetching,
    rightIcon,
    ...pressableProps
  } = props;

  const iconComponent = icon && (
    <Icon
      color={iconColor}
      name={icon}
      size={IoDimensions.size.icon.module.large}
    />
  );

  const imageComponent = () => {
    if (image == null) {
      return null;
    }

    if (isValidElement(image)) {
      return image;
    } else {
      return (
        <View>
          <Image
            accessibilityIgnoresInvertColors={true}
            source={image as ImageSourcePropType}
            style={styles.image}
          />
        </View>
      );
    }
  };

  const endComponent = () => {
    if (isFetching) {
      return (
        <LoadingSpinner
          testID={testID ? `${testID}_activityIndicator` : undefined}
        />
      );
    }
    if (onPress) {
      return (
        <Icon
          color={moduleColors.foreground.icon.action}
          name={rightIcon ?? "chevronRightListItem"}
          size={IoDimensions.size.icon.chevron}
          testID={testID ? `${testID}_icon` : undefined}
        />
      );
    }
    return null;
  };

  return (
    <PressableModuleBase {...pressableProps} onPress={onPress} testID={testID}>
      <HStack
        space={IoDimensions.gap.module.trailing}
        style={{ alignItems: "center" }}
      >
        <HStack
          space={IoDimensions.gap.module.leading}
          style={{ alignItems: "center", flexGrow: 1, flexShrink: 1 }}
        >
          {!hugeFontEnabled && (
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                width: IoDimensions.size.module.graphic,
                height: IoDimensions.size.module.graphic
              }}
            >
              {iconComponent ?? imageComponent()}
            </View>
          )}

          <VStack
            space={IoDimensions.gap.module.topElement}
            style={{ flexShrink: 1, alignItems: "flex-start" }}
          >
            {badge ? <Badge {...badge} /> : null}
            <View>
              <BodySmall
                color={moduleColors.foreground.action}
                numberOfLines={2}
                style={{ flexShrink: 1 }}
                weight="Semibold"
              >
                {title}
              </BodySmall>
              {subtitle && (
                <LabelMini
                  color={moduleColors.foreground.description}
                  weight="Regular"
                >
                  {subtitle}
                </LabelMini>
              )}
            </View>
          </VStack>
        </HStack>
        {endComponent()}
      </HStack>
    </PressableModuleBase>
  );
};

const ModuleNavigationAltSkeleton = ({
  loadingAccessibilityLabel
}: Pick<LoadingProps, "loadingAccessibilityLabel">) => (
  <ModuleStatic
    accessibilityLabel={loadingAccessibilityLabel}
    accessibilityState={{ busy: true }}
    accessible={true}
    startBlock={
      <HStack
        space={IoDimensions.gap.module.leading}
        style={{ alignItems: "center", flexGrow: 1, flexShrink: 1 }}
      >
        <IoSkeleton
          radius={IoDimensions.radius.skeleton.graphic}
          shape="square"
          size={IoDimensions.size.module.graphic}
        />
        <VStack
          space={IoDimensions.gap.skeleton.items}
          style={{ flexGrow: 1, flexShrink: 1 }}
        >
          <IoSkeleton
            height={IoTypography.bodySmall.size}
            radius={IoDimensions.radius.skeleton.text}
            shape="rectangle"
            width="40%"
          />
          <IoSkeleton
            height={IoTypography.labelMini.size}
            radius={IoDimensions.radius.skeleton.text}
            shape="rectangle"
            width="65%"
          />
        </VStack>
      </HStack>
    }
  />
);

const styles = StyleSheet.create({
  image: {
    width: IoDimensions.size.module.graphic,
    height: IoDimensions.size.module.graphic,
    resizeMode: "contain"
  }
});
