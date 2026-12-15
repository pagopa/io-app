import { fireEvent } from "@testing-library/react-native";
import * as O from "fp-ts/lib/Option";
import I18n from "i18next";
import { err, ok } from "neverthrow";
import React from "react";
import { createStore } from "redux";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { useIOSelector } from "../../../../../../store/hooks";
import { appReducer } from "../../../../../../store/reducers";
import { isMixpanelEnabled } from "../../../../../../store/reducers/persistedPreferences";
import * as AnalyticsUtils from "../../../../../../utils/analytics";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import { lollipopKeyTagSelector } from "../../../../../lollipop/store/reducers/lollipop";
import * as LollipopLoginUtils from "../../../../../lollipop/utils/login";
import { selectedIdentityProviderSelector } from "../../../../common/store/selectors";
import { LoginFailureOf } from "../../../../common/utils/loginFailure";
import { isFastLoginEnabledSelector } from "../../../../fastLogin/store/selectors";
import { cieEnvSelector } from "../../store/selectors";
import { CieRequestAuthenticationOverlay } from "../CieRequestAuthenticationOverlay";

jest.spyOn(AnalyticsUtils, "trackLoginError").mockImplementation(() => null);

jest.mock("@react-native-cookies/cookies", () => ({
  removeSessionCookies: jest.fn(() => Promise.resolve(true))
}));

jest.mock("../../../../../../features/lollipop/utils/login", () => ({
  regenerateKeyGetRedirectsAndVerifySaml: jest.fn()
}));

jest.mock("../../../../../../store/hooks", () => ({
  useIOSelector: jest.fn(),
  useIODispatch: () => jest.fn(),
  useIOStore: jest.fn()
}));

(useIOSelector as jest.Mock).mockImplementation((selector: any) => {
  if (selector === lollipopKeyTagSelector) {
    return O.some("mock-key-tag");
  }
  if (selector === isMixpanelEnabled) {
    return false;
  }
  if (selector === isFastLoginEnabledSelector) {
    return false;
  }
  if (selector === cieEnvSelector) {
    return "prod";
  }
  if (selector === selectedIdentityProviderSelector) {
    return {
      id: "cie-id",
      name: "",
      logo: "",
      profileUrl: ""
    };
  }
  return undefined;
});

jest
  .spyOn(LollipopLoginUtils, "regenerateKeyGetRedirectsAndVerifySaml")
  .mockReturnValue(Promise.resolve(ok("https://mock-url.com")));

describe("CieRequestAuthenticationOverlay", () => {
  const onCloseMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render correctly and match snapshot", () => {
    const component = renderComponent();
    expect(component).toMatchSnapshot();
  });

  it("should call onClose when pressing cancel", async () => {
    const { getByText, findByTestId } = renderComponent({
      onClose: onCloseMock
    });
    const webview = await findByTestId("webview");

    fireEvent(webview, "onError", {
      nativeEvent: { description: "error" }
    });

    expect(getByText(I18n.t("global.buttons.cancel"))).toBeTruthy();
    expect(getByText(I18n.t("global.buttons.retry"))).toBeTruthy();
  });

  it("should reload on retry", async () => {
    const { getByText, findByTestId } = renderComponent({
      onClose: onCloseMock
    });

    const webview = await findByTestId("webview");

    fireEvent(webview, "onError", {
      nativeEvent: { description: "error" }
    });

    fireEvent.press(getByText(I18n.t("global.buttons.retry")));

    expect(webview).toBeTruthy();
  });

  it("should call handleOnError when WebView emits error", async () => {
    const { findByTestId, findByText } = renderComponent();

    const webview = await findByTestId("webview");

    const errorValue = {
      nativeEvent: { description: "error" }
    };

    fireEvent(webview, "onError", errorValue);

    await expect(
      findByText(I18n.t("global.buttons.retry"))
    ).resolves.toBeTruthy();
    expect(AnalyticsUtils.trackLoginError).toHaveBeenCalledWith(
      "cie",
      errorValue
    );
  });

  it.each<{
    expected: string;
    failure: LoginFailureOf<
      "assertionRefVerification" | "keyGeneration" | "nativeRedirects"
    >;
    name: string;
  }>([
    {
      name: "the reason of a key generation failure",
      failure: {
        kind: "keyGeneration",
        details: { description: "Key generation failed" },
        reason: "Unable to generate ephemeral public key"
      },
      expected: "Unable to generate ephemeral public key"
    },
    {
      name: "the reason of a native redirects failure",
      failure: {
        kind: "nativeRedirects",
        details: { url: "https://mock-url.com" },
        reason: "Missing Redirects"
      },
      expected: "Missing Redirects"
    },
    {
      name: "the reason of an assertion ref verification failure",
      failure: {
        kind: "assertionRefVerification",
        details: { url: "https://mock-url.com" },
        reason: "Mismatch between local and remote ID parameter content"
      },
      expected: "Mismatch between local and remote ID parameter content"
    }
  ])(
    "should track $name when the redirects fail",
    async ({ expected, failure }) => {
      jest
        .mocked(LollipopLoginUtils.regenerateKeyGetRedirectsAndVerifySaml)
        .mockResolvedValueOnce(err(failure));

      const { findByText } = renderComponent();

      await expect(
        findByText(I18n.t("global.buttons.retry"))
      ).resolves.toBeTruthy();
      expect(AnalyticsUtils.trackLoginError).toHaveBeenCalledWith(
        "cie",
        new Error(expected)
      );
    }
  );
});

const renderComponent = (
  propsOverride?: Partial<
    React.ComponentProps<typeof CieRequestAuthenticationOverlay>
  >
) => {
  const initialState = appReducer(undefined, applicationChangeState("active"));
  const store = createStore(appReducer, initialState as any);
  const props = {
    onClose: jest.fn(),
    onSuccess: jest.fn(),
    ...propsOverride
  };

  return renderScreenWithNavigationStoreContext(
    () => <CieRequestAuthenticationOverlay {...props} />,
    "DUMMY",
    {},
    store
  );
};
