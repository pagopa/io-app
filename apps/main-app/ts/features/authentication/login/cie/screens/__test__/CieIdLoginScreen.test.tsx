import { SpidLevelEnum } from "@io-app/api-types/generated/definitions/session_manager/SpidLevel";
import { generate, PublicKey } from "@io-app/expo-crypto";
import { StackActions } from "@react-navigation/native";
import { act, fireEvent, render } from "@testing-library/react-native";
import { ComponentProps } from "react";
import { EmitterSubscription, Linking } from "react-native";

import { withStore } from "../../../../../../utils/jest/withStore";
import * as loginHooks from "../../../../../lollipop/hooks/useLollipopLoginSource";
import { AUTHENTICATION_ROUTES } from "../../../../common/navigation/routes";
import { loginFailure, loginSuccess } from "../../../../common/store/actions";
import * as authSelectors from "../../../../common/store/selectors";
import { AUTH_LEVELS } from "../../../../common/utils";
import { LoginFailure } from "../../../../common/utils/loginFailure";
import CieIdLoginScreen from "../CieIdLoginScreen";

const API_PREFIX_URL = "http://example.com";
const authLoggedIn = {
  kind: "LoggedInWithSessionInfo",
  idp: { id: "", name: "", logo: { light: { uri: "" } }, profileUrl: "" },
  sessionToken: "mock-session-token",
  sessionInfo: {
    spidLevel: SpidLevelEnum["https://www.spid.gov.it/SpidL2"]
  }
} as ReturnType<typeof authSelectors.loggedInAuthSelector>;

const mockReplace = jest.fn();
const mockPopTo = jest.fn();
const mockNavigationDispatch = jest.fn();
const mockDispatch = jest.fn();

jest.mock("@react-navigation/stack", () => ({ createStackNavigator: jest.fn }));
jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual("@react-navigation/native"),
  useNavigation: () => ({
    replace: mockReplace,
    dispatch: mockNavigationDispatch
  })
}));
jest.mock("../../../../../../config", () => ({
  apiLoginUrlPrefix: API_PREFIX_URL
}));

jest.mock("../../../../../../hooks/useHeaderSecondLevel", () => ({
  useHeaderSecondLevel: jest.fn()
}));

jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useDispatch: () => mockDispatch
}));

jest.mock("react-native-webview", () => {
  const { View } = require("react-native");

  const WebView = (props: any) => <View {...props} />;

  return {
    WebView,
    default: WebView,
    __esModule: true
  };
});

// The global mock of `generate` resolves `undefined`: a real key lets the
// login go on with the Lollipop headers.
beforeEach(() => {
  jest.mocked(generate).mockResolvedValue({ kty: "EC" } as PublicKey);
});

