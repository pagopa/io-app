import { PropsWithChildren, useCallback, useMemo, useState } from "react";
import { Appearance, ColorSchemeName } from "react-native";

import { IoColors } from "../core/tokens";
import {
  IoDsContext,
  type IoThemeContextType,
  useIoDsContext
} from "./IoDsContext";

type IoThemeContextProviderProps = {
  theme?: ColorSchemeName;
};

export const IoThemeContextProvider = ({
  children,
  theme
}: PropsWithChildren<IoThemeContextProviderProps>) => {
  const parentValue = useIoDsContext();
  const [currentTheme, setCurrentTheme] = useState<
    "unspecified" | ColorSchemeName
  >(theme ?? "unspecified");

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

  return <IoDsContext.Provider value={value}>{children}</IoDsContext.Provider>;
};
