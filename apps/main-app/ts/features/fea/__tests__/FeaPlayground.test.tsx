import { PublicKey, sign } from "@io-app/expo-crypto";
import { fireEvent, waitFor } from "@testing-library/react-native";
import { getDocumentAsync } from "expo-document-picker";
import { createStore } from "redux";

import { applicationChangeState } from "../../../store/actions/application";
import { useIODispatch, useIOSelector } from "../../../store/hooks";
import { appReducer } from "../../../store/reducers";
import { renderScreenWithNavigationStoreContext } from "../../../utils/testWrapper";
import { identificationRequest } from "../../identification/store/actions";
import {
  lollipopKeyTagSelector,
  lollipopPublicKeySelector
} from "../../lollipop/store/reducers/lollipop";
import { toThumbprint } from "../../lollipop/utils/crypto";
import { FeaPlayground } from "../../settings/devMode/playgrounds/FeaPlayground";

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
  useIODispatch: jest.fn(),
  useIOSelector: jest.fn()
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

const renderComponent = () => {
  const store = createStore(appReducer);
  store.dispatch(applicationChangeState("active"));
  return renderScreenWithNavigationStoreContext(
    FeaPlayground,
    "FEA_PLAYGROUND",
    {},
    store
  );
};

describe("FeaPlayground", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useIOSelector as jest.Mock).mockImplementation(selector => {
      if (selector === lollipopKeyTagSelector) {
        return "key-tag";
      }
      if (selector === lollipopPublicKeySelector) {
        return publicKey;
      }
      return undefined;
    });
    (useIODispatch as jest.Mock).mockReturnValue(
      jest.fn((action: ReturnType<typeof identificationRequest>) => {
        action.payload.identificationSuccessData?.onSuccess();
      })
    );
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
});
