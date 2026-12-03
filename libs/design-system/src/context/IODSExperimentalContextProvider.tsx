import {
  createContext,
  PropsWithChildren,
  useContext,
  useMemo,
  useState
} from "react";

type IOExperimentalContextType = {
  isExperimental: boolean;
  setExperimental: (isExperimental: boolean) => void;
};
/** Experimental Context for new UI Representations */
export const IOExperimentalDesignContext =
  createContext<IOExperimentalContextType>({
    isExperimental: false,
    setExperimental: () => void 0
  });

export const useIOExperimentalDesign = () =>
  useContext(IOExperimentalDesignContext);

type IOExperimentalContextProviderProps = {
  isExperimentalEnabled?: boolean;
};

export const IODSExperimentalContextProvider = ({
  children,
  isExperimentalEnabled
}: PropsWithChildren<IOExperimentalContextProviderProps>) => {
  const [isExperimental, setExperimental] = useState(
    isExperimentalEnabled ?? false
  );

  const value = useMemo(
    () => ({ isExperimental, setExperimental }),
    [isExperimental]
  );

  return (
    <IOExperimentalDesignContext.Provider value={value}>
      {children}
    </IOExperimentalDesignContext.Provider>
  );
};
