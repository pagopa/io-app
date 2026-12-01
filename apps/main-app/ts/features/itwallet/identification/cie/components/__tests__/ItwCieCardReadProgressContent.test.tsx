import { getNfcAntennaPosition } from "@io-app/expo-nfc-antenna-info";
import { useIsFocused } from "@react-navigation/native";
import { render } from "@testing-library/react-native";
import I18n from "i18next";
import { Platform } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { GifImage } from "../../../../../../components/GifImage";
import * as CieContent from "../../../../../common/components/cie/CieCardReadContent";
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

describe.each([
  {
    name: "Android in English with Italian fallback",
    platform: "android" as const,
    language: "en",
    searching: "Avvio della lettura...",
    reading: "Lettura in corso",
    completed: "Reading completed!"
  },
  {
    name: "iOS in English with Italian fallback",
    platform: "ios" as const,
    language: "en",
    searching:
      "Mantieni il contatto con la carta nell’area superiore del telefono",
    reading: "La lettura è in corso. Non muovere il telefono o la carta.",
    completed: "Reading completed!"
  },
  {
    name: "Android in Italian",
    platform: "android" as const,
    language: "it",
    searching: "Avvio della lettura...",
    reading: "Lettura in corso",
    completed: "Lettura completata!"
  },
  {
    name: "iOS in Italian",
    platform: "ios" as const,
    language: "it",
    searching:
      "Mantieni il contatto con la carta nell’area superiore del telefono",
    reading: "La lettura è in corso. Non muovere il telefono o la carta.",
    completed: "Lettura completata!"
  }
])("$name", ({ platform, language, searching, reading, completed }) => {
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
    jest.spyOn(CieContent, "CieCardReadContent").mockImplementation(props => {
      if (!CieContent.testable) {
        throw new Error("testable is not available in test environment");
      }
      const Content =
        platform === "ios"
          ? CieContent.testable.ContentIos
          : CieContent.testable.ContentAndroid;
      return <Content {...props} />;
    });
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

  const searchingSubtitles = {
    top: "Mantieni il contatto con la carta nell’area superiore del telefono, senza muoverlo.",
    center:
      "Mantieni il contatto con la carta nell’area centrale del telefono, senza muoverlo.",
    bottom:
      "Mantieni il contatto con la carta nell’area inferiore del telefono, senza muoverlo."
  };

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
          testUri: expect.stringContaining(`itw_cie_nfc_${guidance}_static.png`)
        });
        expect(getByText(searchingSubtitles[guidance])).toBeTruthy();
      } else {
        expect(getNfcAntennaPosition).not.toHaveBeenCalled();
        expect(UNSAFE_queryByType(GifImage)).toBeNull();
      }

      setState({ state: "reading", progress: 0.5 });
      expect(getByText(reading)).toBeTruthy();
      expect(getByRole("progressbar").props.accessibilityValue.now).toBe(50);
      if (platform === "ios") {
        expect(UNSAFE_queryByType(GifImage)).toBeNull();
      } else {
        expect(
          getByText("Ci siamo quasi, non muovere il telefono o la carta.")
        ).toBeTruthy();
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
});
