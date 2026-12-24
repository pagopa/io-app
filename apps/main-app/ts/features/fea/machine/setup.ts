import { assign, setup } from "xstate";

import { signBodyActor } from "./actors";
import { Context } from "./context";
import { FeaEvents } from "./events";
import { FeaFailureType } from "./failure";
import { Input } from "./input";

const notImplementedStub = () => {
  throw new Error("Not implemented");
};

export const feaSetup = setup({
  types: {
    events: {} as FeaEvents,
    context: {} as Context,
    input: {} as Input
  },
  actions: {
    closeFlow: notImplementedStub,
    navigateToFailure: notImplementedStub,
    navigateToSigning: notImplementedStub,
    returnPackage: notImplementedStub,
    setFeaPackage: assign(({ event }) =>
      "output" in event && event.output.kind === "signed"
        ? { feaPackage: event.output.package }
        : {}
    ),
    setKeyUnavailableFailure: assign({
      failure: () => ({ type: FeaFailureType.KEY_UNAVAILABLE })
    }),
    setUnlockCancelledFailure: assign({
      failure: () => ({ type: FeaFailureType.UNLOCK_CANCELLED })
    }),
    // Used by onError: the actor promise was rejected (sign or package build
    // threw), so the event is an error event carrying the original error
    setSigningFailure: assign({
      failure: ({ event }) => ({
        type: FeaFailureType.SIGNING_ERROR,
        reason: "error" in event ? event.error : event
      })
    }),
    clearFailure: assign({ failure: undefined })
  },
  actors: {
    signBody: signBodyActor
  },
  guards: {
    isSigned: ({ event }) =>
      "output" in event && event.output.kind === "signed",
    isCancelled: ({ event }) =>
      "output" in event && event.output.kind === "cancelled"
  }
});
