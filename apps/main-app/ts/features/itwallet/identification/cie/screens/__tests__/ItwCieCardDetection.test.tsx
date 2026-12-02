import { getNfcAntennaPosition } from "@io-app/expo-nfc-antenna-info";
import { CieManager } from "@pagopa/io-react-native-cie";
import { act } from "@testing-library/react-native";
import { Platform } from "react-native";
import configureMockStore from "redux-mock-store";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import { ITW_ROUTES } from "../../../../navigation/routes";
import { ItwCieInternalAuthAndMrtdScreen } from "../ItwCieInternalAuthAndMrtdScreen";

jest.mock("@pagopa/io-react-native-cie", () => ({
  CieManager: {
    addListener: jest.fn(() => jest.fn()),
    setAlertMessage: jest.fn(),
    setCurrentAlertMessage: jest.fn(),
    startInternalAuthAndMRTDReading: jest.fn().mockResolvedValue(undefined),
    stopReading: jest.fn().mockResolvedValue(undefined)
  }
}));

jest.mock("../../../../machine/eid/provider", () => ({
  ItwEidIssuanceMachineContext: {
    useActorRef: () => mockActor,
    useSelector: jest.fn()
  }
}));

const mockActor = { send: jest.fn() };
const renderReader = () =>
  renderScreenWithNavigationStoreContext(
    ItwCieInternalAuthAndMrtdScreen,
    ITW_ROUTES.IDENTIFICATION.CIE.INTERNAL_AUTH_MRTD_SCREEN,
    { can: "123456", challenge: "challenge" },
    configureMockStore<GlobalState>()(
      appReducer(undefined, applicationChangeState("active"))
    )
  );

const advance = (ms: number) => act(() => jest.advanceTimersByTime(ms));

describe("CIE card detection", () => {
  beforeEach(() => {
    jest.useFakeTimers();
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
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it("asks the user to wait at 5 seconds and to reposition at 8 seconds", async () => {
    const { getByText } = renderReader();
    await act(() => Promise.resolve());
    expect(
      getByText(/Mantieni il contatto con la carta nell’area centrale/)
    ).toBeTruthy();
    advance(4999);
    expect(getByText("Avvio della lettura...")).toBeTruthy();

    advance(1);
    expect(getByText("Sto cercando la carta...")).toBeTruthy();
    advance(2999);
    expect(getByText("Sto cercando la carta...")).toBeTruthy();

    advance(1);
    expect(
      getByText("Sposta il telefono finché senti un suono o una vibrazione")
    ).toBeTruthy();
    expect(getByText(/Usa l’area centrale del telefono/)).toBeTruthy();
    expect(CieManager.startInternalAuthAndMRTDReading).toHaveBeenCalledTimes(1);
  });
});
