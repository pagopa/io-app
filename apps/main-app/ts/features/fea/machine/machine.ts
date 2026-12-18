import { getInitialContext } from "./context";
import { feaSetup } from "./setup";

/**
 * FEA flow, starting as soon as the machine is created. To add a step, add a
 * state before or after Signing and target it from the neighbours: Failure is
 * shared via its absolute ID.
 */
export const feaMachine = feaSetup.createMachine({
  /** @xstate-layout N4IgpgJg5mDOIC5QDMwEMCyaDGALAlgHZgB0AkhADZgDEsALmgE70DaADALqKgAOA9rHz18-QjxAAPRAEYATAFYSANgAsCgBwBmAJxbtAdgXsdMgDQgAnrNXsSqg+3YGDWuTJ1PVGgL4+LqJg4BMQkAMr4UIREUDQQYqREAG78ANakgVh4RKQRUTEIyfzYaCJiHJwVEgJCZeJIUojqSuwaCjpyRhpyrXI6FtYIGjIkbn1yqloKClqqyspafgHoWSG5kdGEsfGhRekkmcE54RsFRSV1Fawy3A01wqL1oNIIzSSt7Z2aPd39VohyORaUbdbSaOY6FzsZRLECHbKhPKbbYJEh7DIrI6I05bQqEFIXR5XOS3PiCB5iCQvN4fDpdH59AaILQyJQLdiAgxzBQGHTTWHwtYnfJbGhgJhMfhMEi8SilZBSgC2B0xCPWIqgeIJpSJXCqd3JdSpTWm7zadO+vT+g1sBhIGhcyg8rTmMl0AtVQoAYmh8JQAK5MWhB+hMSz6sm1R7GhDKFwkUwyVR9HTeTryJkIGSuEg89gs9pcmTKYww-xwz3HH1+wO0bCUQRgCMge5GhovPlKGTyDnKOQlwEaTOKEapunsbvF7MyPzlwj8CBwCSCnLVQ3R9uIAC0ykzO49QTV5CoYDXUcpm9eckzSbsC1Z0IUcl+0MW5ZX2I1Z4pT0aCEBcgqN2kKeM6GjqNe-xZuwqgkEC2YuFyziQvoB6rMcADC-CKrKYD0JA35ts8iAGG0cHKN0JieDonhaLuUEyBO9iaFoszGG4yYzu+lahNWAZBoRG7EQgvJ2hRXIaJCfYcvmw5PiQ3bQnGzhAq4fZoVipAYQ2sAEQa56-i8jEKMocEsgYMgaBoHztKocl2BocbuO4tgOjycizj4QA */
  id: "feaMachine",
  context: ({ input }) => getInitialContext(input),
  initial: "Signing",
  states: {
    Signing: {
      entry: "clearFailure",
      invoke: {
        src: "signBody",
        input: ({ context }) => ({ body: context.body, deps: context.deps }),
        onDone: [
          { guard: "isSigned", actions: "setFeaPackage", target: "Completed" },
          {
            guard: "isCancelled",
            actions: "setUnlockCancelledFailure",
            target: "#feaMachine.Failure"
          },
          {
            actions: "setKeyUnavailableFailure",
            target: "#feaMachine.Failure"
          }
        ],
        // Reached when the actor throws (unexpected errors), unlike onDone
        // which handles the outcomes it returns (signed, cancelled, no key)
        onError: {
          actions: "setSigningFailure",
          target: "#feaMachine.Failure"
        }
      }
    },
    Completed: {
      entry: "returnPackage",
      type: "final"
    },
    Failure: {
      entry: "navigateToFailure",
      on: {
        retry: { actions: "navigateToSigning", target: "Signing" },
        close: { target: "Closed" }
      }
    },
    Closed: {
      entry: "closeFlow",
      type: "final"
    }
  }
});
