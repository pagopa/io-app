import React, { PropsWithChildren, useMemo, useState } from "react";

type IoAlertVisibleContext = {
  isAlertVisible: boolean;
  setAlertVisible: (isAlertVisible: boolean) => void;
};

/** Experimental Context for new UI Representations */
export const IoAlertVisibleContext = React.createContext<IoAlertVisibleContext>(
  {
    isAlertVisible: false,
    setAlertVisible: () => void 0
  }
);

export const useIOAlertVisible = () => React.useContext(IoAlertVisibleContext);

export const IoAlertVisibleContextProvider = ({
  children
}: PropsWithChildren) => {
  const [isAlertVisible, setAlertVisible] = useState(false);
  const contextValue = useMemo(
    () => ({ isAlertVisible, setAlertVisible }),
    [isAlertVisible, setAlertVisible]
  );
  return (
    <IoAlertVisibleContext.Provider value={contextValue}>
      {children}
    </IoAlertVisibleContext.Provider>
  );
};
