import type { NavigatorScreenParams } from "@react-navigation/native";

import { FEA_ROUTES } from "./routes";

/** What the caller provides to start the FEA flow */
export type FeaFlowInput = {
  /** Opaque content to sign */
  body: Uint8Array;
  /** Route that receives the {@link FeaResultParams} once the flow is done */
  returnTo: FeaReturnTarget;
};

export type FeaMainParams = FeaFlowInput &
  Partial<NavigatorScreenParams<FeaParamsList>>;

export type FeaParamsList = {
  [FEA_ROUTES.FAILURE]: undefined;
  [FEA_ROUTES.SIGNING]: undefined;
};

/** Params set on the caller route once the body has been signed */
export type FeaResultParams = {
  feaHeaders?: Record<string, string>;
};

/**
 * Actions bubble up but never down to sibling navigators, so the caller is
 * addressed through its top-level route and, if nested, the screen inside it.
 */
export type FeaReturnTarget = {
  name: string;
  screen?: string;
};
