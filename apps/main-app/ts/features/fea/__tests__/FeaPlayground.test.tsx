import { PublicKey, sign } from "@io-app/expo-crypto";
import { createStackNavigator } from "@react-navigation/stack";
import { fireEvent, waitFor } from "@testing-library/react-native";
import { getDocumentAsync } from "expo-document-picker";
import { ComponentType } from "react";
import { createStore } from "redux";

import { applicationChangeState } from "../../../store/actions/application";
import { useIOStore } from "../../../store/hooks";
import { appReducer } from "../../../store/reducers";
import { renderScreenWithNavigationStoreContext } from "../../../utils/testWrapper";
import { identificationRequest } from "../../identification/store/actions";
import {
  lollipopKeyTagSelector,
  lollipopPublicKeySelector
} from "../../lollipop/store/reducers/lollipop";
import { toThumbprint } from "../../lollipop/utils/crypto";
import { SETTINGS_ROUTES } from "../../settings/common/navigation/routes";
import { FeaPlayground } from "../../settings/devMode/playgrounds/FeaPlayground";
import { FeaNavigator } from "../navigation/navigator";
import { FEA_ROUTES } from "../navigation/routes";

jest.mock("@io-app/expo-crypto", () => ({
  sign: jest.fn()
}));
jest.mock("expo-document-picker", () => ({
  getDocumentAsync: jest.fn()
}));
jest.mock("expo-file-system", () => ({
  Paths: { cache: { uri: "file:///cache" } },
  File: jest.fn().mockImplementation(() => ({
    bytes: jest.fn().mockResolvedValue(Uint8Array.from([0, 255, 128]))
  }))
}));
jest.mock("../../../hooks/useHeaderSecondLevel", () => ({
  useHeaderSecondLevel: jest.fn()
}));
jest.mock("../../../store/hooks", () => ({
  ...jest.requireActual("../../../store/hooks"),
  useIOStore: jest.fn()
}));
jest.mock("../../lollipop/store/reducers/lollipop", () => ({
  __esModule: true,
  ...jest.requireActual("../../lollipop/store/reducers/lollipop"),
  lollipopKeyTagSelector: jest.fn(),
  lollipopPublicKeySelector: jest.fn()
}));
jest.mock("../../lollipop/utils/crypto", () => ({
  toThumbprint: jest.fn()
}));

const publicKey: PublicKey = {
  kty: "EC",
  crv: "P-256",
  x: "x",
  y: "y"
};

const Stack = createStackNavigator();

const SettingsStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      component={FeaPlayground}
      name={SETTINGS_ROUTES.FEA_PLAYGROUND}
    />
  </Stack.Navigator>
);

// Mirrors the app: the FEA navigator is a sibling of the nested settings stack
const PlaygroundWithFeaFlow = () => (
  <Stack.Navigator>
    <Stack.Screen
      component={SettingsStack}
      name={SETTINGS_ROUTES.PROFILE_NAVIGATOR}
    />
    <Stack.Screen
      component={FeaNavigator as ComponentType}
      name={FEA_ROUTES.MAIN}
    />
  </Stack.Navigator>
);

const renderComponent = () => {
  const store = createStore(appReducer);
  store.dispatch(applicationChangeState("active"));
  return renderScreenWithNavigationStoreContext(
    PlaygroundWithFeaFlow,
    "ROOT",
    {},
    store
  );
};

describe("FeaPlayground", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (lollipopKeyTagSelector as jest.Mock).mockReturnValue("key-tag");
    (lollipopPublicKeySelector as jest.Mock).mockReturnValue(publicKey);
    (useIOStore as jest.Mock).mockReturnValue({
      getState: jest.fn(),
      dispatch: jest.fn((action: ReturnType<typeof identificationRequest>) => {
        action.payload.identificationSuccessData?.onSuccess();
      })
    });
    (getDocumentAsync as jest.Mock).mockResolvedValue({
      canceled: false,
      assets: [{ uri: "file://selected-document" }]
    });
    (sign as jest.Mock).mockResolvedValue("c2ln");
    (toThumbprint as jest.Mock).mockReturnValue("thumbprint");
  });

  it("clears the signed package when the selected file is removed", async () => {
    const screen = renderComponent();

    fireEvent.press(screen.getByLabelText("Select file"));
    await waitFor(() =>
      expect(screen.getByLabelText("Remove file")).toBeTruthy()
    );
    fireEvent.press(screen.getByLabelText("Continue"));

    await waitFor(() => expect(screen.getByText("Headers")).toBeTruthy());

    fireEvent.press(screen.getByLabelText("Remove file"));

    expect(screen.queryByText("Headers")).toBeNull();
    expect(screen.queryByLabelText("Copy")).toBeNull();
    expect(screen.queryByLabelText("Share")).toBeNull();
  });

  it("shows the signed package returned by the FEA flow", async () => {
    const screen = renderComponent();

    fireEvent.changeText(screen.getByLabelText("Content to sign"), "body");
    fireEvent.press(screen.getByLabelText("Continue"));

    await waitFor(() => expect(screen.getByText("Headers")).toBeTruthy());
    expect(screen.getByLabelText("Continue")).toBeTruthy();
  });

  describe("when the FEA flow fails", () => {
    const continueWithFailingSignature = async () => {
      (sign as jest.Mock).mockRejectedValue(new Error("boom"));
      const screen = renderComponent();
      fireEvent.changeText(screen.getByLabelText("Content to sign"), "body");
      fireEvent.press(screen.getByLabelText("Continue"));
      await waitFor(() => expect(screen.getByLabelText("Retry")).toBeTruthy());
      return screen;
    };

    it("signs the content when the user retries", async () => {
      const screen = await continueWithFailingSignature();
      (sign as jest.Mock).mockResolvedValue("c2ln");

      fireEvent.press(screen.getByLabelText("Retry"));

      await waitFor(() => expect(screen.getByText("Headers")).toBeTruthy());
    });

    it("goes back to the caller without a package when the user closes", async () => {
      const screen = await continueWithFailingSignature();

      fireEvent.press(screen.getByLabelText("Close"));

      await waitFor(() =>
        expect(screen.getByLabelText("Continue")).toBeTruthy()
      );
      expect(screen.queryByText("Headers")).toBeNull();
    });
  });
});
