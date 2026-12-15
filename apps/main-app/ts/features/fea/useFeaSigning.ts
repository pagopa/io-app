import { sign } from "@io-app/expo-crypto";
import { useCallback } from "react";
import { v4 as uuid } from "uuid";

import { useIODispatch, useIOSelector } from "../../store/hooks";
import { identificationRequest } from "../identification/store/actions";
import {
  lollipopKeyTagSelector,
  lollipopPublicKeySelector
} from "../lollipop/store/reducers/lollipop";
import { toThumbprint } from "../lollipop/utils/crypto";
import { buildFeaPackage, FeaPackage } from "./feaPackage";

export type FeaSigningOutcome =
  | { kind: "cancelled" }
  | { kind: "key-unavailable" }
  | { kind: "signed"; package: FeaPackage };

export const useFeaSigning = () => {
  const dispatch = useIODispatch();
  const keyTag = useIOSelector(lollipopKeyTagSelector);
  const publicKey = useIOSelector(lollipopPublicKeySelector);

  const requestUnlock = useCallback(
    () =>
      new Promise<boolean>(resolve =>
        dispatch(
          identificationRequest(
            false,
            true,
            undefined,
            { label: "Cancel", onCancel: () => resolve(false) },
            { onSuccess: () => resolve(true) }
          )
        )
      ),
    [dispatch]
  );

  const signBody = useCallback(
    async (body: Uint8Array): Promise<FeaSigningOutcome> => {
      if (keyTag == null || publicKey == null) {
        return { kind: "key-unavailable" };
      }

      const isUnlocked = await requestUnlock();
      if (!isUnlocked) {
        return { kind: "cancelled" };
      }

      const publicKeyThumbprint = toThumbprint(publicKey);
      if (publicKeyThumbprint == null) {
        return { kind: "key-unavailable" };
      }

      const feaPackage = await buildFeaPackage({
        body,
        keyTag,
        nonce: uuid(),
        publicKey,
        publicKeyThumbprint,
        signer: { sign }
      });

      return { kind: "signed", package: feaPackage };
    },
    [keyTag, publicKey, requestUnlock]
  );

  return { signBody };
};
