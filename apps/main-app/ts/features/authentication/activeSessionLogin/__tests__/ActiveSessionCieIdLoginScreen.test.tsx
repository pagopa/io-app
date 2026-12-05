import { generate, PublicKey } from "@io-app/expo-crypto";
import { openCieIdApp } from "@pagopa/io-react-native-cieid";
import { StackActions } from "@react-navigation/native";
import { act, fireEvent } from "@testing-library/react-native";
import { EmitterSubscription, Linking, Platform } from "react-native";
import { createStore } from "redux";

import { applicationChangeState } from "../../../../store/actions/application";
import { appReducer } from "../../../../store/reducers";
import { renderScreenWithNavigationStoreContext } from "../../../../utils/testWrapper";
import * as loginHooks from "../../../lollipop/hooks/useLollipopLoginSource";
import { AUTHENTICATION_ROUTES } from "../../common/navigation/routes";
import { AUTH_LEVELS } from "../../common/utils";
import { LoginFailure } from "../../common/utils/loginFailure";
import ActiveSessionCieIdLoginScreen from "../screens/cieId/ActiveSessionCieIdLoginScreen";
import {
  activeSessionLoginFailure,
  activeSessionLoginSuccess,
  setFinishedActiveSessionLoginFlow
} from "../store/actions";

const API_PREFIX_URL = "http://example.com";

const mockReplace = jest.fn();
const mockNavigationDispatch = jest.fn();
const mockDispatch = jest.fn();
const mockPopToTop = jest.fn();

const mockUseHeaderSecondLevel = jest.fn();

jest.mock("@react-navigation/native", () => {
  const actualNav = jest.requireActual("@react-navigation/native");
  return {
    ...actualNav,
    useNavigation: () => ({
      addListener: jest.fn(),
      replace: mockReplace,
      dispatch: mockNavigationDispatch,
      popToTop: mockPopToTop
    })
  };
});

