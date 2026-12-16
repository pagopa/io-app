import { CieManager } from "@io-app/expo-cie";
import { getNfcAntennaPosition } from "@io-app/expo-nfc-antenna-info";
import { act, cleanup, fireEvent } from "@testing-library/react-native";
import { DeviceEventEmitter, Platform } from "react-native";
import configureMockStore from "redux-mock-store";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import { ITW_ROUTES } from "../../../../navigation/routes";
import { ItwCieAuthenticationScreen } from "../ItwCieAuthenticationScreen";
import { ItwCieInternalAuthAndMrtdScreen } from "../ItwCieInternalAuthAndMrtdScreen";

jest.mock("react-native-webview", () => {
  const { View } = jest.requireActual("react-native");
  return (props: object) => <View {...props} testID="idp-webview" />;
});

jest.mock("@io-app/expo-cie", () => ({
  CieManager: {
    addListener: jest.fn(() => jest.fn()),
    setAlertMessage: jest.fn(),
    setCurrentAlertMessage: jest.fn(),
    setCustomIdpUrl: jest.fn(),
    startReading: jest.fn().mockResolvedValue(undefined),
    startInternalAuthAndMRTDReading: jest.fn().mockResolvedValue(undefined),
    stopReading: jest.fn().mockResolvedValue(undefined)
  },
  CieUtils: {
    isNfcEnabled: jest.fn(() => Promise.resolve(true)),
    openNfcSettings: jest.fn(() => Promise.resolve(true))
  }
}));

jest.mock("../../../../machine/eid/provider", () => ({
  ItwEidIssuanceMachineContext: {
    useActorRef: () => mockActor,
    useSelector: (select: (snapshot: typeof mockSnapshot) => unknown) =>
      select(mockSnapshot)
  }
}));

const mockActor = { send: jest.fn() };
const mockSnapshot = {
  context: {
    identification: { mode: "ciePin", pin: "12345678" },
    authenticationContext: { authUrl: "https://idp.example.org" }
  }
};
const makeStore = () =>
  configureMockStore<GlobalState>()(
    appReducer(undefined, applicationChangeState("active"))
  );
const renderReader = () =>
  renderScreenWithNavigationStoreContext(
    ItwCieInternalAuthAndMrtdScreen,
    ITW_ROUTES.IDENTIFICATION.CIE.INTERNAL_AUTH_MRTD_SCREEN,
    { can: "123456", challenge: "challenge" },
    makeStore()
  );

const openPinReader = () => {
  const screen = renderScreenWithNavigationStoreContext(
    ItwCieAuthenticationScreen,
    ITW_ROUTES.IDENTIFICATION.CIE.AUTH_SCREEN,
    {},
    makeStore()
  );
  fireEvent(screen.getByTestId("idp-webview"), "message", {
    nativeEvent: { data: "https://idp.example.org/read" }
  });
  return screen;
};

const advance = (ms: number) => act(() => jest.advanceTimersByTime(ms));
const emitReadingEvent = (name: string) =>
  act(() => DeviceEventEmitter.emit("onEvent", { name, progress: 0.2 }));
const emitCardLost = () =>
  act(() => DeviceEventEmitter.emit("onError", { name: "TAG_LOST" }));

