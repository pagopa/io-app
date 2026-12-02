import { setup } from "xstate";

export type CieSearchHint = "lost" | "reposition" | "wait";

/**
 * How long each search phase lasts before moving to the next one: 5 s to the
 * wait hint, 8 s more to the reposition hint, 17 s more to the timeout (30 s
 * total).
 */
export const SEARCH_PHASE_DURATION_MS = {
  initial: 5000,
  wait: 8000,
  reposition: 17000
} as const;

/**
 * How long to wait for the card to be detected again after the reading was
 * interrupted
 */
export const RESUME_TIMEOUT_MS = 10000;

export type CardDetectionEvent =
  | { type: "resume" }
  | { type: "start" }
  | { type: "stop" };

export const cardDetectionMachine = setup({
  types: {
    events: {} as CardDetectionEvent
  },
  actions: {
    onHint: (_, _params: { hint: CieSearchHint }) => undefined,
    onTimeout: () => undefined
  }
}).createMachine({
  id: "cieCardDetection",
  initial: "Idle",
  on: {
    start: { target: ".Searching", reenter: true },
    resume: { target: ".Resuming", reenter: true },
    stop: ".Idle"
  },
  states: {
    Idle: {},
    Searching: {
      initial: "Initial",
      states: {
        Initial: {
          after: { [SEARCH_PHASE_DURATION_MS.initial]: "Wait" }
        },
        Wait: {
          entry: { type: "onHint", params: { hint: "wait" } },
          after: { [SEARCH_PHASE_DURATION_MS.wait]: "Reposition" }
        },
        Reposition: {
          entry: { type: "onHint", params: { hint: "reposition" } },
          after: {
            [SEARCH_PHASE_DURATION_MS.reposition]: "#cieCardDetection.TimedOut"
          }
        }
      }
    },
    Resuming: {
      entry: { type: "onHint", params: { hint: "lost" } },
      after: { [RESUME_TIMEOUT_MS]: "TimedOut" }
    },
    TimedOut: {
      entry: "onTimeout"
    }
  }
});
