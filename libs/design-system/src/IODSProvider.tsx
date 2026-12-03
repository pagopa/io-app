import { PropsWithChildren } from "react";
import { ColorSchemeName } from "react-native";

import { ToastProvider } from "./components/toast/ToastProvider";
import { IODSExperimentalContextProvider } from "./context/IODSExperimentalContextProvider";
import { IONewTypefaceContextProvider } from "./context/IONewTypefaceContextProvider";
import { IOSwitchAccessContextProvider } from "./context/IOSwitchAccessContextProvider";
import { IOThemeContextProvider } from "./context/IOThemeContextProvider";

type Props = {
  isExperimentalEnabled?: boolean;
  isNewTypefaceEnabled?: boolean;
  theme?: ColorSchemeName;
};

export const IODSProvider = ({
  children,
  isExperimentalEnabled,
  isNewTypefaceEnabled,
  theme
}: PropsWithChildren<Props>) => (
  <IODSExperimentalContextProvider
    isExperimentalEnabled={isExperimentalEnabled}
  >
    <IOSwitchAccessContextProvider>
      <IONewTypefaceContextProvider isNewTypefaceEnabled={isNewTypefaceEnabled}>
        <IOThemeContextProvider theme={theme}>
          <ToastProvider>{children}</ToastProvider>
        </IOThemeContextProvider>
      </IONewTypefaceContextProvider>
    </IOSwitchAccessContextProvider>
  </IODSExperimentalContextProvider>
);
