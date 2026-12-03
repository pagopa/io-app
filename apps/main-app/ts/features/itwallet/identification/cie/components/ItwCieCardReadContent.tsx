import {
  Body,
  ContentWrapper,
  H3,
  H4,
  HStack,
  IOButton,
  IOButtonBlockSpecificProps,
  IOButtonLinkSpecificProps,
  IODimensions,
  IOPictograms,
  IOSpringValues,
  Pictogram,
  useIOColors,
  VSpacer,
  VStack
} from "@io-app/design-system";
import I18n from "i18next";
import { ReactNode, useEffect, useState } from "react";
import { AccessibilityInfo, Platform, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  withSpring
} from "react-native-reanimated";

import { IOScrollView } from "../../../../../components/ui/IOScrollView";

export type ItwCieCardReadContentProps = {
  hiddenProgressBar?: boolean;
  /**
   * Replaces the pictogram with the given illustration and a linear progress
   * bar
   *
   * @platform Android
   */
  illustration?: ReactNode;
  pictogram?: IOPictograms;
  primaryAction?: Omit<IOButtonBlockSpecificProps, "variant">;
  progress?: number;
  secondaryAction?: Omit<IOButtonLinkSpecificProps, "variant">;
  subtitle?: string;
  title: string;
};

type Centered = { centered?: boolean };

const Title = ({
  title,
  centered
}: Centered & Pick<ItwCieCardReadContentProps, "title">) => (
  <View>
    {/* A11y live node */}
    <View
      accessibilityLabel={title}
      accessibilityLiveRegion="polite"
      accessible
      importantForAccessibility="yes"
      style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
    />
    {centered ? (
      <H3 style={{ textAlign: "center" }}>{title}</H3>
    ) : (
      <H4>{title}</H4>
    )}
  </View>
);

const Subtitle = ({
  subtitle,
  centered
}: Centered & Pick<ItwCieCardReadContentProps, "subtitle">) => {
  const colors = useIOColors();

  if (subtitle === undefined) {
    return null;
  }
  return (
    <Body
      color={colors.text.content.tertiary}
      style={centered ? { textAlign: "center" } : undefined}
    >
      {subtitle}
    </Body>
  );
};

const ActionsIos = ({
  primaryAction,
  secondaryAction
}: Pick<ItwCieCardReadContentProps, "primaryAction" | "secondaryAction">) => (
  <VStack space={16}>
    {primaryAction && (
      <IOButton {...primaryAction} fullWidth={true} variant="solid" />
    )}
    {secondaryAction && (
      <View style={{ alignSelf: "center" }}>
        <IOButton {...secondaryAction} variant="link" />
      </View>
    )}
  </VStack>
);

const ActionsAndroid = ({
  primaryAction,
  secondaryAction
}: Pick<ItwCieCardReadContentProps, "primaryAction" | "secondaryAction">) => (
  <VStack space={24}>
    {primaryAction && (
      <View style={{ alignItems: "center" }}>
        <View>
          <IOButton variant="solid" {...primaryAction} />
        </View>
      </View>
    )}
    {secondaryAction && (
      <View style={{ alignItems: "center" }}>
        <View>
          <IOButton variant="link" {...secondaryAction} />
        </View>
      </View>
    )}
  </VStack>
);

const LinearProgressBar = ({ progress = 0 }: { progress?: number }) => {
  const [width, setWidth] = useState(0);
  const colors = useIOColors();
  const progressPercent = Math.round(
    Math.max(Math.min(progress, 1.0), 0) * 100
  );
  const announcedPercent = Math.floor(progressPercent / 30) * 30;

  useEffect(() => {
    if (Platform.OS === "android") {
      AccessibilityInfo.announceForAccessibility(
        I18n.t("global.accessibility.cieReadingProgress", {
          percentage: announcedPercent
        })
      );
    }
  }, [announcedPercent]);

  const animatedWidth = useDerivedValue(() =>
    withSpring(
      Math.round((progressPercent * width) / 100),
      IOSpringValues.accordion
    )
  );
  const animatedStyle = useAnimatedStyle(() => ({
    width: animatedWidth.value
  }));

  return (
    <View
      accessibilityLabel={I18n.t("global.accessibility.cieReadingProgress", {
        percentage: progressPercent
      })}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: progressPercent }}
      accessible={true}
      focusable
      importantForAccessibility="yes"
      onLayout={e => setWidth(e.nativeEvent.layout.width)}
      /* We set a fixed height to make the component focusable on Android */
      style={{
        width: "100%",
        height: 4,
        justifyContent: "center",
        borderRadius: 4,
        backgroundColor: colors.stroke.default
      }}
    >
      <Animated.View
        style={[
          animatedStyle,
          {
            height: 4,
            backgroundColor: colors.foreground.accent,
            borderRadius: 4
          }
        ]}
      />
    </View>
  );
};

const ContentIos = (props: ItwCieCardReadContentProps) => (
  <ContentWrapper style={{ flex: 1 }}>
    <VSpacer size={32} />
    <VStack space={16} style={{ flex: 1 }}>
      {!props.hiddenProgressBar && (
        <LinearProgressBar progress={props.progress} />
      )}
      <HStack space={32}>
        <View style={{ flex: 1, paddingVertical: 8, gap: 4 }}>
          <Title title={props.title} />
          <Subtitle subtitle={props.subtitle} />
        </View>
        {props.pictogram && (
          <Pictogram
            name={props.pictogram}
            size={IODimensions.size.pictogram.screen}
          />
        )}
      </HStack>
    </VStack>
    <ActionsIos {...props} />
  </ContentWrapper>
);

const ContentAndroid = (props: ItwCieCardReadContentProps) => {
  if (props.illustration !== undefined) {
    return (
      <IOScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <VSpacer size={40} />
        <VStack space={24}>
          <VStack space={8}>
            <Title centered title={props.title} />
            <Subtitle centered subtitle={props.subtitle} />
          </VStack>
          {!props.hiddenProgressBar && (
            <LinearProgressBar progress={props.progress} />
          )}
        </VStack>
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          {props.illustration}
        </View>
        <ActionsAndroid {...props} />
      </IOScrollView>
    );
  }

  return (
    <IOScrollView centerContent>
      <ContentWrapper>
        <VStack space={24}>
          {props.pictogram && (
            <View style={{ alignItems: "center" }}>
              <Pictogram name={props.pictogram} size={180} />
            </View>
          )}
          <VStack space={8}>
            <Title centered title={props.title} />
            <Subtitle centered subtitle={props.subtitle} />
          </VStack>
          <ActionsAndroid {...props} />
        </VStack>
      </ContentWrapper>
    </IOScrollView>
  );
};

/**
 * Card reading content of the IT-Wallet CIE flow: a pictogram, or on Android an
 * illustration with a linear progress bar, followed by text and actions.
 */
export const ItwCieCardReadContent = (props: ItwCieCardReadContentProps) =>
  Platform.OS === "ios" ? (
    <ContentIos {...props} />
  ) : (
    <ContentAndroid {...props} />
  );
