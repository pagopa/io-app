import { PublicKey, sign } from "@io-app/expo-crypto";
import { createActor } from "xstate";

import { identificationRequest } from "../../../identification/store/actions";
import {
  lollipopKeyTagSelector,
  lollipopPublicKeySelector
} from "../../../lollipop/store/reducers/lollipop";
import { toThumbprint } from "../../../lollipop/utils/crypto";
import { FeaFailureType } from "../failure";
import { FeaMachineStore } from "../input";
import { feaMachine } from "../machine";

jest.mock("@io-app/expo-crypto", () => ({ sign: jest.fn() }));
jest.mock("../../../lollipop/utils/crypto", () => ({
  toThumbprint: jest.fn()
}));
jest.mock("../../../lollipop/store/reducers/lollipop", () => ({
  lollipopKeyTagSelector: jest.fn(),
  lollipopPublicKeySelector: jest.fn()
}));

const publicKey: PublicKey = { kty: "EC", crv: "P-256", x: "x", y: "y" };

type UnlockOutcome = "cancel" | "success";

const unlockOutcome = jest.fn<UnlockOutcome, []>();

const createStore = (): FeaMachineStore => ({
  getState: jest.fn(),
  dispatch: jest.fn((action: ReturnType<typeof identificationRequest>) => {
    if (unlockOutcome() === "success") {
      action.payload.identificationSuccessData?.onSuccess();
    } else {
      action.payload.identificationCancelData?.onCancel?.();
    }
  }) as FeaMachineStore["dispatch"]
});

const actions = {
  closeFlow: jest.fn(),
  navigateToFailure: jest.fn(),
  navigateToSigning: jest.fn(),
  returnPackage: jest.fn()
};

const run = async (store: FeaMachineStore) => {
  const actor = createActor(feaMachine.provide({ actions }), {
    input: { body: new Uint8Array([1]), deps: { store } }
  }).start();
  await new Promise(resolve => setImmediate(resolve));
  return actor;
};

describe("feaMachine", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    unlockOutcome.mockReturnValue("success");
    (lollipopKeyTagSelector as jest.Mock).mockReturnValue("key-tag");
    (lollipopPublicKeySelector as jest.Mock).mockReturnValue(publicKey);
    (toThumbprint as jest.Mock).mockReturnValue("thumbprint");
    (sign as jest.Mock).mockResolvedValue("c2ln");
  });

  it("unlocks, signs the body and completes with the package", async () => {
    const actor = await run(createStore());
    const { value, context } = actor.getSnapshot();
    expect(value).toBe("Completed");
    expect(context.feaPackage?.body).toEqual(new Uint8Array([1]));
    expect(context.feaPackage?.headers.signature).toBeDefined();
    expect(actions.returnPackage).toHaveBeenCalledTimes(1);
    expect(actions.navigateToFailure).not.toHaveBeenCalled();
  });

  test.each([
    {
      name: "unlock cancelled",
      setup: () => {
        unlockOutcome.mockReturnValue("cancel");
        return createStore();
      },
      type: FeaFailureType.UNLOCK_CANCELLED
    },
    {
      name: "key unavailable",
      setup: () => {
        (lollipopKeyTagSelector as jest.Mock).mockReturnValue(undefined);
        return createStore();
      },
      type: FeaFailureType.KEY_UNAVAILABLE
    },
    {
      name: "signing error",
      setup: () => {
        (sign as jest.Mock).mockRejectedValue(new Error("boom"));
        return createStore();
      },
      type: FeaFailureType.SIGNING_ERROR
    }
  ])("fails on $name and succeeds on retry", async ({ setup, type }) => {
    const actor = await run(setup());
    expect(actor.getSnapshot().value).toBe("Failure");
    expect(actor.getSnapshot().context.failure?.type).toBe(type);
    expect(actions.navigateToFailure).toHaveBeenCalledTimes(1);

    (lollipopKeyTagSelector as jest.Mock).mockReturnValue("key-tag");
    (sign as jest.Mock).mockResolvedValue("c2ln");
    unlockOutcome.mockReturnValue("success");
    actor.send({ type: "retry" });
    await new Promise(resolve => setImmediate(resolve));
    expect(actions.navigateToSigning).toHaveBeenCalledTimes(1);
    expect(actor.getSnapshot().value).toBe("Completed");
    expect(actor.getSnapshot().context.failure).toBeUndefined();
  });

  it("closes the flow without returning a package when the user closes after a failure", async () => {
    unlockOutcome.mockReturnValue("cancel");
    const actor = await run(createStore());

    actor.send({ type: "close" });

    expect(actor.getSnapshot().value).toBe("Closed");
    expect(actions.closeFlow).toHaveBeenCalledTimes(1);
    expect(actions.returnPackage).not.toHaveBeenCalled();
  });
});
