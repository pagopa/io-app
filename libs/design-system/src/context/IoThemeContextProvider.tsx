import { PropsWithChildren, useCallback, useMemo, useState } from "react";
import { Appearance, ColorSchemeName } from "react-native";

import { IoColors } from "../core/tokens";
import {
  IoDSContext,
  type IoThemeContextType,
  useIODSContext
} from "./IoDSContext";

type IoThemeContextProviderProps = {
  theme?: ColorSchemeName;
};

export const IoThemeContextProvider = ({
  children,
  theme
}: PropsWithChildren<IoThemeContextProviderProps>) => {
  const parentValue = useIODSContext();
  const [currentTheme, setCurrentTheme] = useState<ColorSchemeName>(
    theme ?? "unspecified"
  );

  const resolvedTheme =
    currentTheme === "unspecified"
      ? (Appearance.getColorScheme() ?? "light")
      : currentTheme;

  const handleThemeChange = useCallback((newTheme: ColorSchemeName) => {
    setCurrentTheme(newTheme);
  }, []);

  const themeValue = useMemo<IoThemeContextType>(
    () => ({
      themeType: resolvedTheme === "dark" ? "dark" : "light",
      colors: resolvedTheme === "dark" ? IoColors.dark : IoColors.light,
      setTheme: handleThemeChange
    }),
    [resolvedTheme, handleThemeChange]
  );

  const value = useMemo(
    () => ({ ...parentValue, ...themeValue }),
    [parentValue, themeValue]
  );

  return <IoDSContext.Provider value={value}>{children}</IoDSContext.Provider>;
};
