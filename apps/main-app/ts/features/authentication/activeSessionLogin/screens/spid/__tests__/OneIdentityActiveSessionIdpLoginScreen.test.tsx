import { fireEvent } from "@testing-library/react-native";
import { createStore } from "redux";

import { apiUrlPrefix } from "../../../../../../config";
import { applicationChangeState } from "../../../../../../store/actions/application";
import * as IOHooks from "../../../../../../store/hooks";
import { appReducer } from "../../../../../../store/reducers";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import * as useOneIdentityLoginSourceModule from "../../../../../lollipop/hooks/useOneIdentityLoginSource";
import { trackLoginFailure } from "../../../../common/analytics";
import { AUTHENTICATION_ROUTES } from "../../../../common/navigation/routes";
import { AUTH_LEVELS, AuthLevel } from "../../../../common/utils";
import { AUTH_ERRORS } from "../../../../common/utils/authError";
import {
  activeSessionLoginFailure,
  activeSessionLoginSuccess
} from "../../../store/actions";
import * as activeSessionSelectors from "../../../store/selectors";
import * as useActiveSessionLoginNavigationModule from "../../../utils/useActiveSessionLoginNavigation";
import { OneIdentityActiveSessionIdpLoginScreen } from "../OneIdentityActiveSessionIdpLoginScreen";

jest.mock("react-native-webview", () => {
  const { forwardRef } = jest.requireActual("react");
  const { View } = jest.requireActual("react-native");
  return {
    WebView: forwardRef((props: object, ref: unknown) => (
      <View ref={ref as never} {...props} />
    ))
  };
});

const mockReplace = jest.fn();
jest.mock("@react-navigation/native", () => {
  const actualNav = jest.requireActual("@react-navigation/native");
  return {
    ...actualNav,
    useNavigation: () => ({
      addListener: jest.fn(),
      replace: mockReplace
    })
  };
});

jest.mock("../../../../../../hooks/useHeaderSecondLevel", () => ({
  useHeaderSecondLevel: jest.fn()
}));

jest.mock("../../../../common/analytics", () => ({
  trackLoginFailure: jest.fn(),
  trackSessionTokenSource: jest.fn(),
  trackSessionTokenFragmentFailure: jest.fn()
}));

jest.mock("../../../../common/analytics/spidAnalytics", () => ({
  trackLoginSpidError: jest.fn()
}));

const mockIdp = {
  id: "testidp1",
  name: "testidp1",
  logo: { light: { uri: "" } },
  profileUrl: ""
};

const MOCK_AUTH_LEVEL_L2: AuthLevel = AUTH_LEVELS.L2;
const MOCK_VALID_CALLBACK_URL = `${apiUrlPrefix}/api/auth/v1/callback`;

const mockForceLogoutAndNavigateToLanding = jest.fn();

