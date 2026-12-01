import { getNfcAntennaPosition } from "@io-app/expo-nfc-antenna-info";
import { renderHook, waitFor } from "@testing-library/react-native";
import { Platform } from "react-native";

import * as analytics from "../../../../../../utils/analytics";
import { useNfcAntennaPosition } from "../useNfcAntennaPosition";

describe("useNfcAntennaPosition", () => {
  beforeEach(() => jest.mocked(getNfcAntennaPosition).mockClear());
  afterEach(jest.restoreAllMocks);

  it("falls back to top when the antenna position is unknown", async () => {
    jest.replaceProperty(Platform, "OS", "android");
    jest
      .mocked(getNfcAntennaPosition)
      .mockResolvedValueOnce({ position: "unknown" });

    const { result } = renderHook(useNfcAntennaPosition);

    await waitFor(() => expect(result.current).toBe("top"));
  });

  it("reports unexpected native errors and keeps top-position guidance available", async () => {
    jest.replaceProperty(Platform, "OS", "android");
    const error = new Error("Native antenna lookup failed");
    jest.mocked(getNfcAntennaPosition).mockRejectedValueOnce(error);
    const trackError = jest
      .spyOn(analytics, "trackAppCaughtError")
      .mockImplementation(() => undefined);

    const { result } = renderHook(useNfcAntennaPosition);

    await waitFor(() => expect(result.current).toBe("top"));
    expect(trackError).toHaveBeenCalledWith(
      "useNfcAntennaPosition",
      "Could not resolve the NFC antenna position",
      expect.stringContaining(error.message)
    );
    expect(getNfcAntennaPosition).toHaveBeenCalledTimes(1);
  });
});
