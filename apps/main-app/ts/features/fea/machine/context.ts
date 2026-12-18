import type { FeaPackage } from "../feaPackage";
import type { FeaFailure } from "./failure";
import type { FeaMachineDeps, Input } from "./input";

export type Context = {
  /** Opaque content to sign */
  body: Uint8Array;
  /** Runtime dependencies injected via machine input */
  deps: FeaMachineDeps;
  /** Last failure, set when the flow ends in the Failure state */
  failure: FeaFailure | undefined;
  /** Signed package, set once the signature step succeeds */
  feaPackage: FeaPackage | undefined;
};

export const getInitialContext = ({ body, deps }: Input): Context => ({
  body,
  deps,
  failure: undefined,
  feaPackage: undefined
});
