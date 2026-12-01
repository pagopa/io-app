export type AvailableNfcAntenna = {
  locationX: number;
  locationY: number;
};

export type KnownNfcAntennaPosition = Exclude<NfcAntennaPosition, "unknown">;

export type NfcAntennaConfidence = "high" | "low" | "medium";

export type NfcAntennaInfoResult = {
  availableNfcAntennas: ReadonlyArray<AvailableNfcAntenna>;
  deviceHeight: number;
  deviceWidth: number;
  isDeviceFoldable: boolean;
};

export type NfcAntennaPosition = "bottom" | "center" | "top" | "unknown";

export type NfcAntennaPositionInfo =
  | {
      confidence: NfcAntennaConfidence;
      position: KnownNfcAntennaPosition;
      source: "api" | "mapping";
    }
  | { position: "unknown" };
