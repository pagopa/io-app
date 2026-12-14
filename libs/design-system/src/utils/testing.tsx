import { render, RenderOptions } from "@testing-library/react-native";
import { ReactElement, useMemo } from "react";

import { IoDSContext, useIODSContext } from "../context/IoDSContext";

const ExperimentalEnabledContext = ({
  children
}: {
  children: ReactElement;
}) => {
  const contextValue = useIODSContext();
  const experimentalContextValue = useMemo(
    () => ({ ...contextValue, isExperimental: true }),
    [contextValue]
  );

  return (
    <IoDSContext.Provider value={experimentalContextValue}>
      {children}
    </IoDSContext.Provider>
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