describe(CieIdLoginScreen, () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });
  it("Should match the snapshot", async () => {
    jest
      .spyOn(Linking, "addEventListener")
      // @ts-expect-error partial mock return value
      .mockReturnValue({ remove: jest.fn() });
    const component = renderComponent();
    expect(component).toMatchSnapshot();
  });
  it("Should cancel the operation and navigate to the auth CieID error screen", async () => {
    // @ts-expect-error partial mock return value
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue(() => ({
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: undefined
    }));
    const { findByTestId, queryByTestId } = renderComponent();
    const idpScreen = queryByTestId("idp-successful-authentication");
    expect(idpScreen).toBeFalsy();

    const cancelButton = await findByTestId(
      "loadingSpinnerOverlayCancelButton"
    );

    await act(async () => {
      fireEvent.press(cancelButton);
    });
    expect(mockReplace).toHaveBeenCalledTimes(1);
    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.CIE_ID_ERROR
    );
  });
  it("Should display the IdpSuccessfulAuthentication screen", () => {
    jest
      .spyOn(authSelectors, "loggedInAuthSelector")
      .mockReturnValue(authLoggedIn);
    const { queryByTestId } = renderComponent();
    const idpScreen = queryByTestId("idp-successful-authentication");

    expect(idpScreen).toBeTruthy();
  });
  it("Should navigate to error screen", () => {
    // @ts-expect-error partial mock return value
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: { uri: API_PREFIX_URL }
    });
    const { getByTestId, queryByTestId } = renderComponent();
    const idpScreen = queryByTestId("idp-successful-authentication");

    expect(idpScreen).toBeFalsy();
    const webView = getByTestId("cie-id-webview");
    act(() => {
      fireEvent(webView, "error", { nativeEvent: {} });
    });
    expect(mockReplace).toHaveBeenCalledTimes(1);
    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.CIE_ID_ERROR
    );
  });
  it("Should trigger onHttpError and execute navigation to error screen", () => {
    // @ts-expect-error partial mock return value
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: { uri: API_PREFIX_URL }
    });
    const { getByTestId, queryByTestId } = renderComponent();
    const idpScreen = queryByTestId("idp-successful-authentication");

    expect(idpScreen).toBeFalsy();

    const webView = getByTestId("cie-id-webview");
    act(() => {
      fireEvent(webView, "error", {
        nativeEvent: { statusCode: 401, url: [] }
      });
    });
    expect(mockReplace).toHaveBeenCalledTimes(1);
    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.CIE_ID_ERROR
    );
  });
  it("Should trigger onHttpError without navigating to the error screen", () => {
    // @ts-expect-error partial mock return value
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: { uri: API_PREFIX_URL }
    });
    const { getByTestId, queryByTestId } = renderComponent();
    const idpScreen = queryByTestId("idp-successful-authentication");

    expect(idpScreen).toBeFalsy();
    const webView = getByTestId("cie-id-webview");
    act(() => {
      fireEvent(webView, "error", {
        nativeEvent: { statusCode: 403, url: [] }
      });
    });
    expect(mockReplace).toHaveBeenCalledTimes(0);
  });
  it("Should trigger onHttpError and navigate to the error screen", () => {
    // @ts-expect-error partial mock return value
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: { uri: API_PREFIX_URL }
    });
    const { getByTestId, queryByTestId } = renderComponent();
    const idpScreen = queryByTestId("idp-successful-authentication");

    expect(idpScreen).toBeFalsy();
    const webView = getByTestId("cie-id-webview");
    act(() => {
      fireEvent(webView, "error", {
        nativeEvent: { statusCode: 403, url: [API_PREFIX_URL] }
      });
    });
    expect(mockReplace).toHaveBeenCalledTimes(1);
    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.CIE_ID_ERROR
    );
  });
  it("Should trigger an authentication error", () => {
    // @ts-expect-error partial mock return value
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: { uri: API_PREFIX_URL }
    });
    const { getByTestId, queryByTestId } = renderComponent();
    const idpScreen = queryByTestId("idp-successful-authentication");

    expect(idpScreen).toBeFalsy();
    const webView = getByTestId("cie-id-webview");
    act(() => {
      fireEvent(webView, "onShouldStartLoadWithRequest", {
        url: `${API_PREFIX_URL}/error.html?errorCode=generic`
      });
    });
    expect(mockDispatch).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith(
      loginFailure({ idp: "cieid", error: expect.any(Error) })
    );
    expect(mockNavigationDispatch).toHaveBeenCalledWith(
      authErrorReplaceAction({
        kind: "loginErrorPage",
        details: { errorCode: "generic" },
        reason: expect.any(String)
      })
    );
    expect(mockReplace).not.toHaveBeenCalled();
  });
  it("Should execute the login", () => {
    // @ts-expect-error partial mock return value
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: { uri: API_PREFIX_URL }
    });
    const { getByTestId, queryByTestId } = renderComponent();
    const idpScreen = queryByTestId("idp-successful-authentication");

    expect(idpScreen).toBeFalsy();
    const webView = getByTestId("cie-id-webview");
    act(() => {
      fireEvent(webView, "onShouldStartLoadWithRequest", {
        url: `${API_PREFIX_URL}/profile.html#token=my-token`
      });
    });
    expect(mockReplace).toHaveBeenCalledTimes(0);
    expect(mockDispatch).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith(
      loginSuccess({
        idp: "cieid",
        token: "my-token",
        isOneIdentityLogin: false
      })
    );
  });
  it("Shouldn't execute the login because of missing token", () => {
    // @ts-expect-error partial mock return value
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: { uri: API_PREFIX_URL }
    });
    const { getByTestId, queryByTestId } = renderComponent();
    const idpScreen = queryByTestId("idp-successful-authentication");

    expect(idpScreen).toBeFalsy();
    const webView = getByTestId("cie-id-webview");
    act(() => {
      fireEvent(webView, "onShouldStartLoadWithRequest", {
        url: `${API_PREFIX_URL}/profile.html?token=`
      });
    });
    expect(mockDispatch).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith(
      loginFailure({ idp: "cieid", error: expect.any(Error) })
    );
    expect(mockNavigationDispatch).toHaveBeenCalledWith(
      authErrorReplaceAction({
        kind: "loginErrorPage",
        details: {},
        reason: expect.any(String)
      })
    );
    expect(mockReplace).not.toHaveBeenCalled();
  });
  it("Should set authenticatedUrl if URL is whitelisted", () => {
    const url = "https://idserver.servizicie.interno.gov.it/profile";
    jest
      .spyOn(Linking, "addEventListener")
      .mockImplementation(
        (_: "url", handler: (event: { url: string }) => void) => {
          handler({ url: `iologincie:${url}` });
          return { remove: jest.fn() } as unknown as EmitterSubscription;
        }
      );

    const { getByTestId } = renderComponent();
    expect(getByTestId("cie-id-webview")).toBeTruthy();
  });

  it("Should handle generic CIEID error if no message is provided", () => {
    const url = "https://idserver.servizicie.interno.gov.it/cieiderror";

    jest
      .spyOn(Linking, "addEventListener")
      .mockImplementation(
        (_: "url", handler: (event: { url: string }) => void) => {
          handler({ url: `iologincie:${url}` });
          return { remove: jest.fn() } as unknown as EmitterSubscription;
        }
      );

    renderComponent();
    expect(mockNavigationDispatch).toHaveBeenCalledWith(
      authErrorReplaceAction({
        kind: "cieIdApp",
        details: {},
        reason: expect.any(String)
      })
    );
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("Should call navigateToCieIdAuthUrlError if URL is malformed", () => {
    const url = "not-a-valid-url";

    jest
      .spyOn(Linking, "addEventListener")
      .mockImplementation(
        (_: "url", handler: (event: { url: string }) => void) => {
          handler({ url: `iologincie:${url}` });
          return { remove: jest.fn() } as unknown as EmitterSubscription;
        }
      );

    renderComponent();

    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.CIE_ID_INCORRECT_URL,
      {
        url: "not-a-valid-url"
      }
    );
  });
});

const authErrorReplaceAction = (failure: LoginFailure) =>
  StackActions.replace(AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN, {
    failure,
    authMethod: "CIE_ID",
    authLevel: AUTH_LEVELS.L2
  });

function renderComponent() {
  const navigation = {
    replace: mockReplace,
    popTo: mockPopTo,
    dispatch: mockNavigationDispatch
  } as unknown as ComponentProps<typeof CieIdLoginScreen>["navigation"];
  return render(
    withStore(CieIdLoginScreen)({
      navigation,
      route: {
        key: AUTHENTICATION_ROUTES.CIE_ID_LOGIN,
        name: AUTHENTICATION_ROUTES.CIE_ID_LOGIN
      }
    })
  );
}
