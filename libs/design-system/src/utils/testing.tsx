import { render, RenderOptions } from "@testing-library/react-native";
import { ReactElement, useMemo } from "react";

import { IODSContext, useIODSContext } from "../context/IODSContext";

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
    <IODSContext.Provider value={experimentalContextValue}>
      {children}
    </IODSContext.Provider>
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
