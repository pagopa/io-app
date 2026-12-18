import {
  Image,
  ImageSourcePropType,
  ImageURISource,
  StyleSheet,
  View
} from "react-native";

import { useIOColors } from "../../context";
import { IoDimensions, IoTypography } from "../../core";
import { useIOFontDynamicScale } from "../../utils/accessibility";
import { WithTestID } from "../../utils/types";
import { Badge } from "../badge";
import { Icon, IoIcons } from "../icons";
import { HStack, VStack } from "../layout";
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
    isLoading?: false;
    subtitle?: string;
    title: string;
  };

type ImageProps =
  | { icon: IoIcons; image?: never }
  | { icon?: never; image: ImageSourcePropType | ImageURISource };

type LoadingProps = {
  isLoading: true;
  loadingAccessibilityLabel?: string;
};

type ModuleNavigationProps = BaseProps | LoadingProps;

export const ModuleNavigation = (props: WithTestID<ModuleNavigationProps>) => {
  const moduleColors = useIOColors().component.module;
  const { hugeFontEnabled } = useIOFontDynamicScale();

  if (props.isLoading) {
    return (
      <ModuleNavigationSkeleton
        loadingAccessibilityLabel={props.loadingAccessibilityLabel}
      />
    );
  }

  const { icon, image, title, subtitle, onPress, badge, ...pressableProps } =
    props;

  const iconComponent = icon && !hugeFontEnabled && (
    <Icon
      color={moduleColors.foreground.icon.decorative}
      name={icon}
      size={IoDimensions.size.icon.module.default}
    />
  );

  const imageComponent = image != null && (
    <Image
      accessibilityIgnoresInvertColors={true}
      source={image}
      style={styles.image}
    />
  );

  return (
    <PressableModuleBase {...pressableProps} onPress={onPress}>
      <HStack
        space={IoDimensions.gap.module.trailing}
        style={{ alignItems: "center" }}
      >
        <HStack
          space={IoDimensions.gap.module.leading}
          style={{ alignItems: "center", flexGrow: 1, flexShrink: 1 }}
        >
          {iconComponent ?? imageComponent}

          <View style={{ flexShrink: 1 }}>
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
        </HStack>
        {badge ? (
          <Badge {...badge} />
        ) : onPress ? (
          <Icon
            color={moduleColors.foreground.icon.action}
            name="chevronRightListItem"
            size={IoDimensions.size.icon.chevron}
          />
        ) : null}
      </HStack>
    </PressableModuleBase>
  );
};

const ModuleNavigationSkeleton = ({
  loadingAccessibilityLabel
}: Pick<LoadingProps, "loadingAccessibilityLabel">) => (
  <ModuleStatic
    accessibilityLabel={loadingAccessibilityLabel}
    accessibilityState={{ busy: true }}
    accessible={true}
    endBlock={
      <IoSkeleton
        height={IoDimensions.height.badge}
        radius={IoDimensions.radius.badge}
        shape="rectangle"
        width={64}
      />
    }
    startBlock={
      <HStack
        space={IoDimensions.gap.module.leading}
        style={{ alignItems: "center", flexGrow: 1, flexShrink: 1 }}
      >
        <IoSkeleton
          radius={IoDimensions.radius.skeleton.graphic}
          shape="square"
          size={IoDimensions.size.icon.module.default}
        />
        <VStack
          space={IoDimensions.gap.skeleton.items}
          style={{ flexGrow: 1, flexShrink: 1 }}
        >
          <IoSkeleton
            height={IoTypography.bodySmall.size}
            radius={IoDimensions.radius.skeleton.text}
            shape="rectangle"
            width="50%"
          />
          <IoSkeleton
            height={IoTypography.labelMini.size}
            radius={IoDimensions.radius.skeleton.text}
            shape="rectangle"
            width="80%"
          />
        </VStack>
      </HStack>
    }
  />
);

const styles = StyleSheet.create({
  image: {
    width: IoDimensions.size.icon.module.default,
    height: IoDimensions.size.icon.module.default,
    resizeMode: "contain"
  }
});
