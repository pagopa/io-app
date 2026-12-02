import { setup } from "xstate";

export type CieSearchHint = "notDetected" | "reposition" | "wait";

/** Deadlines are measured from the start of each search attempt. */
export const SEARCH_HINT_DELAY_MS: Record<"reposition" | "wait", number> = {
  wait: 5000,
  reposition: 8000
};
export const CARD_DETECTION_TIMEOUT_MS = 17000;

export type CardDetectionEvent = { type: "start" } | { type: "stop" };

export const cardDetectionMachine = setup({
  types: {
    events: {} as CardDetectionEvent
  },
  actions: {
    onHint: (_, _params: { hint: "reposition" | "wait" }) => undefined,
    onTimeout: () => undefined
  }
}).createMachine({
  id: "cieCardDetection",
  initial: "Idle",
  on: {
    start: { target: ".Searching", reenter: true },
    stop: ".Idle"
  },
  states: {
    Idle: {},
    Searching: {
      initial: "Initial",
      after: {
        [CARD_DETECTION_TIMEOUT_MS]: "#cieCardDetection.TimedOut"
      },
      states: {
        Initial: {
          after: { [SEARCH_HINT_DELAY_MS.wait]: "Wait" }
        },
        Wait: {
          entry: { type: "onHint", params: { hint: "wait" } },
          after: {
            [SEARCH_HINT_DELAY_MS.reposition - SEARCH_HINT_DELAY_MS.wait]:
              "Reposition"
          }
        },
        Reposition: {
          entry: { type: "onHint", params: { hint: "reposition" } }
        }
      }
    },
    TimedOut: {
      entry: "onTimeout"
    }
  }
});
