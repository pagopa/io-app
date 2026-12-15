import { render, RenderOptions } from "@testing-library/react-native";
import { ReactElement, useMemo } from "react";

import { IoDsContext, useIoDsContext } from "../context/IoDsContext";

const ExperimentalEnabledContext = ({
  children
}: {
  children: ReactElement;
}) => {
  const contextValue = useIoDsContext();
  const experimentalContextValue = useMemo(
    () => ({ ...contextValue, isExperimental: true }),
    [contextValue]
  );

  return (
    <IoDsContext.Provider value={experimentalContextValue}>
      {children}
    </IoDsContext.Provider>
  );
};

export const renderWithExperimentalEnabledContextProvider = (
  ui: ReactElement,
  options?: RenderOptions
) =>
  render(
    <ExperimentalEnabledContext>{ui}</ExperimentalEnabledContext>,
    options
  );