describe("OneIdentityActiveSessionIdpLoginScreen", () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    jest.spyOn(IOHooks, "useIODispatch").mockReturnValue(mockDispatch);

    jest
      .spyOn(useOneIdentityLoginSourceModule, "useOneIdentityLoginSource")
      .mockReturnValue({
        loginSourceState: {
          status: "one-identity-authorize",
          webviewSource: { uri: "https://example.com/authorize" }
        },
        generateLoginSource: jest.fn(),
        shouldBlockUrlNavigationWhileCheckingLollipop: jest.fn(() => false)
      });

    jest
      .spyOn(activeSessionSelectors, "idpSelectedActiveSessionLoginSelector")
      .mockReturnValue(mockIdp as any);

    jest
      .spyOn(activeSessionSelectors, "activeSessionUserLoggedSelector")
      .mockReturnValue(false);

    jest
      .spyOn(useActiveSessionLoginNavigationModule, "default")
      .mockReturnValue({
        navigateToAuthenticationScreen: jest.fn(),
        navigateToCieCardReaderScreen: jest.fn(),
        navigateToCieConsentDataUsage: jest.fn(),
        forceLogoutAndNavigateToLanding: mockForceLogoutAndNavigateToLanding
      });
  });

  it("should render the loading screen when there is no idpSelected", () => {
    jest
      .spyOn(activeSessionSelectors, "idpSelectedActiveSessionLoginSelector")
      .mockReturnValue(undefined);

    const { getByTestId } = renderComponent();

    expect(getByTestId("LoadingIndicator")).toBeTruthy();
  });

  it("should render the WebView when there is an idpSelected", () => {
    const { getByTestId } = renderComponent();

    expect(getByTestId("webview-idp-login-screen")).toBeTruthy();
  });

  it("should dispatch activeSessionLoginSuccess on a successful login URL", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onShouldStartLoadWithRequest", {
      url: "https://example.com/profile.html#token=session-token"
    });

    expect(mockDispatch).toHaveBeenCalledWith(
      activeSessionLoginSuccess("session-token")
    );
  });

  it("should dispatch activeSessionLoginFailure and navigate to AuthErrorScreen on a failed login URL", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onShouldStartLoadWithRequest", {
      url: "https://example.com/error.html?errorCode=err-code"
    });

    expect(mockDispatch).toHaveBeenCalledWith(activeSessionLoginFailure());
    expect(trackLoginFailure).toHaveBeenCalledWith({
      reason: "login failure with code (err-code) and message (N/A)",
      idp: mockIdp.id,
      flow: "reauth"
    });

    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN,
      {
        authMethod: "SPID",
        authLevel: MOCK_AUTH_LEVEL_L2,
        failure: {
          kind: "loginErrorPage",
          details: { errorCode: "err-code" },
          reason: "login failure with code (err-code) and message (N/A)"
        },
        idp: mockIdp.id
      }
    );
  });

  it("should not dispatch activeSessionLoginFailure but still navigate to AuthErrorScreen when the failed login URL is the ERROR_1004 case", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onShouldStartLoadWithRequest", {
      url: `https://example.com/error.html?errorCode=${AUTH_ERRORS.ERROR_1004}`
    });

    expect(mockDispatch).not.toHaveBeenCalledWith(activeSessionLoginFailure());

    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN,
      {
        authMethod: "SPID",
        authLevel: MOCK_AUTH_LEVEL_L2,
        failure: {
          kind: "loginErrorPage",
          details: { errorCode: AUTH_ERRORS.ERROR_1004 },
          reason: "login failure with code (1004) and message (N/A)"
        },
        idp: mockIdp.id
      }
    );
  });

  it("should force logout and navigate to landing on a HTTP error on the callback URL", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onHttpError", {
      nativeEvent: { url: MOCK_VALID_CALLBACK_URL, statusCode: 500 }
    });

    expect(mockForceLogoutAndNavigateToLanding).toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("should navigate to AuthErrorScreen (not force logout) on a HTTP error on a URL that only contains the callback path as a substring", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onHttpError", {
      nativeEvent: {
        url: `${MOCK_VALID_CALLBACK_URL}/extra-path`,
        statusCode: 500
      }
    });

    expect(mockForceLogoutAndNavigateToLanding).not.toHaveBeenCalled();
    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN,
      {
        authMethod: "SPID",
        authLevel: MOCK_AUTH_LEVEL_L2,
        failure: {
          kind: "webViewHttp",
          details: {
            statusCode: 500,
            url: `${MOCK_VALID_CALLBACK_URL}/extra-path`
          },
          reason: "WebView HTTP error 500 (description: undefined)"
        },
        idp: mockIdp.id
      }
    );
  });

  it("should not navigate to AuthErrorScreen on a HTTP 403 error on a non-callback URL", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onHttpError", {
      nativeEvent: { url: "https://example.com/some-path", statusCode: 403 }
    });

    expect(mockReplace).not.toHaveBeenCalled();
    expect(mockForceLogoutAndNavigateToLanding).not.toHaveBeenCalled();
  });

  it("should navigate to AuthErrorScreen on a HTTP error that isn't 403 nor on the callback URL", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onHttpError", {
      nativeEvent: { url: "https://example.com/some-path", statusCode: 500 }
    });

    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN,
      {
        authMethod: "SPID",
        authLevel: MOCK_AUTH_LEVEL_L2,
        failure: {
          kind: "webViewHttp",
          details: { statusCode: 500, url: "https://example.com/some-path" },
          reason: "WebView HTTP error 500 (description: undefined)"
        },
        idp: mockIdp.id
      }
    );
    expect(mockForceLogoutAndNavigateToLanding).not.toHaveBeenCalled();
  });

  it("should navigate to AuthErrorScreen on a generic WebView error", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onError", {
      nativeEvent: {
        url: "https://example.com/authorize",
        code: -2,
        description: "net::ERR_INTERNET_DISCONNECTED"
      }
    });

    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN,
      {
        authMethod: "SPID",
        authLevel: MOCK_AUTH_LEVEL_L2,
        failure: {
          kind: "webViewNative",
          details: {
            code: -2,
            description: "net::ERR_INTERNET_DISCONNECTED",
            url: "https://example.com/authorize"
          },
          reason: "WebView error -2 (domain: undefined)"
        },
        idp: mockIdp.id
      }
    );
  });
});

const renderComponent = () => {
  const initialState = appReducer(undefined, applicationChangeState("active"));
  const store = createStore(appReducer, initialState as any);

  return renderScreenWithNavigationStoreContext(
    OneIdentityActiveSessionIdpLoginScreen,
    AUTHENTICATION_ROUTES.IDP_LOGIN_ACTIVE_SESSION_LOGIN,
    {},
    store
  );
};
