import { getNfcAntennaPosition } from "@io-app/expo-nfc-antenna-info";
import { Platform } from "react-native";
import { createStore } from "redux";

import { GifImage } from "../../../../../../components/GifImage";
import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import { ITW_ROUTES } from "../../../../navigation/routes";
import { ItwCiePreparationNfcScreen } from "../ItwCiePreparationNfcScreen";

jest.mock("../../../../machine/eid/provider", () => ({
  ItwEidIssuanceMachineContext: {
    useActorRef: () => ({ send: jest.fn() }),
    useSelector: jest.fn()
  }
}));

const renderScreen = () => {
  const globalState = appReducer(undefined, applicationChangeState("active"));
  return renderScreenWithNavigationStoreContext<GlobalState>(
    ItwCiePreparationNfcScreen,
    ITW_ROUTES.IDENTIFICATION.CIE.PREPARATION.NFC_SCREEN,
    {},
    createStore(appReducer, globalState as any)
  );
};

const expectPlacingAnimation = (
  { source, staticSource }: Record<string, unknown>,
  position: string
) => {
  expect(source).toEqual({
    testUri: expect.stringContaining(`itw_cie_nfc_${position}_placing.gif`)
  });
  expect(staticSource).toEqual({
    testUri: expect.stringContaining(`itw_cie_nfc_${position}_static.png`)
  });
};

describe("ItwCiePreparationNfcScreen", () => {
  beforeEach(() => jest.mocked(getNfcAntennaPosition).mockClear());
  afterEach(jest.restoreAllMocks);

  it.each([
    { position: "center", animation: "center", copy: /l’area centrale/ },
    { position: "bottom", animation: "bottom", copy: /l’area inferiore/ },
    {
      position: "unknown",
      animation: "top",
      copy: /Posiziona il retro del telefono sulla CIE/
    }
  ] as const)(
    "guides placing an Android phone with $position antenna on the card",
    async ({ position, animation, copy }) => {
      jest.replaceProperty(Platform, "OS", "android");
      jest
        .mocked(getNfcAntennaPosition)
        .mockResolvedValueOnce({ position, confidence: "high", source: "api" });

      const { findByText, UNSAFE_getByType } = renderScreen();

      await expect(findByText(copy)).resolves.toBeTruthy();
      expectPlacingAnimation(UNSAFE_getByType(GifImage).props, animation);
    }
  );

  it("guides placing the top of an iPhone on the card", () => {
    jest.replaceProperty(Platform, "OS", "ios");

    const { getByText, UNSAFE_getByType } = renderScreen();

    expect(getByText(/l’area superiore/)).toBeTruthy();
    expectPlacingAnimation(UNSAFE_getByType(GifImage).props, "top");
    expect(getNfcAntennaPosition).not.toHaveBeenCalled();
  });
});
