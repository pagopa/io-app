import { sign } from "@io-app/expo-crypto";
import { v4 as uuid } from "uuid";
import { fromPromise } from "xstate";

import type { FeaMachineDeps, FeaMachineStore } from "./input";

import { identificationRequest } from "../../identification/store/actions";
import {
  lollipopKeyTagSelector,
  lollipopPublicKeySelector
} from "../../lollipop/store/reducers/lollipop";
import { toThumbprint } from "../../lollipop/utils/crypto";
import { buildFeaPackage, FeaPackage } from "../feaPackage";

export type FeaSigningOutcome =
  | { kind: "cancelled" }
  | { kind: "key-unavailable" }
  | { kind: "signed"; package: FeaPackage };

const requestUnlock = (store: FeaMachineStore) =>
  new Promise<boolean>(resolve =>
    store.dispatch(
      identificationRequest(
        false,
        true,
        undefined,
        { label: "Cancel", onCancel: () => resolve(false) },
        { onSuccess: () => resolve(true) }
      )
    )
  );

/** Unlocks the user and signs the body with the LolliPoP key */
export const signBodyActor = fromPromise<
  FeaSigningOutcome,
  { body: Uint8Array; deps: FeaMachineDeps }
>(async ({ input: { body, deps } }) => {
  const state = deps.store.getState();
  const keyTag = lollipopKeyTagSelector(state);
  const publicKey = lollipopPublicKeySelector(state);
  if (!keyTag || !publicKey) {
    return { kind: "key-unavailable" };
  }

  if (!(await requestUnlock(deps.store))) {
    return { kind: "cancelled" };
  }

  const publicKeyThumbprint = toThumbprint(publicKey);
  if (!publicKeyThumbprint) {
    return { kind: "key-unavailable" };
  }

  // No try/catch on purpose: if buildFeaPackage or sign throws, this promise
  // is rejected and the machine handles it in the Signing state's onError.
  // Possible errors:
  // - sign: native CryptoError (private key missing or invalidated, key store
  //   or biometric failure)
  // - signature base generation: Error if a signature component or header is
  //   missing or unknown (e.g. malformed public key or URL)
  const feaPackage = await buildFeaPackage({
    body,
    keyTag,
    nonce: uuid(),
    publicKey,
    publicKeyThumbprint,
    signer: { sign }
  });

  return { kind: "signed", package: feaPackage };
});
