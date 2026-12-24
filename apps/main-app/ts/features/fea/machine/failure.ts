export enum FeaFailureType {
  KEY_UNAVAILABLE = "KEY_UNAVAILABLE",
  SIGNING_ERROR = "SIGNING_ERROR",
  UNLOCK_CANCELLED = "UNLOCK_CANCELLED"
}

export type FeaFailure = {
  reason?: unknown;
  type: FeaFailureType;
};
