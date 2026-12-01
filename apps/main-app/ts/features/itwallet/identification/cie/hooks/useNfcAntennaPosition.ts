import {
  getNfcAntennaPosition,
  NfcAntennaPosition
} from "@io-app/expo-nfc-antenna-info";
import { useEffect, useState } from "react";
import { Platform } from "react-native";

/**
 * Returns the device NFC antenna position, falling back to `top` when it cannot
 * be determined. It is `undefined` while resolving and on iOS.
 */
export const useNfcAntennaPosition = () => {
  const [position, setPosition] = useState<NfcAntennaPosition>();

  useEffect(() => {
    if (Platform.OS !== "android") {
      return;
    }
    void getNfcAntennaPosition()
      .then(info => setPosition(info.position))
      .catch(() => setPosition("top"));
  }, []);

  return position;
};
