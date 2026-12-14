import { createContext, useContext, useMemo } from "react";
import { Appearance, type ColorSchemeName } from "react-native";

import type { ToastContext } from "../components/toast/context";

import { type IoColorMode, IoColors, type IoColorTheme } from "../core/tokens";

export type IoDSContextType = IoExperimentalContextType &
  IoNewTypefaceContextType &
  IoThemeContextType & {
    switchAccessEnabled: boolean;
    toast: ToastContext;
  };

export type IoExperimentalContextType = {
  isExperimental: boolean;
  setExperimental: (isExperimental: boolean) => void;
};

export type IoNewTypefaceContextType = {
  newTypefaceEnabled: boolean;
  setNewTypefaceEnabled: (newTypefaceEnabled: boolean) => void;
};

export type IoThemeContextType = {
  colors: IoColorTheme;
  setTheme: (theme: ColorSchemeName) => void;
  themeType: IoColorMode;
};

const systemColorScheme = Appearance.getColorScheme();
const defaultThemeType = systemColorScheme === "dark" ? "dark" : "light";

export const IoDSContext = createContext<IoDSContextType>({
  themeType: defaultThemeType,
  colors: defaultThemeType === "dark" ? IoColors.dark : IoColors.light,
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

export const useIODSContext = () => useContext(IoDSContext);

export const useIOThemeContext = (): IoThemeContextType => {
  const { colors, setTheme, themeType } = useIODSContext();

  return useMemo(
    () => ({ colors, setTheme, themeType }),
    [colors, setTheme, themeType]
  );
};

export const useIOColors = () => useIODSContext().colors;

export const useIOExperimentalDesign = (): IoExperimentalContextType => {
  const { isExperimental, setExperimental } = useIODSContext();

  return useMemo(
    () => ({ isExperimental, setExperimental }),
    [isExperimental, setExperimental]
  );
};

export const useIONewTypeface = (): IoNewTypefaceContextType => {
  const { newTypefaceEnabled, setNewTypefaceEnabled } = useIODSContext();

  return useMemo(
    () => ({ newTypefaceEnabled, setNewTypefaceEnabled }),
    [newTypefaceEnabled, setNewTypefaceEnabled]
  );
};

export const useSwitchAccessEnabled = () =>
  useIODSContext().switchAccessEnabled;
