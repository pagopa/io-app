import { act, fireEventAsync } from "@testing-library/react-native";
import I18n from "i18next";
import { useEffect } from "react";
import { Alert, Platform } from "react-native";
import { createStore } from "redux";
import { ActorRefFrom, createActor, fromCallback, fromPromise } from "xstate";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { renderScreenWithNavigationStoreContextAsync } from "../../../../../../utils/testWrapper";
import * as remoteConfig from "../../../../common/store/selectors/remoteConfig";
import { testProximityDeps } from "../../../../machine/utils/testDeps";
import {
  trackItwProximityNfcActivationClose,
  trackItwProximityNfcGoToSettings
} from "../../analytics";
import { itwProximityMachine } from "../../machine/machine";
import { ItwProximityMachineContext } from "../../machine/provider";
import { ITW_PROXIMITY_ROUTES } from "../../navigation/routes";
import { checkNfcActivation, openNfcPreferences } from "../../utils/nfc";
import { ItwNfcActivationScreen } from "../ItwNfcActivationScreen";

jest.mock("../../utils/nfc", () => ({
  checkNfcActivation: jest.fn(),
  openNfcPreferences: jest.fn()
}));

jest.mock("../../analytics", () => ({
  trackItwProximityNfcActivation: jest.fn(),
  trackItwProximityNfcActivationClose: jest.fn(),
  trackItwProximityNfcGoToSettings: jest.fn()
}));

const startEngagement = jest.fn();
const navigateToNfcPresentmentScreen = jest.fn();
const navigateToNfcActivationScreen = jest.fn();
const observeMachine = jest.fn<
  void,
  [ActorRefFrom<typeof itwProximityMachine>]
>();
const mockedMachine = itwProximityMachine.provide({
  actions: {
    onInit: () => undefined,
    navigateToNfcPresentmentScreen,
    navigateToNfcActivationScreen
  },
  actors: {
    startEngagement: fromPromise(startEngagement),
    proximityCommunicationLogic: fromCallback(() => () => undefined)
  }
});

const ObservedScreen = () => {
  const actor = ItwProximityMachineContext.useActorRef();
  useEffect(() => observeMachine(actor), [actor]);
  return <ItwNfcActivationScreen />;
};

const renderComponent = () => {
  const initialState = appReducer(undefined, applicationChangeState("active"));
  const store = createStore(
    (state: typeof initialState = initialState, action) =>
      appReducer(state, action)
  );
  const input = { deps: testProximityDeps({ store }) };
  const initialSnapshot = createActor(mockedMachine, { input }).getSnapshot();
  const snapshot: typeof initialSnapshot = {
    ...initialSnapshot,
    value: { Nfc: "RequireActivation" }
  };

  return renderScreenWithNavigationStoreContextAsync(
    () => (
      <ItwProximityMachineContext.Provider
        logic={mockedMachine}
        options={{ input, snapshot }}
      >
        <ObservedScreen />
      </ItwProximityMachineContext.Provider>
    ),
    ITW_PROXIMITY_ROUTES.NFC_ACTIVATION,
    {},
    store
  );
};

const continueLabel = I18n.t(
  "features.itWallet.presentation.proximity.nfc.activation.actions.secondary"
);
const initialLanguage = I18n.language;

