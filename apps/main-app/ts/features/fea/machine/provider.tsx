import { createActorContext } from "@xstate/react";
import { PropsWithChildren, useMemo } from "react";

import type { FeaFlowInput } from "../navigation/params";

import { useIONavigation } from "../../../navigation/params/AppParamsList";
import { useIOStore } from "../../../store/hooks";
import { createActionsImplementation } from "./actions";
import { feaMachine } from "./machine";

export const FeaMachineContext = createActorContext(feaMachine);

type Props = PropsWithChildren<{ mainParams: FeaFlowInput }>;

export const FeaMachineProvider = ({ mainParams, children }: Props) => {
  const store = useIOStore();
  const navigation = useIONavigation();

  const machine = useMemo(
    () =>
      feaMachine.provide({
        actions: createActionsImplementation(navigation, mainParams)
      }),
    [navigation, mainParams]
  );

  return (
    <FeaMachineContext.Provider
      logic={machine}
      options={{ input: { body: mainParams.body, deps: { store } } }}
    >
      {children}
    </FeaMachineContext.Provider>
  );
};
