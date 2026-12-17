import { IoColors } from "@io-app/design-system";
import { DarkTheme, DefaultTheme } from "@react-navigation/native";

// React Navigation Themes
// Dark & Light mode
export const IONavigationDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: IoColors.dark.background.default,
    card: IoColors.dark.background.default
  }
};

export const IONavigationLightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: IoColors.light.background.default,
    card: IoColors.light.background.default
  }
};
