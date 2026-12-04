import { Pictogram } from "@io-app/design-system";
import { getNfcAntennaPosition } from "@io-app/expo-nfc-antenna-info";
import { useIsFocused } from "@react-navigation/native";
import { render } from "@testing-library/react-native";
import I18n from "i18next";
import { Platform } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { GifImage } from "../../../../../../components/GifImage";
import { CieManagerState } from "../../hooks/useCieManager";
import { ItwCieCardReadProgressContent } from "../ItwCieCardReadProgressContent";

jest.mock("@react-navigation/native");

jest.mock("../../../../machine/eid/provider", () => ({
  ItwEidIssuanceMachineContext: {
    useActorRef: () => ({ send: jest.fn() }),
    useSelector: jest.fn()
  }
}));

jest.mock("../../../analytics", () => ({
  trackItWalletCardReadingClose: jest.fn(),
  trackItWalletCieCardReadingSuccess: jest.fn()
}));

const renderContent = () => {
  const content = (props: Exclude<CieManagerState, { state: "failure" }>) => (
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 360, height: 800 },
        insets: { top: 0, left: 0, right: 0, bottom: 0 }
      }}
    >
      <ItwCieCardReadProgressContent {...props} />
    </SafeAreaProvider>
  );
  const result = render(content({ state: "idle" }));
  return {
    ...result,
    setState: (props: Exclude<CieManagerState, { state: "failure" }>) =>
      result.rerender(content(props))
  };
};

const IT_SEARCHING_SUBTITLES = {
  top:
    "Mantieni il contatto con la carta nell’area superiore del telefono, senza muoverlo.",
  center:
    "Mantieni il contatto con la carta nell’area centrale del telefono, senza muoverlo.",
  bottom:
    "Mantieni il contatto con la carta nell’area inferiore del telefono, senza muoverlo."
};
const IT_READING_SUBTITLE =
  "Ci siamo quasi, non muovere il telefono o la carta.";
const EN_SEARCHING_SUBTITLES = {
  top: "Keep the card in contact with the top of the phone without moving it.",
  center:
    "Keep the card in contact with the center of the phone without moving it.",
  bottom:
    "Keep the card in contact with the bottom of the phone without moving it."
};
const EN_READING_SUBTITLE =
  "We're almost there: don't move your phone or the card.";

describe.each([
  {
    name: "Android in English",
    platform: "android" as const,
    language: "en",
    searching: "Starting to read...",
    reading: "Currently reading",
    completed: "Reading completed!",
    searchingSubtitles: EN_SEARCHING_SUBTITLES,
    readingSubtitle: EN_READING_SUBTITLE
  },
  {
    name: "iOS in English",
    platform: "ios" as const,
    language: "en",
    searching: "Keep the card in contact with the top part of the phone",
    reading: "The reading is in progress. Do not move your phone or the card.",
    completed: "Reading completed!",
    searchingSubtitles: EN_SEARCHING_SUBTITLES,
    readingSubtitle: EN_READING_SUBTITLE
  },
  {
    name: "Android in Italian",
    platform: "android" as const,
    language: "it",
    searching: "Avvio della lettura...",
    reading: "Lettura in corso",
    completed: "Lettura completata!",
    searchingSubtitles: IT_SEARCHING_SUBTITLES,
    readingSubtitle: IT_READING_SUBTITLE
  },
  {
    name: "iOS in Italian",
    platform: "ios" as const,
    language: "it",
    searching:
      "Mantieni il contatto con la carta nell’area superiore del telefono",
    reading: "La lettura è in corso. Non muovere il telefono o la carta.",
    completed: "Lettura completata!",
    searchingSubtitles: IT_SEARCHING_SUBTITLES,
    readingSubtitle: IT_READING_SUBTITLE
  }
])(
  "$name",
  ({
    platform,
    language,
    searching,
    reading,
    completed,
    searchingSubtitles,
    readingSubtitle
  }) => {
    beforeEach(async () => {
      await I18n.changeLanguage(language);
      jest.replaceProperty(Platform, "OS", platform);
      jest
        .spyOn(Platform, "select")
        .mockImplementation(
          specifics =>
            specifics[platform] ??
            ("default" in specifics ? specifics.default : undefined)
        );
      jest.mocked(useIsFocused).mockReturnValue(true);
      jest.mocked(getNfcAntennaPosition).mockClear();
    });

    afterEach(async () => {
      jest.restoreAllMocks();
      await I18n.changeLanguage("it");
    });

    const positions =
      platform === "android"
        ? ([
            { position: "top", guidance: "top" },
            { position: "center", guidance: "center" },
            { position: "bottom", guidance: "bottom" },
            { position: "unknown", guidance: "top" }
          ] as const)
        : ([{ position: "top", guidance: "top" }] as const);

    it.each(positions)(
      "shows the $guidance antenna guidance for a $position position through searching, reading and success",
      async ({ position, guidance }) => {
        jest.mocked(getNfcAntennaPosition).mockResolvedValue({
          position,
          confidence: "high",
          source: "api"
        });
        const {
          getByText,
          getByRole,
          findByRole,
          queryByRole,
          UNSAFE_getByType,
          UNSAFE_queryByType,
          setState
        } = renderContent();

        expect(getByText(searching)).toBeTruthy();
        expect(queryByRole("progressbar")).toBeNull();
        if (platform === "android") {
          await expect(
            findByRole("button", {
              name: I18n.t(
                "features.itWallet.identification.cie.prepare.animation.pause"
              )
            })
          ).resolves.toBeTruthy();
          expect(UNSAFE_getByType(GifImage).props.source).toEqual({
            testUri: expect.stringContaining(
              `itw_cie_nfc_${guidance}_searching.gif`
            )
          });
          expect(UNSAFE_getByType(GifImage).props.staticSource).toEqual({
            testUri: expect.stringContaining(
              `itw_cie_nfc_${guidance}_static.png`
            )
          });
          expect(getByText(searchingSubtitles[guidance])).toBeTruthy();
        } else {
          expect(getNfcAntennaPosition).not.toHaveBeenCalled();
          expect(UNSAFE_queryByType(GifImage)).toBeNull();
          expect(UNSAFE_queryByType(Pictogram)).toBeNull();
        }

        setState({ state: "reading", progress: 0.5 });
        expect(getByText(reading)).toBeTruthy();
        if (platform === "ios") {
          expect(queryByRole("progressbar")).toBeNull();
          expect(UNSAFE_queryByType(GifImage)).toBeNull();
          expect(UNSAFE_queryByType(Pictogram)).toBeNull();
        } else {
          expect(getByRole("progressbar").props.accessibilityValue.now).toBe(
            50
          );
          expect(getByText(readingSubtitle)).toBeTruthy();
          expect(UNSAFE_getByType(GifImage).props.source).toEqual({
            testUri: expect.stringContaining(
              `itw_cie_nfc_${guidance}_reading.gif`
            )
          });
        }

        setState({ state: "success" });
        expect(getByText(completed)).toBeTruthy();
        expect(UNSAFE_queryByType(GifImage)).toBeNull();
        expect(queryByRole("button")).toBeNull();
      }
    );
  }
);