jest.mock("@pagopa/io-react-native-cieid", () => ({
  ...jest.requireActual("@pagopa/io-react-native-cieid"),
  openCieIdApp: jest.fn()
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

jest.mock("../../../../hooks/useHeaderSecondLevel", () => ({
  useHeaderSecondLevel: (...args: Array<any>) =>
    mockUseHeaderSecondLevel(...args)
}));

// The global mock of `generate` resolves `undefined`: a real key lets the
// login go on with the Lollipop headers.
beforeEach(() => {
  jest.mocked(generate).mockResolvedValue({ kty: "EC" } as PublicKey);
});

describe("ActiveSessionCieIdLoginScreen", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should navigate to incorrect url screen on invalid URL format", () => {
    jest
      .spyOn(Linking, "addEventListener")
      .mockImplementation(
        (_: "url", handler: (event: { url: string }) => void) => {
          handler({ url: `iologincie:invalid-url` });
          return { remove: jest.fn() } as unknown as EmitterSubscription;
        }
      );

    renderComponent();

    expect(mockReplace).toHaveBeenCalledWith(AUTHENTICATION_ROUTES.MAIN, {
      screen: AUTHENTICATION_ROUTES.CIE_ID_INCORRECT_URL,
      params: { url: "invalid-url" }
    });
  });

  it("should dispatch activeSessionLoginSuccess when token is present in URL", () => {
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      lollipopCheckStatus: { status: "none" },
      retryLollipopLogin: jest.fn(),
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: { uri: "https://example.com/login" }
    });

    const { getByTestId } = renderComponent();
    const webView = getByTestId("cie-id-webview");

    act(() => {
      fireEvent(webView, "onShouldStartLoadWithRequest", {
        url: `${API_PREFIX_URL}/profile.html#token=my-token`
      });
    });

    expect(mockDispatch).toHaveBeenCalledWith(
      activeSessionLoginSuccess("my-token")
    );
  });

  it("should dispatch activeSessionLoginFailure and navigate to AUTH_ERROR_SCREEN when error code is in URL", () => {
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      lollipopCheckStatus: { status: "none" },
      retryLollipopLogin: jest.fn(),
      shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(),
      webviewSource: { uri: "https://example.com/login" }
    });

    const { getByTestId } = renderComponent();
    const webView = getByTestId("cie-id-webview");

    act(() => {
      fireEvent(webView, "onShouldStartLoadWithRequest", {
        url: `${API_PREFIX_URL}/error.html?errorCode=invalid_cf`
      });
    });

    expect(mockDispatch).toHaveBeenCalledWith(activeSessionLoginFailure());
    expect(mockNavigationDispatch).toHaveBeenCalledWith(
      authErrorReplaceAction({
        kind: "loginErrorPage",
        details: { errorCode: "invalid_cf" },
        reason: expect.any(String)
      })
    );
    expect(mockReplace).not.toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.MAIN,
      expect.objectContaining({
        screen: AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN
      })
    );
  });

  it("should dispatch setFinishedActiveSessionLoginFlow on goBack", () => {
    renderComponent();

    const capturedProps = mockUseHeaderSecondLevel.mock.calls[0][0];
    expect(capturedProps).toHaveProperty("goBack");

    act(() => {
      capturedProps.goBack();
    });

    expect(mockDispatch).toHaveBeenCalledWith(
      setFinishedActiveSessionLoginFlow()
    );
    expect(mockPopToTop).toHaveBeenCalled();
  });

  it("should navigate to CIE_ID_ERROR when WebView error has no statusCode", () => {
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      webviewSource: { uri: API_PREFIX_URL },
      shouldBlockUrlNavigationWhileCheckingLollipop: () => false,
      lollipopCheckStatus: { status: "none" },
      retryLollipopLogin: jest.fn()
    });

    const { getByTestId } = renderComponent();
    const webView = getByTestId("cie-id-webview");

    act(() => {
      fireEvent(webView, "error", {
        nativeEvent: {} // no statusCode
      });
    });

    expect(mockReplace).toHaveBeenCalledWith(AUTHENTICATION_ROUTES.MAIN, {
      screen: AUTHENTICATION_ROUTES.CIE_ID_ERROR
    });
  });

  it("should navigate to CIE_ID_INCORRECT_URL if URL is not whitelisted", () => {
    const url = "https://evil.com/login";

    jest
      .spyOn(Linking, "addEventListener")
      .mockImplementation(
        (_: "url", handler: (event: { url: string }) => void) => {
          handler({ url: `iologincie:${url}` });
          return { remove: jest.fn() } as unknown as EmitterSubscription;
        }
      );

    renderComponent();

    expect(mockReplace).toHaveBeenCalledWith(AUTHENTICATION_ROUTES.MAIN, {
      screen: AUTHENTICATION_ROUTES.CIE_ID_INCORRECT_URL,
      params: { url }
    });
  });

  it("should call handleLoginFailure with message from cieid error URL", () => {
    const message = "Operazione_annullata_dall'utente";
    const url = `https://idserver.servizicie.interno.gov.it/cieiderror?cieid_error_message=${message}`;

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
        details: { errorMessage: message },
        reason: expect.any(String)
      })
    );
    expect(mockReplace).not.toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.MAIN,
      expect.objectContaining({
        screen: AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN
      })
    );
  });

  describe("on Android", () => {
    beforeEach(() => {
      jest.replaceProperty(Platform, "OS", "android");
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it.each([
      {
        name: "with its message as the cause",
        message: "NFC_TIMEOUT" as const,
        expectedReason:
          "CieID app failure with code (GENERIC_ERROR) caused by NFC_TIMEOUT"
      },
      {
        name: "without a cause when it has no message",
        message: undefined,
        expectedReason:
          "CieID app failure with code (GENERIC_ERROR) caused by n/a"
      }
    ])(
      "should call handleLoginFailure with the error code $name when openCieIdApp fails",
      ({ expectedReason, message }) => {
        jest.mocked(openCieIdApp).mockImplementationOnce((_url, callback) => {
          callback({
            id: "ERROR",
            code: "GENERIC_ERROR",
            userInfo: null,
            message
          });
        });
        jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
          lollipopCheckStatus: { status: "none" },
          retryLollipopLogin: jest.fn(),
          shouldBlockUrlNavigationWhileCheckingLollipop: jest
            .fn()
            .mockReturnValue(false),
          webviewSource: { uri: "https://example.com/login" }
        });

        const { getByTestId } = renderComponent();

        act(() => {
          fireEvent(
            getByTestId("cie-id-webview"),
            "onShouldStartLoadWithRequest",
            {
              url: "https://idserver.servizicie.interno.gov.it/idp/livello2"
            }
          );
        });

        expect(mockNavigationDispatch).toHaveBeenCalledWith(
          authErrorReplaceAction({
            kind: "cieIdApp",
            details: { errorCode: "GENERIC_ERROR", cause: message },
            reason: expectedReason
          })
        );
      }
    );
  });

  it("should block URL navigation if shouldBlockUrlNavigationWhileCheckingLollipop returns true", () => {
    const blocker = jest.fn().mockReturnValue(true);
    jest.spyOn(loginHooks, "useLollipopLoginSource").mockReturnValue({
      webviewSource: { uri: API_PREFIX_URL },
      shouldBlockUrlNavigationWhileCheckingLollipop: blocker,
      lollipopCheckStatus: { status: "none" },
      retryLollipopLogin: jest.fn()
    });

    const { getByTestId } = renderComponent();
    const webView = getByTestId("cie-id-webview");

    const result = webView.props.onShouldStartLoadWithRequest({
      url: `${API_PREFIX_URL}/anything`
    });

    expect(result).toBe(false);
  });
});

const authErrorReplaceAction = (failure: LoginFailure) =>
  StackActions.replace(AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN, {
    failure,
    authMethod: "CIE_ID",
    authLevel: AUTH_LEVELS.L2
  });

function renderComponent() {
  const globalState = appReducer(undefined, applicationChangeState("active"));
  const store = createStore(appReducer, globalState as any);

  return renderScreenWithNavigationStoreContext(
    ActiveSessionCieIdLoginScreen,
    AUTHENTICATION_ROUTES.CIE_ID_ACTIVE_SESSION_LOGIN,
    {},
    store
  );
}