describe("ItwNfcActivationScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.replaceProperty(Platform, "OS", "ios");
    jest.mocked(checkNfcActivation).mockResolvedValue(true);
    startEngagement.mockResolvedValue(undefined);
    jest.spyOn(Alert, "alert").mockImplementation();
    jest
      .spyOn(remoteConfig, "isItwProximityNfcMinAppVersionSupportedSelector")
      .mockReturnValue(true);
  });

  afterEach(async () => {
    jest.restoreAllMocks();
    await I18n.changeLanguage(initialLanguage);
  });

  test.each([
    { name: "iOS in Italian", platform: "ios", language: "it" },
    { name: "iOS in English", platform: "ios", language: "en" },
    { name: "Android in Italian", platform: "android", language: "it" },
    { name: "Android in English", platform: "android", language: "en" }
  ] as const)(
    "renders localized NFC instructions and alert on $name",
    async ({ platform, language }) => {
      jest.replaceProperty(Platform, "OS", platform);
      await I18n.changeLanguage(language);
      jest.mocked(checkNfcActivation).mockResolvedValue(false);
      const component = await renderComponent();
      const instructionKeys =
        platform === "ios"
          ? ([
              "features.itWallet.presentation.proximity.nfc.activation.listItems.step2.value_ios",
              "features.itWallet.presentation.proximity.nfc.activation.listItems.step3.value_ios"
            ] as const)
          : ([
              "features.itWallet.presentation.proximity.nfc.activation.listItems.step2.value",
              "features.itWallet.presentation.proximity.nfc.activation.listItems.step3.value"
            ] as const);

      instructionKeys.forEach(key => {
        expect(I18n.exists(key)).toBe(true);
        expect(component.getByText(I18n.t(key))).toBeTruthy();
      });

      await fireEventAsync.press(
        component.getByText(
          I18n.t(
            "features.itWallet.presentation.proximity.nfc.activation.actions.secondary"
          )
        )
      );
      if (platform === "ios") {
        const actor = observeMachine.mock.calls[0][0];
        await act(async () => actor.send({ type: "nfc-stopped" }));
      }

      expect(Alert.alert).toHaveBeenCalledWith(
        I18n.t(
          "features.itWallet.presentation.proximity.nfc.activation.alert.title"
        ),
        I18n.t(
          "features.itWallet.presentation.proximity.nfc.activation.alert.message"
        ),
        expect.any(Array)
      );
    }
  );

  test.each([
    { name: "iOS", platform: "ios" },
    { name: "Android", platform: "android" }
  ] as const)(
    "shows the close action before the NFC activation action on $name",
    async ({ platform }) => {
      jest.replaceProperty(Platform, "OS", platform);
      jest.mocked(checkNfcActivation).mockResolvedValue(false);
      const component = await renderComponent();

      await fireEventAsync.press(component.getByText(continueLabel));
      if (platform === "ios") {
        const actor = observeMachine.mock.calls[0][0];
        await act(async () => actor.send({ type: "nfc-stopped" }));
      }

      expect(Alert.alert).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(String),
        [
          expect.objectContaining({
            text: I18n.t(
              "features.itWallet.presentation.proximity.nfc.activation.alert.close"
            ),
            style: "cancel"
          }),
          expect.objectContaining({
            text: I18n.t(
              "features.itWallet.presentation.proximity.nfc.activation.alert.action"
            )
          })
        ]
      );
    }
  );

  test.each([
    { name: "reader availability is true", available: true },
    { name: "reader availability is false", available: false }
  ])("iOS waits for native startup when $name", async ({ available }) => {
    jest.mocked(checkNfcActivation).mockResolvedValue(available);
    const component = await renderComponent();
    expect(Alert.alert).not.toHaveBeenCalled();

    await fireEventAsync.press(component.getByText(continueLabel));

    expect(checkNfcActivation).not.toHaveBeenCalled();
    expect(startEngagement).toHaveBeenCalledTimes(1);
    expect(navigateToNfcPresentmentScreen).not.toHaveBeenCalled();
    expect(component.getByText(continueLabel)).toBeDisabled();
    expect(Alert.alert).not.toHaveBeenCalled();
    await fireEventAsync.press(component.getByText(continueLabel));
    expect(startEngagement).toHaveBeenCalledTimes(1);

    const actor = observeMachine.mock.calls[0][0];
    await act(async () => actor.send({ type: "nfc-started" }));

    expect(navigateToNfcPresentmentScreen).toHaveBeenCalledTimes(1);
    expect(Alert.alert).not.toHaveBeenCalled();
  });

  test.each([
    {
      name: "denied",
      event: {
        type: "device-error",
        error: new Error("NFC HCE Failed to start")
      }
    },
    { name: "stopped", event: { type: "nfc-stopped" } }
  ] as const)(
    "iOS shows the native activation alert when startup is $name",
    async ({ event }) => {
      const component = await renderComponent();
      await fireEventAsync.press(component.getByText(continueLabel));
      const actor = observeMachine.mock.calls[0][0];

      await act(async () => actor.send(event));

      expect(navigateToNfcPresentmentScreen).not.toHaveBeenCalled();
      expect(navigateToNfcActivationScreen).toHaveBeenCalledTimes(1);
      expect(component.getByText(continueLabel)).toBeEnabled();
      expect(Alert.alert).toHaveBeenCalledWith(
        I18n.t(
          "features.itWallet.presentation.proximity.nfc.activation.alert.title"
        ),
        I18n.t(
          "features.itWallet.presentation.proximity.nfc.activation.alert.message"
        ),
        expect.any(Array)
      );
      await act(async () => actor.send(event));
      expect(Alert.alert).toHaveBeenCalledTimes(1);

      const buttons = jest.mocked(Alert.alert).mock.calls[0][2];
      await act(async () => buttons?.[1].onPress?.());
      expect(openNfcPreferences).toHaveBeenCalledTimes(1);
      expect(trackItwProximityNfcGoToSettings).toHaveBeenCalledTimes(1);

      await act(async () => buttons?.[0].onPress?.());
      expect(trackItwProximityNfcActivationClose).toHaveBeenCalledTimes(1);
      expect(actor.getSnapshot().context.engagementMode).toBe("qrcode");
    }
  );

  it("iOS shows the alert even when the startup promise rejects immediately", async () => {
    startEngagement.mockRejectedValueOnce(new Error("NFC startup failed"));
    const component = await renderComponent();

    await fireEventAsync.press(component.getByText(continueLabel));

    expect(Alert.alert).toHaveBeenCalledTimes(1);
    expect(navigateToNfcPresentmentScreen).not.toHaveBeenCalled();
    expect(component.getByText(continueLabel)).toBeEnabled();
  });

  it("does not show an activation alert after a successful Continue attempt", async () => {
    const component = await renderComponent();
    await fireEventAsync.press(component.getByText(continueLabel));
    const actor = observeMachine.mock.calls[0][0];
    await act(async () => actor.send({ type: "nfc-started" }));

    await act(async () => actor.send({ type: "start-nfc-presentment" }));
    await act(async () =>
      actor.send({
        type: "device-error",
        error: new Error("A later NFC startup failed")
      })
    );

    expect(navigateToNfcActivationScreen).toHaveBeenCalledTimes(1);
    expect(Alert.alert).not.toHaveBeenCalled();
  });

  test.each([
    { name: "enabled", available: true },
    { name: "disabled", available: false }
  ])("Android still checks whether NFC is $name", async ({ available }) => {
    jest.replaceProperty(Platform, "OS", "android");
    jest.mocked(checkNfcActivation).mockResolvedValue(available);
    const component = await renderComponent();

    await fireEventAsync.press(component.getByText(continueLabel));

    expect(checkNfcActivation).toHaveBeenCalledTimes(1);
    expect(startEngagement).toHaveBeenCalledTimes(available ? 1 : 0);
    expect(Alert.alert).toHaveBeenCalledTimes(available ? 0 : 1);
  });
});
