import type { GlobalState } from "../../../store/reducers/types";

/** Runtime dependencies injected by the provider, keeping the machine pure */
export type FeaMachineDeps = {
  store: FeaMachineStore;
};

/**
 * Minimal store surface used by the machine to read the key and ask for the
 * unlock
 */
export type FeaMachineStore = {
  dispatch(action: unknown): unknown;
  getState(): GlobalState;
};

export type Input = {
  /** Opaque content to sign, provided by the product invoking the flow */
  body: Uint8Array;
  deps: FeaMachineDeps;
};
