import {
  createRef,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState
} from "react";
import {
  AccessibilityInfo,
  ColorValue,
  findNodeHandle,
  Platform,
  StyleSheet,
  View
} from "react-native";
import Animated, {
  AnimatedRef,
  interpolate,
  interpolateColor,
  SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useScrollOffset,
  useSharedValue,
  withSpring,
  withTiming
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";

import { useIOColors } from "../../context";
import {
  alertEdgeToEdgeInsetTransitionConfig,
  IoColors,
  IoDimensions,
  IoSpringValues,
  IoTypography,
  withAlpha
} from "../../core";
import { WithTestID } from "../../utils/types";
import { IconButton } from "../buttons/IconButton";
import { HSpacer, HStack } from "../layout";
import { AnimatedIOText } from "../typography";
import { HeaderActionProps } from "./common";

export type HeaderSecondLevel = BackProps &
  (Base | OneAction | ThreeActions | TwoActions) &
  DiscreteTransitionProps;

type BackProps =
  | {
      backAccessibilityLabel: string;
      backTestID?: string;
      goBack: () => void;
    }
  | {
      backAccessibilityLabel?: never;
      backTestID?: never;
      goBack?: never;
    };

interface Base extends CommonProps {
  firstAction?: never;
  secondAction?: never;
  thirdAction?: never;
  type: "base";
}

type CommonProps = WithTestID<{
  backgroundColor?: string;
  /** Disables the actions' press animation. See `IconButton`. */
  disablePressAnimation?: boolean;
  // Prevents screen readers from focusing on the title when other elements are focused
  // (e.g. when an input text is throwing an error)
  ignoreAccessibilityCheck?: boolean;
  ignoreSafeAreaMargin?: boolean;
  scrollValues?: ScrollValues;
  title: string;
  // Visual attributes
  transparent?: boolean;
  variant?: "contrast" | "neutral" | "primary";
}>;

type DiscreteTransitionProps =
  | {
      animatedRef:
        | AnimatedRef<Animated.FlatList<any>>
        | AnimatedRef<Animated.ScrollView>;
      enableDiscreteTransition: true;
    }
  | {
      animatedRef?: never;
      enableDiscreteTransition?: false;
    };

interface OneAction extends CommonProps {
  firstAction: HeaderActionProps;
  secondAction?: never;
  thirdAction?: never;
  type: "singleAction";
}

type ScrollValues = {
  contentOffsetY: SharedValue<number>;
  triggerOffset: number;
};

interface ThreeActions extends CommonProps {
  firstAction: HeaderActionProps;
  secondAction: HeaderActionProps;
  thirdAction: HeaderActionProps;
  type: "threeActions";
}

interface TwoActions extends CommonProps {
  firstAction: HeaderActionProps;
  secondAction: HeaderActionProps;
  thirdAction?: never;
  type: "twoActions";
}

const styles = StyleSheet.create({
  headerInner: {
    paddingHorizontal: IoDimensions.padding.screen.default,
    height: IoDimensions.height.header,
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  titleContainer: {
    flexGrow: 1,
    flexShrink: 1,
    marginHorizontal: IoDimensions.gap.header.title
  }
});

const getIsTitleAccessible = (title: string) => !!title.trim();

const getIsTitleInitiallyVisible = (
  enableDiscreteTransition: boolean,
  hasScrollValues: boolean
) => !enableDiscreteTransition && !hasScrollValues;

const getInitialAccessibilityImportance = (
  isTitleAccessible: boolean,
  isTitleInitiallyVisible: boolean
): "no-hide-descendants" | "yes" =>
  isTitleAccessible && isTitleInitiallyVisible ? "yes" : "no-hide-descendants";

const getIsTitleAccessibleToScreenReader = (
  isTitleAccessible: boolean,
  importantForAccessibility: "no-hide-descendants" | "yes"
) => isTitleAccessible && importantForAccessibility === "yes";

export const hasReachedTitleVisibilityThreshold = (
  offset: number,
  threshold: number
) => {
  "worklet";
  return threshold > 0 ? offset >= threshold : offset > 0;
};

/**
 * HeaderSecondLevel component is used to display the header on pages on the
 * second level of navigation.
 *
 * @param {HeaderSecondLevel} props - The props of the component
 * @returns React Element
 */
export const HeaderSecondLevel = ({
  scrollValues = undefined,
  goBack,
  backAccessibilityLabel,
  backTestID,
  title,
  type,
  variant,
  backgroundColor,
  disablePressAnimation = false,
  transparent = false,
  ignoreSafeAreaMargin = false,
  enableDiscreteTransition = false,
  animatedRef,
  testID,
  firstAction,
  secondAction,
  thirdAction,
  ignoreAccessibilityCheck = false
}: HeaderSecondLevel) => {
  const scrollOffset = useScrollOffset(
    animatedRef as AnimatedRef<Animated.ScrollView>
  );

  const titleRef = createRef<View>();

  const colors = useIOColors();
  const headerColors = colors.component.header;
  const insets = useSafeAreaInsets();
  const isTitleAccessible = useMemo(() => getIsTitleAccessible(title), [title]);
  const isTitleInitiallyVisible = getIsTitleInitiallyVisible(
    enableDiscreteTransition,
    scrollValues !== undefined
  );
  const paddingTop = useSharedValue(ignoreSafeAreaMargin ? 0 : insets.top);

  // If the variant is not set, set a fallback color
  const defaultIconColor = variant ?? "neutral";

  /* We apply the same logic of `persistentColorMode`
  to the title color: if variant is set, the color will
  be persistent, otherwise it will vary depending
  on the color scheme. */
  const titleColorScheme = variant
    ? IoColors[variant === "contrast" ? "dark" : "light"]
    : colors;

  const titleColor: ColorValue =
    titleColorScheme.component.header.foreground.default;

  /* Visual attributes when there are transitions between states */
  const headerBgColorSolidState =
    backgroundColor ?? headerColors.background.default;

  const headerBgColorTransparentState = transparent
    ? withAlpha(headerBgColorSolidState, 0)
    : headerBgColorSolidState;

  const borderColorSolidState = backgroundColor ?? headerColors.border;
  const borderColorTransparentState = withAlpha(borderColorSolidState, 0);

  useLayoutEffect(() => {
    if (
      isTitleAccessible &&
      isTitleInitiallyVisible &&
      !ignoreAccessibilityCheck
    ) {
      const reactNode = findNodeHandle(titleRef.current);
      if (reactNode !== null) {
        AccessibilityInfo.setAccessibilityFocus(reactNode);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const bgColorDiscreteTransition = useDerivedValue(() =>
    withSpring(scrollOffset.value > 0 ? 1 : 0, IoSpringValues.header)
  );

  useEffect(() => {
    paddingTop.value = withTiming(
      ignoreSafeAreaMargin ? 0 : insets.top,
      alertEdgeToEdgeInsetTransitionConfig
    );
  }, [ignoreSafeAreaMargin, insets.top, paddingTop]);

  const animatedPaddingStyle = useAnimatedStyle(() => ({
    marginTop: paddingTop.value
  }));

  const headerWrapperAnimatedStyle = useAnimatedStyle(() => ({
    backgroundColor: enableDiscreteTransition
      ? interpolateColor(
          bgColorDiscreteTransition.value,
          [0, 1],
          [headerBgColorTransparentState, headerBgColorSolidState]
        )
      : scrollValues
        ? interpolateColor(
            scrollValues.contentOffsetY.value,
            [0, scrollValues.triggerOffset],
            [headerBgColorTransparentState, headerBgColorSolidState]
          )
        : headerBgColorSolidState,
    borderColor: enableDiscreteTransition
      ? interpolateColor(
          bgColorDiscreteTransition.value,
          [0, 1],
          [borderColorTransparentState, borderColorSolidState]
        )
      : scrollValues
        ? interpolateColor(
            scrollValues.contentOffsetY.value,
            [0, scrollValues.triggerOffset],
            [borderColorTransparentState, borderColorSolidState]
          )
        : "transparent"
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: enableDiscreteTransition
      ? interpolate(bgColorDiscreteTransition.value, [0, 1], [0, 1])
      : scrollValues
        ? interpolate(
            scrollValues.contentOffsetY.value,
            [0, scrollValues.triggerOffset],
            [0, 1]
          )
        : 1
  }));

  const [importantForAccessibility, setImportantForAccessibility] = useState<
    "no-hide-descendants" | "yes"
  >(
    getInitialAccessibilityImportance(
      isTitleAccessible,
      isTitleInitiallyVisible
    )
  );
  const isTitleAccessibleToScreenReader = getIsTitleAccessibleToScreenReader(
    isTitleAccessible,
    importantForAccessibility
  );

  useEffect(() => {
    setImportantForAccessibility(
      getInitialAccessibilityImportance(
        isTitleAccessible,
        isTitleInitiallyVisible
      )
    );
  }, [isTitleAccessible, isTitleInitiallyVisible]);

  // Updates accessibility state based on scroll position.
  useAnimatedReaction(
    () =>
      enableDiscreteTransition
        ? scrollOffset.value
        : scrollValues?.contentOffsetY.value,
    (currentOffset, previousOffset) => {
      if (currentOffset !== previousOffset) {
        const offsetToCompare = enableDiscreteTransition
          ? 0
          : (scrollValues?.triggerOffset ?? 0);
        // Sets accessibility to "yes" when scrolled past the threshold, else hides it from screen readers.
        const newValue =
          hasReachedTitleVisibilityThreshold(
            currentOffset ?? 0,
            offsetToCompare
          ) && isTitleAccessible
            ? "yes"
            : "no-hide-descendants";
        scheduleOnRN(setImportantForAccessibility, newValue);
      }
    },
    [scrollValues, enableDiscreteTransition, isTitleAccessible]
  );

  return (
    <Animated.View
      accessible={false}
      style={[
        {
          borderBottomWidth: IoDimensions.stroke.default,
          borderColor: borderColorTransparentState
        },
        ignoreSafeAreaMargin ? { borderColor: borderColorSolidState } : {},
        headerWrapperAnimatedStyle
      ]}
    >
      <Animated.View
        style={[animatedPaddingStyle, styles.headerInner]}
        testID={testID}
      >
        {goBack ? (
          <IconButton
            accessibilityLabel={backAccessibilityLabel}
            color={defaultIconColor}
            disablePressAnimation={disablePressAnimation}
            icon={Platform.select({
              android: "backAndroid",
              default: "backiOS"
            })}
            onPress={goBack}
            /* If we specify a variant, we probably want to
              make it persistent in both light and dark modes. */
            persistentColorMode={!!variant}
            testID={backTestID}
          />
        ) : (
          <HSpacer size={IoDimensions.size.iconButton.small} />
        )}
        <View
          accessibilityElementsHidden={!isTitleAccessibleToScreenReader}
          accessibilityLabel={title}
          accessibilityRole="header"
          accessible={isTitleAccessibleToScreenReader}
          importantForAccessibility={importantForAccessibility}
          ref={titleRef}
          style={styles.titleContainer}
        >
          <AnimatedIOText
            accessible={false}
            numberOfLines={1}
            size={IoTypography.bodySmall.size}
            style={[
              { color: titleColor, textAlign: "center" },
              titleAnimatedStyle
            ]}
            weight={"Semibold"}
          >
            {title}
          </AnimatedIOText>
        </View>
        <HStack
          allowScaleSpacing
          space={IoDimensions.gap.header.actions}
          style={{ flexShrink: 0 }}
        >
          {type === "threeActions" && (
            <IconButton
              {...thirdAction}
              color={defaultIconColor}
              disablePressAnimation={disablePressAnimation}
              persistentColorMode={!!variant}
            />
          )}
          {(type === "twoActions" || type === "threeActions") && (
            <IconButton
              {...secondAction}
              color={defaultIconColor}
              disablePressAnimation={disablePressAnimation}
              persistentColorMode={!!variant}
            />
          )}
          {type !== "base" ? (
            <IconButton
              {...firstAction}
              color={defaultIconColor}
              disablePressAnimation={disablePressAnimation}
              persistentColorMode={!!variant}
            />
          ) : (
            <HSpacer size={IoDimensions.size.iconButton.small} />
          )}
        </HStack>
      </Animated.View>
    </Animated.View>
  );
};
