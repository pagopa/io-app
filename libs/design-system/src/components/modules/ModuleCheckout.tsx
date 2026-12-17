import {
  Image,
  ImageSourcePropType,
  ImageURISource,
  StyleSheet,
  View
} from "react-native";

import { useIOColors } from "../../context";
import { IoDimensions, IoTypography } from "../../core";
import { IoButton } from "../buttons";
import { HStack, VStack } from "../layout";
import { IoLogoPaymentType, LogoPayment } from "../logos";
import { IoSkeleton } from "../skeleton";
import { BodySmall, H6 } from "../typography";
import { ModuleStatic } from "./ModuleStatic";
import { PressableModuleBase } from "./PressableModuleBase";

export type ModuleCheckoutProps = BaseProps | LoadingProps;

type BaseProps = ImageProps & {
  ctaText?: string;
  isLoading?: false;
  onPress: () => void;
  paymentLogo?: IoLogoPaymentType;
  subtitle?: string;
  title: string;
};

type ImageProps =
  | { image: ImageSourcePropType | ImageURISource; paymentLogo?: never }
  | { image?: never; paymentLogo: IoLogoPaymentType }
  | { image?: never; paymentLogo?: never };

type LoadingProps = {
  isLoading: true;
  loadingAccessibilityLabel?: string;
};

const ModuleBaseContent = ({
  paymentLogo,
  image,
  title,
  subtitle
}: Pick<BaseProps, "paymentLogo" | "subtitle" | "title"> &
  Pick<ImageProps, "image">) => {
  const moduleColors = useIOColors().component.module;

  return (
    <HStack
      space={IoDimensions.gap.module.leading}
      style={{ alignItems: "center", flexShrink: 1 }}
    >
      {/* Graphical elements */}
      {paymentLogo ? (
        <LogoPayment name={paymentLogo} />
      ) : (
        image != null && (
          <Image
            accessibilityIgnoresInvertColors={true}
            source={image}
            style={styles.image}
          />
        )
      )}

      <View style={{ flexGrow: 1, flexShrink: 1 }}>
        <H6 color={moduleColors.foreground.title}>{title}</H6>
        {subtitle && (
          <BodySmall
            color={moduleColors.foreground.description}
            weight="Regular"
          >
            {subtitle}
          </BodySmall>
        )}
      </View>
    </HStack>
  );
};

export const ModuleCheckout = (props: ModuleCheckoutProps) => {
  if (props.isLoading) {
    return (
      <ModuleCheckoutSkeleton
        loadingAccessibilityLabel={props.loadingAccessibilityLabel}
      />
    );
  }

  const { paymentLogo, image, title, subtitle, ctaText, onPress } = props;

  return ctaText ? (
    <PressableModuleBase
      accessibilityLabel={
        subtitle ? `${title}, ${subtitle}, ${ctaText}` : `${title}, ${ctaText}`
      }
      onPress={onPress}
    >
      <HStack
        space={IoDimensions.gap.module.trailing}
        style={{ alignItems: "center" }}
      >
        <ModuleBaseContent
          image={image}
          paymentLogo={paymentLogo}
          subtitle={subtitle}
          title={title}
        />
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          pointerEvents="none"
        >
          <IoButton label={ctaText} onPress={() => null} variant="link" />
        </View>
      </HStack>
    </PressableModuleBase>
  ) : (
    <ModuleStatic>
      <ModuleBaseContent
        image={image}
        paymentLogo={paymentLogo}
        subtitle={subtitle}
        title={title}
      />
    </ModuleStatic>
  );
};

const ModuleCheckoutSkeleton = ({
  loadingAccessibilityLabel
}: Pick<LoadingProps, "loadingAccessibilityLabel">) => (
  <ModuleStatic
    accessibilityLabel={loadingAccessibilityLabel}
    accessibilityState={{ busy: true }}
    accessible={true}
    endBlock={
      <IoSkeleton
        height={IoTypography.buttonText.size}
        radius={IoDimensions.radius.skeleton.text}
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
            height={IoTypography.h6.size}
            radius={IoDimensions.radius.skeleton.text}
            shape="rectangle"
            width="85%"
          />
          <IoSkeleton
            height={IoTypography.bodySmall.size}
            radius={IoDimensions.radius.skeleton.text}
            shape="rectangle"
            width="55%"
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
