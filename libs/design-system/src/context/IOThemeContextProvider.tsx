import { PropsWithChildren, useCallback, useMemo, useState } from "react";
import { Appearance, ColorSchemeName } from "react-native";

import { IOColors } from "../core/tokens";
import {
  IODSContext,
  type IOThemeContextType,
  useIODSContext
} from "./IODSContext";

type IOThemeContextProviderProps = {
  theme?: ColorSchemeName;
};

export const IOThemeContextProvider = ({
  children,
  theme
}: PropsWithChildren<IOThemeContextProviderProps>) => {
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

  const themeValue = useMemo<IOThemeContextType>(
    () => ({
      themeType: resolvedTheme === "dark" ? "dark" : "light",
      colors: resolvedTheme === "dark" ? IOColors.dark : IOColors.light,
      setTheme: handleThemeChange
    }),
    [resolvedTheme, handleThemeChange]
  );

  const value = useMemo(
    () => ({ ...parentValue, ...themeValue }),
    [parentValue, themeValue]
  );

  return <IODSContext.Provider value={value}>{children}</IODSContext.Provider>;
};
