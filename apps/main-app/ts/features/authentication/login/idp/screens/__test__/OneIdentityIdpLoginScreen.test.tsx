import { IdpData } from "@io-app/api-types/generated/definitions/content/IdpData";
import { fireEvent } from "@testing-library/react-native";
import { createStore } from "redux";

import { apiUrlPrefix } from "../../../../../../config";
import { applicationChangeState } from "../../../../../../store/actions/application";
import * as IOHooks from "../../../../../../store/hooks";
import { appReducer } from "../../../../../../store/reducers";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import * as useOneIdentityLoginSourceModule from "../../../../../lollipop/hooks/useOneIdentityLoginSource";
import { AUTHENTICATION_ROUTES } from "../../../../common/navigation/routes";
import { loginFailure, loginSuccess } from "../../../../common/store/actions";
import * as commonStoreSelector from "../../../../common/store/selectors";
import { AUTH_LEVELS } from "../../../../common/utils";
import { LoginFailure } from "../../../../common/utils/loginFailure";
import { OneIdentityIdpLoginScreen } from "../OneIdentityIdpLoginScreen";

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

describe("OneIdentityIdpLoginScreen", () => {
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
      .spyOn(commonStoreSelector, "loggedInAuthSelector")
      .mockReturnValue(undefined);
    jest
      .spyOn(commonStoreSelector, "loggedOutWithIdpAuthSelector")
      .mockReturnValue({
        kind: "LoggedOutWithIdp",
        idp: mockIdp,
        reason: "NOT_LOGGED_IN"
      });
  });

  it("should render the IdpSuccessfulAuthentication screen when logged in", () => {
    jest.spyOn(commonStoreSelector, "loggedInAuthSelector").mockReturnValue({
      kind: "LoggedInWithSessionInfo",
      idp: mockIdp,
      sessionInfo: {},
      sessionToken: "mock-session-token",
      _persist: {
        version: -1,
        rehydrated: true
      }
    });

    const { getByTestId } = renderComponent();

    expect(getByTestId("idp-successful-authentication")).toBeTruthy();
  });

  it("should render the loading screen when there is no loggedOutWithIdpAuth", () => {
    jest
      .spyOn(commonStoreSelector, "loggedOutWithIdpAuthSelector")
      .mockReturnValue(undefined);

    const { getByTestId } = renderComponent();

    expect(getByTestId("LoadingIndicator")).toBeTruthy();
  });

  it("should render the WebView when there is a loggedOutWithIdpAuth", () => {
    const { getByTestId } = renderComponent();

    expect(getByTestId("webview-idp-login-screen")).toBeTruthy();
  });

  it("should dispatch loginSuccess on a successful login URL", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onShouldStartLoadWithRequest", {
      url: "https://example.it/profile.html#token=session-token"
    });

    expect(mockDispatch).toHaveBeenCalledWith(
      loginSuccess({
        token: "session-token",
        idp: mockIdp.id as keyof IdpData,
        isOneIdentityLogin: true
      })
    );
  });

  it("should dispatch loginFailure and navigate to AuthErrorScreen on a failed login URL", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onShouldStartLoadWithRequest", {
      url: "https://example.it/error.html?errorCode=err-code"
    });

    expect(mockDispatch).toHaveBeenCalledWith(
      loginFailure({
        error: new Error(
          "login failure with code (err-code) and message (n/a)"
        ),
        idp: mockIdp.id as keyof IdpData
      })
    );

    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN,
      {
        authMethod: "SPID",
        authLevel: AUTH_LEVELS.L2,
        failure: {
          kind: "loginErrorPage",
          details: { errorCode: "err-code" },
          reason: "login failure with code (err-code) and message (n/a)"
        },
        idp: mockIdp.id
      }
    );
  });

  it("should navigate to AuthErrorScreen on a HTTP 403 error on the api URL prefix", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onHttpError", {
      nativeEvent: {
        url: `${apiUrlPrefix}/some-path`,
        statusCode: 403
      }
    });

    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN,
      {
        authMethod: "SPID",
        authLevel: AUTH_LEVELS.L2,
        failure: {
          kind: "webViewHttp",
          details: { statusCode: 403, url: `${apiUrlPrefix}/some-path` },
          reason: "WebView HTTP error 403 (description: undefined)"
        },
        idp: mockIdp.id
      }
    );
  });

  it("should not navigate to AuthErrorScreen on a HTTP 403 error outside the api URL prefix", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onHttpError", {
      nativeEvent: {
        url: "https://example.com/some-path",
        statusCode: 403
      }
    });

    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("should navigate to AuthErrorScreen on a HTTP error that isn't the ignored 403 case", () => {
    const { getByTestId } = renderComponent();
    const webview = getByTestId("webview-idp-login-screen");

    fireEvent(webview, "onHttpError", {
      nativeEvent: {
        url: `${apiUrlPrefix}/some-path`,
        statusCode: 500
      }
    });

    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN,
      {
        authMethod: "SPID",
        authLevel: AUTH_LEVELS.L2,
        failure: {
          kind: "webViewHttp",
          details: { statusCode: 500, url: `${apiUrlPrefix}/some-path` },
          reason: "WebView HTTP error 500 (description: undefined)"
        },
        idp: mockIdp.id
      }
    );
  });

  it("should track the reason and pass the failure to AuthErrorScreen when the login source fails", () => {
    renderComponent();
    const { onFailure } = jest.mocked(
      useOneIdentityLoginSourceModule.useOneIdentityLoginSource
    ).mock.calls[0][0];
    const failure: LoginFailure = {
      kind: "reserve",
      details: { url: "https://example.com/api/auth/v1/reserve" },
      reason: "Unexpected HTTP status 500"
    };

    onFailure(failure);

    expect(mockDispatch).toHaveBeenCalledWith(
      loginFailure({
        error: new Error("Unexpected HTTP status 500"),
        idp: mockIdp.id as keyof IdpData
      })
    );
    expect(mockReplace).toHaveBeenCalledWith(
      AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN,
      {
        authMethod: "SPID",
        authLevel: AUTH_LEVELS.L2,
        failure,
        idp: mockIdp.id
      }
    );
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
        authLevel: AUTH_LEVELS.L2,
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
    OneIdentityIdpLoginScreen,
    AUTHENTICATION_ROUTES.IDP_LOGIN,
    {},
    store
  );
};
