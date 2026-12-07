import { createContext, useContext, useMemo } from "react";
import { Appearance, type ColorSchemeName } from "react-native";

import type { ToastContext } from "../components/toast/context";

import { type IOColorMode, IOColors, type IOColorTheme } from "../core/tokens";

export type IODSContextType = IOExperimentalContextType &
  IONewTypefaceContextType &
  IOThemeContextType & {
    switchAccessEnabled: boolean;
    toast: ToastContext;
  };

export type IOExperimentalContextType = {
  isExperimental: boolean;
  setExperimental: (isExperimental: boolean) => void;
};

export type IONewTypefaceContextType = {
  newTypefaceEnabled: boolean;
  setNewTypefaceEnabled: (newTypefaceEnabled: boolean) => void;
};

export type IOThemeContextType = {
  colors: IOColorTheme;
  setTheme: (theme: ColorSchemeName) => void;
  themeType: IOColorMode;
};

const systemColorScheme = Appearance.getColorScheme();
const defaultThemeType = systemColorScheme === "dark" ? "dark" : "light";

export const IODSContext = createContext<IODSContextType>({
  themeType: defaultThemeType,
  colors: defaultThemeType === "dark" ? IOColors.dark : IOColors.light,
  setTheme: () => void 0,
  isExperimental: false,
  setExperimental: () => void 0,
  newTypefaceEnabled: true,
  setNewTypefaceEnabled: () => void 0,
  switchAccessEnabled: false,
  toast: {
    addToast: () => 0,
    removeToast: () => void 0,
    removeAllToasts: () => void 0
  }
});

export const useIODSContext = () => useContext(IODSContext);

export const useIOThemeContext = (): IOThemeContextType => {
  const { colors, setTheme, themeType } = useIODSContext();

  return useMemo(
    () => ({ colors, setTheme, themeType }),
    [colors, setTheme, themeType]
  );
};

export const useIOColors = () => useIODSContext().colors;

export const useIOExperimentalDesign = (): IOExperimentalContextType => {
  const { isExperimental, setExperimental } = useIODSContext();

  return useMemo(
    () => ({ isExperimental, setExperimental }),
    [isExperimental, setExperimental]
  );
};

export const useIONewTypeface = (): IONewTypefaceContextType => {
  const { newTypefaceEnabled, setNewTypefaceEnabled } = useIODSContext();

  return useMemo(
    () => ({ newTypefaceEnabled, setNewTypefaceEnabled }),
    [newTypefaceEnabled, setNewTypefaceEnabled]
  );
};

export const useSwitchAccessEnabled = () =>
  useIODSContext().switchAccessEnabled;
