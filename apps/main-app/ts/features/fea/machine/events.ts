import type { DoneActorEvent, ErrorActorEvent } from "xstate";

import type { FeaSigningOutcome } from "./actors";

export type FeaEvents =
  | DoneActorEvent<FeaSigningOutcome, "signBody">
  | ErrorActorEvent
  | { type: "close" }
  | { type: "retry" };