describe("CIE card detection", () => {
  beforeEach(() => {
    // React's async act and RNTL cleanup need real microtasks to settle.
    jest.useFakeTimers({ doNotFake: ["queueMicrotask", "setImmediate"] });
    jest.clearAllMocks();
    jest.replaceProperty(Platform, "OS", "android");
    jest
      .spyOn(Platform, "select")
      .mockImplementation(
        platforms =>
          platforms[Platform.OS] ??
          ("default" in platforms ? platforms.default : undefined)
      );
    jest.mocked(getNfcAntennaPosition).mockResolvedValue({
      position: "center",
      confidence: "high",
      source: "api"
    });
    jest.mocked(CieManager.addListener).mockImplementation((name, handler) => {
      const subscription = DeviceEventEmitter.addListener(name, handler);
      return () => subscription.remove();
    });
  });

  afterEach(() => {
    // Unmount while fake timers are active: RNTL's async auto-cleanup would run
    // after real timers return, with animations still scheduled, and hang.
    cleanup();
    jest.clearAllTimers();
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it("asks the user to wait after 5 seconds and to reposition after 8 more seconds", async () => {
    const { getByText } = renderReader();
    await act(() => Promise.resolve());
    expect(
      getByText(/Mantieni il contatto con la carta nell’area centrale/)
    ).toBeTruthy();
    advance(4999);
    expect(getByText("Avvio della lettura...")).toBeTruthy();

    advance(1);
    expect(getByText("Ricerca della carta...")).toBeTruthy();
    advance(7999);
    expect(getByText("Ricerca della carta...")).toBeTruthy();

    advance(1);
    expect(
      getByText("Sposta il telefono finché senti un suono o una vibrazione")
    ).toBeTruthy();
    expect(getByText(/Usa l’area centrale del telefono/)).toBeTruthy();
    expect(CieManager.startInternalAuthAndMRTDReading).toHaveBeenCalledTimes(1);
  });

  it("stops an undetected scan after 30 seconds and starts a fresh scan on Retry", async () => {
    const { getByText, getByRole, queryByText } = renderReader();
    await act(() => Promise.resolve());
    advance(29999);
    expect(queryByText("Non è possibile rilevare la carta")).toBeNull();
    expect(CieManager.stopReading).not.toHaveBeenCalled();

    advance(1);
    expect(getByText("Non è possibile rilevare la carta")).toBeTruthy();
    expect(CieManager.stopReading).toHaveBeenCalledTimes(1);
    fireEvent.press(getByRole("button", { name: "Riprova" }));
    expect(CieManager.startInternalAuthAndMRTDReading).toHaveBeenCalledTimes(2);
    expect(CieManager.startInternalAuthAndMRTDReading).toHaveBeenLastCalledWith(
      "123456",
      "challenge",
      "base64"
    );
    expect(getByText("Avvio della lettura...")).toBeTruthy();
    advance(4999);
    expect(getByText("Avvio della lettura...")).toBeTruthy();
    advance(1);
    expect(getByText("Ricerca della carta...")).toBeTruthy();
    advance(24999);
    expect(queryByText("Non è possibile rilevare la carta")).toBeNull();
    advance(1);
    expect(getByText("Non è possibile rilevare la carta")).toBeTruthy();
  });

  const renderIosReader = () => {
    jest.replaceProperty(Platform, "OS", "ios");
    const screen = renderScreenWithNavigationStoreContext(
      ItwCieAuthenticationScreen,
      ITW_ROUTES.IDENTIFICATION.CIE.AUTH_SCREEN,
      {},
      makeStore()
    );
    fireEvent(screen.getByTestId("idp-webview"), "message", {
      nativeEvent: { data: "https://idp.example.org/read" }
    });
    return screen;
  };

  it("updates the iOS NFC sheet and keeps the PIN retry available after dismissal", () => {
    const { getByText, getByRole, queryByText } = renderIosReader();
    const url = "https://idp.example.org/read";

    advance(5000);
    expect(CieManager.setCurrentAlertMessage).toHaveBeenLastCalledWith(
      "Ricerca della carta in corso. Attendi ancora qualche secondo."
    );
    advance(8000);
    expect(CieManager.setCurrentAlertMessage).toHaveBeenLastCalledWith(
      "Sposta lentamente il telefono finché non senti un suono o una vibrazione."
    );
    advance(17000);
    expect(CieManager.setCurrentAlertMessage).toHaveBeenLastCalledWith(
      "Carta non rilevata"
    );
    expect(CieManager.stopReading).not.toHaveBeenCalled();
    expect(queryByText("Non è possibile rilevare la carta")).toBeNull();
    act(() =>
      DeviceEventEmitter.emit("onError", { name: "CANCELLED_BY_USER" })
    );
    expect(getByText("Non è possibile rilevare la carta")).toBeTruthy();
    fireEvent.press(getByRole("button", { name: "Riprova" }));
    expect(CieManager.startReading).toHaveBeenCalledTimes(2);
    expect(CieManager.startReading).toHaveBeenLastCalledWith("12345678", url);
  });

  it("keeps reading on iOS when the card is found after the timeout, while the NFC sheet is open", () => {
    const { getByText, queryByText } = renderIosReader();
    advance(30000);
    act(() =>
      DeviceEventEmitter.emit("onEvent", {
        name: "ON_TAG_DISCOVERED",
        progress: 0.2
      })
    );
    expect(
      getByText("La lettura è in corso. Non muovere il telefono o la carta.")
    ).toBeTruthy();
    act(() => DeviceEventEmitter.emit("onError", { name: "TAG_LOST" }));
    expect(queryByText("Non è possibile rilevare la carta")).toBeNull();
  });

  it("briefly confirms the position and keeps reading when the card is found just before timeout", async () => {
    const { getByText } = renderReader();
    await act(() => Promise.resolve());
    advance(29999);
    act(() =>
      DeviceEventEmitter.emit("onEvent", {
        name: "ON_TAG_DISCOVERED",
        progress: 0
      })
    );
    advance(1);
    expect(
      getByText("Sposta il telefono finché senti un suono o una vibrazione")
    ).toBeTruthy();
    advance(999);
    expect(getByText("Lettura in corso")).toBeTruthy();
    expect(CieManager.stopReading).not.toHaveBeenCalled();
  });

  it("keeps the native error when the SDK rejects the card before timeout", async () => {
    const { getByText } = renderReader();
    await act(() => Promise.resolve());
    advance(29999);
    act(() => DeviceEventEmitter.emit("onError", { name: "NOT_A_CIE" }));
    advance(30000);
    expect(
      getByText("Non siamo riusciti a recuperare i dati dalla carta")
    ).toBeTruthy();
  });

  it.each<{ error: string; platform: Platform["OS"] }>([
    { platform: "android", error: "GENERIC_ERROR" },
    { platform: "ios", error: "TAG_LOST" }
  ])(
    "does not automatically retry an interrupted PIN verification on $platform",
    async ({ platform, error }) => {
      jest.replaceProperty(Platform, "OS", platform);
      const { getByRole } = openPinReader();
      emitReadingEvent("VERIFY_PIN");
      act(() => DeviceEventEmitter.emit("onError", { name: error }));
      await act(() => Promise.resolve());

      expect(CieManager.startReading).toHaveBeenCalledTimes(1);
      expect(getByRole("button", { name: "Riprova" })).toBeTruthy();
    }
  );

  it.each<{ certificateEvent: string; platform: Platform["OS"] }>([
    { platform: "android", certificateEvent: "READ_FILE_SM" },
    { platform: "ios", certificateEvent: "READ_CERTIFICATE" }
  ])(
    "still retries card loss after successful PIN verification on $platform",
    async ({ platform, certificateEvent }) => {
      jest.replaceProperty(Platform, "OS", platform);
      openPinReader();
      emitReadingEvent("VERIFY_PIN");
      emitReadingEvent(certificateEvent);
      emitCardLost();
      await act(() => Promise.resolve());

      expect(CieManager.startReading).toHaveBeenCalledTimes(2);
    }
  );

  describe("when the card is lost during the reading", () => {
    const emitTagDiscovered = () => emitReadingEvent("ON_TAG_DISCOVERED");
    const loseCard = async () => {
      emitCardLost();
      emitCardLost();
      await act(() => Promise.resolve());
    };

    it("silently restarts the reading and confirms the card for 1 second once found", async () => {
      const { getByText } = renderReader();
      await act(() => Promise.resolve());
      emitTagDiscovered();
      emitCardLost();
      await act(() => Promise.resolve());
      expect(CieManager.startInternalAuthAndMRTDReading).toHaveBeenCalledTimes(
        1
      );
      emitCardLost();
      await act(() => Promise.resolve());

      expect(getByText("La lettura della carta si è interrotta")).toBeTruthy();
      expect(
        getByText(/Spostalo in corrispondenza dell’area centrale/)
      ).toBeTruthy();
      expect(CieManager.stopReading).toHaveBeenCalledTimes(1);
      expect(CieManager.startInternalAuthAndMRTDReading).toHaveBeenCalledTimes(
        2
      );

      emitTagDiscovered();
      advance(999);
      expect(getByText("La lettura della carta si è interrotta")).toBeTruthy();
      advance(1);
      expect(getByText("Lettura in corso")).toBeTruthy();
    });

    it("keeps waiting for the card after 10 seconds", async () => {
      const { getByText, queryByText } = renderReader();
      await act(() => Promise.resolve());
      emitTagDiscovered();
      await loseCard();

      advance(60000);
      expect(getByText("La lettura della carta si è interrotta")).toBeTruthy();
      expect(queryByText("Non è possibile rilevare la carta")).toBeNull();
      expect(CieManager.startInternalAuthAndMRTDReading).toHaveBeenCalledTimes(
        2
      );
    });

    it("shows the failure when the card is lost again", async () => {
      const { getByText } = renderReader();
      await act(() => Promise.resolve());
      emitTagDiscovered();
      await loseCard();
      emitTagDiscovered();
      await loseCard();

      expect(getByText("Hai rimosso il telefono troppo presto!")).toBeTruthy();
      expect(CieManager.startInternalAuthAndMRTDReading).toHaveBeenCalledTimes(
        2
      );
    });
  });

  it("stops updating the NFC sheet when the user leaves", () => {
    jest.replaceProperty(Platform, "OS", "ios");
    const { unmount } = renderReader();
    advance(4999);
    unmount();
    advance(30000);
    expect(CieManager.setCurrentAlertMessage).not.toHaveBeenCalled();
  });
});
