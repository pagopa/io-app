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
import { AccessibilityInfo, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  withSpring
} from "react-native-reanimated";

import { CircularProgress } from "../../../../components/ui/CircularProgress";
import { IOScrollView } from "../../../../components/ui/IOScrollView";
import { isDevEnv } from "../../../../utils/environment";
import { platformSelect } from "../../utils";

export type CieCardReadContentProps = {
  /** @platform iOS, or Android with `illustration` */
  hiddenProgressBar?: boolean;
  /**
   * Replaces the circular progress and pictogram with a linear progress bar and
   * the given illustration
   *
   * @platform Android
   */
  illustration?: ReactNode;
  pictogram: IOPictograms;
  primaryAction?: Omit<IOButtonBlockSpecificProps, "variant">;
  progress?: number;
  secondaryAction?: Omit<IOButtonLinkSpecificProps, "variant">;
  subtitle?: string;
  title: string;
};

type TextAlignmentProps = {
  /** Android layout: centered under the progress */
  centered?: boolean;
};

/** Renders the component title, left-aligned (iOS) or centered (Android) */
const Title = ({
  title,
  centered
}: Pick<CieCardReadContentProps, "title"> & TextAlignmentProps) => (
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

/** Renders the component subtitle, left-aligned (iOS) or centered (Android) */
const Subtitle = ({
  subtitle,
  centered
}: Pick<CieCardReadContentProps, "subtitle"> & TextAlignmentProps) => {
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

/** Renders the content actions (Android) or footer actions (iOS) */
const Actions = (
  props: Pick<CieCardReadContentProps, "primaryAction" | "secondaryAction">
) =>
  platformSelect({
    ios: (
      <VStack space={16}>
        {props.primaryAction ? (
          <IOButton {...props.primaryAction} fullWidth={true} variant="solid" />
        ) : null}
        {props.secondaryAction ? (
          <View style={{ alignSelf: "center" }}>
            <IOButton {...props.secondaryAction} variant="link" />
          </View>
        ) : null}
      </VStack>
    ),
    default: (
      <VStack space={24}>
        {props.primaryAction && (
          <View style={{ alignItems: "center" }}>
            <View>
              <IOButton variant="solid" {...props.primaryAction} />
            </View>
          </View>
        )}
        {props.secondaryAction && (
          <View style={{ alignItems: "center" }}>
            <View>
              <IOButton variant="link" {...props.secondaryAction} />
            </View>
          </View>
        )}
      </VStack>
    )
  });

/**
 * Custom progress bar for read progress visualization
 *
 * TODO: use ProgressLoader from the DS
 *
 * @param props.progress - Progress value from 0 to 1
 */
const LinearProgressBar = (
  props: Pick<CieCardReadContentProps, "progress">
) => {
  const { progress = 0 } = props;
  const [width, setWidth] = useState(0);
  const colors = useIOColors();

  const backgroundColor = colors.stroke.default;
  const foregroundColor = colors.foreground.accent;

  // Convert progress to 0-100 scale and round to avoid floating-point precision issues
  const progressPercent = Math.round(
    Math.max(Math.min(progress, 1.0), 0) * 100
  );

  const animatedWidth = useDerivedValue(() =>
    withSpring(
      Math.round((progressPercent * width) / 100),
      IOSpringValues.accordion
    )
  );

  const animatedStyle = useAnimatedStyle(() => ({
    width: animatedWidth.value
  }));

  const a11yLabel = I18n.t("global.accessibility.cieReadingProgress", {
    percentage: progressPercent
  });

  return (
    <View
      accessibilityLabel={a11yLabel}
      accessibilityRole="progressbar"
      accessibilityValue={{
        min: 0,
        max: 100,
        now: progressPercent
      }}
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
        backgroundColor
      }}
    >
      <Animated.View
        style={[
          animatedStyle,
          { height: 4, backgroundColor: foregroundColor, borderRadius: 4 }
        ]}
      />
    </View>
  );
};

const ContentIos = (props: CieCardReadContentProps) => (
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
        <Pictogram
          name={props.pictogram}
          size={IODimensions.size.pictogram.screen}
        />
      </HStack>
    </VStack>
    <Actions
      primaryAction={props.primaryAction}
      secondaryAction={props.secondaryAction}
    />
  </ContentWrapper>
);

const ContentAndroid = (props: CieCardReadContentProps) => {
  const colors = useIOColors();
  const announceStep = 30;

  const progressPercent = Math.round(
    Math.max(Math.min(props.progress ?? 0, 1.0), 0) * 100
  );

  const stepped = Math.floor(progressPercent / announceStep) * announceStep;

  useEffect(() => {
    const announcement = I18n.t("global.accessibility.cieReadingProgress", {
      percentage: stepped
    });
    AccessibilityInfo.announceForAccessibility(announcement);
  }, [stepped]);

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
        <Actions
          primaryAction={props.primaryAction}
          secondaryAction={props.secondaryAction}
        />
      </IOScrollView>
    );
  }

  return (
    <IOScrollView centerContent>
      <ContentWrapper>
        <VStack space={24}>
          <CircularProgress
            progress={(props.progress || 0) * 100}
            radius={120}
            size={240}
            strokeBgColor={colors.stroke.default}
            strokeColor={colors.foreground.accent}
            strokeWidth={4}
          >
            <Pictogram name={props.pictogram} size={180} />
          </CircularProgress>
          <VStack space={8}>
            <Title centered title={props.title} />
            <Subtitle centered subtitle={props.subtitle} />
          </VStack>
          <Actions
            primaryAction={props.primaryAction}
            secondaryAction={props.secondaryAction}
          />
        </VStack>
      </ContentWrapper>
    </IOScrollView>
  );
};

/**
 * Renders the read progress screen content based on the platform. It is fully
 * customizable via props and it is used as base component to display the
 * reading, failure and success states for the CIE manager flow.
 */
export const CieCardReadContent = platformSelect({
  ios: ContentIos,
  default: ContentAndroid
});

export const testable = isDevEnv
  ? {
      ContentIos,
      ContentAndroid
    }
  : undefined;
