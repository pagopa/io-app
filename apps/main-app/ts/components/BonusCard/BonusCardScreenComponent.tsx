import {
  HeaderActionProps,
  IoTokenColor,
  useIOThemeContext
} from "@io-app/design-system";
import { ReactNode } from "react";
import { ColorSchemeName } from "react-native";
import Animated, { useAnimatedRef } from "react-native-reanimated";

import { useDetectSmallScreen } from "../../hooks/useDetectSmallScreen";
import { useHeaderSecondLevel } from "../../hooks/useHeaderSecondLevel";
import { useIOSelector } from "../../store/hooks";
import { isScreenReaderEnabledSelector } from "../../store/reducers/preferences";
import { IoScrollView, IoScrollViewActions } from "../ui/IoScrollView";
import { BonusCard } from "./BonusCard";
import { bonusCardColors } from "./colors";

export type BonusCardColorSchemeValues = {
  background: string;
  // Skeleton or other visual elements
  foreground: string;
  text: IoTokenColor;
};

export type BonusScreenComponentProps = BaseProps &
  Exclude<BonusCard, "cardSpecificColors">;

type BaseProps = {
  actions?: IoScrollViewActions;
  cardColors?: CardThemeColors;
  children?: ReactNode;
  headerAction?: HeaderActionProps;
  title?: string;
};

type CardThemeColors = Record<
  NonNullable<Exclude<ColorSchemeName, "unspecified">>,
  BonusCardColorSchemeValues
>;

export const defaultBonusCardColors: CardThemeColors = {
  light: bonusCardColors("light"),
  dark: bonusCardColors("dark")
};

const BonusCardScreenComponent = ({
  title,
  headerAction,
  actions,
  children,
  cardColors,
  ...cardProps
}: BonusScreenComponentProps) => {
  const animatedScrollViewRef = useAnimatedRef<Animated.ScrollView>();
  const { isDeviceScreenSmall } = useDetectSmallScreen();
  const screenReaderEnabled = useIOSelector(isScreenReaderEnabledSelector);
  const { themeType } = useIOThemeContext();

  const isDark = themeType === "dark";
  const cardThemeColorPalette = cardColors ?? defaultBonusCardColors;
  const cardColorSchemeValues = isDark
    ? cardThemeColorPalette.dark
    : cardThemeColorPalette.light;

  useHeaderSecondLevel({
    title: title || "",
    transparent: !screenReaderEnabled,
    supportRequest: true,
    backgroundColor: cardColorSchemeValues.background,
    secondAction: headerAction,
    enableDiscreteTransition: true,
    animatedRef: animatedScrollViewRef,
    ignoreAccessibilityCheck: true
  });

  return (
    <IoScrollView
      actions={actions}
      animatedRef={animatedScrollViewRef}
      includeContentMargins={false}
    >
      <BonusCard
        cardColorSchemeValues={cardColorSchemeValues}
        hideLogo={isDeviceScreenSmall}
        {...cardProps}
      />
      {children}
    </IoScrollView>
  );
};

export { BonusCardScreenComponent };
