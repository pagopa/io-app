import {
  getNfcAntennaPosition,
  NfcAntennaPosition
} from "@io-app/expo-nfc-antenna-info";
import { useEffect, useState } from "react";
import { Platform } from "react-native";

import { trackAppCaughtError } from "../../../../../utils/analytics";
import { unknownToString } from "../../../../../utils/errors";

export type KnownNfcAntennaPosition = Exclude<NfcAntennaPosition, "unknown">;

/**
 * Returns the device NFC antenna position, `unknown` when it cannot be
 * determined. It is `undefined` while resolving and on iOS.
 */
export const useNfcAntennaPosition = () => {
  const [position, setPosition] = useState<NfcAntennaPosition>();

  useEffect(() => {
    if (Platform.OS !== "android") {
      return;
    }
    void getNfcAntennaPosition()
      .then(info => setPosition(info.position))
      .catch((error: unknown) => {
        trackAppCaughtError(
          "useNfcAntennaPosition",
          "Could not resolve the NFC antenna position",
          unknownToString(error)
        );
        setPosition("unknown");
      });
  }, []);

  return position;
};
