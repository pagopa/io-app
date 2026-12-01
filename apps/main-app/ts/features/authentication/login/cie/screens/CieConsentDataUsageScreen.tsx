/**
 * A screen to display, by a webview, the consent to send user sensitive data to
 * backend and proceed with the onboarding process
 */
import { Route, StackActions, useRoute } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import WebView from "react-native-webview";
import {
  WebViewErrorEvent,
  WebViewHttpErrorEvent,
  WebViewNavigation
} from "react-native-webview/lib/WebViewTypes";

import { useHeaderSecondLevel } from "../../../../../hooks/useHeaderSecondLevel";
import { useIONavigation } from "../../../../../navigation/params/AppParamsList";
import { useIODispatch } from "../../../../../store/hooks";
import { useOnFirstRender } from "../../../../../utils/hooks/useOnFirstRender";
import { useOnboardingAbortAlert } from "../../../../onboarding/hooks/useOnboardingAbortAlert";
import { LoaderComponent } from "../../../activeSessionLogin/shared/components/LoaderComponent";
import {
  trackLoginCieConsentDataUsageScreen,
  trackLoginCieDataSharingError
} from "../../../common/analytics/cieAnalytics";
import { AUTHENTICATION_ROUTES } from "../../../common/navigation/routes";
import { loginFailure, loginSuccess } from "../../../common/store/actions";
import {
  AUTH_LEVELS,
  onLoginUriChanged,
  originSchemasWhiteList
} from "../../../common/utils";
import {
  getWebViewFailure,
  LoginFailure,
  LoginFailureOf
} from "../../../common/utils/loginFailure";

export type CieConsentDataUsageScreenNavigationParams = {
  cieConsentUri: string;
  errorCodeDebugMode?: string;
};

const CieConsentDataUsageScreen = () => {
  const route =
    useRoute<
      Route<
        typeof AUTHENTICATION_ROUTES.CIE_CONSENT_DATA_USAGE,
        CieConsentDataUsageScreenNavigationParams
      >
    >();
  const { cieConsentUri } = route.params;
  const dispatch = useIODispatch();
  const [failure, setFailure] = useState<LoginFailure | undefined>();
  const [isLoginSuccess, setIsLoginSuccess] = useState<boolean | undefined>();
  const { showAlert } = useOnboardingAbortAlert();
  const navigation = useIONavigation();
  const loginSuccessDispatch = useCallback(
    (token: string) =>
      dispatch(loginSuccess({ token, idp: "cie", isOneIdentityLogin: false })),
    [dispatch]
  );

  const loginFailureDispatch = useCallback(
    (error: Error) => dispatch(loginFailure({ error, idp: "cie" })),
    [dispatch]
  );

  const navigateToLandingScreen = useCallback(() => {
    navigation.dispatch(StackActions.popTo(AUTHENTICATION_ROUTES.LANDING));
  }, [navigation]);

  const showAbortAlert = useCallback((): boolean => {
    // if the screen is in error state, skip the confirmation alert to go back at the landing screen
    if (failure) {
      navigateToLandingScreen();
      return true;
    }
    showAlert(navigateToLandingScreen);
    return true;
  }, [failure, navigateToLandingScreen, showAlert]);

  useHeaderSecondLevel({ title: "", goBack: showAbortAlert });

  const handleWebViewError = useCallback(
    (event: WebViewErrorEvent) => setFailure(getWebViewFailure(event)),
    []
  );

  const handleHttpError = useCallback(
    (event: WebViewHttpErrorEvent) => {
      loginFailureDispatch(
        new Error(
          `HTTP error ${event.nativeEvent.description} with Authorization uri`
        )
      );
    },
    [loginFailureDispatch]
  );

  const handleLoginSuccess = useCallback(
    (token: string) => {
      setIsLoginSuccess(true);
      setFailure(undefined);
      loginSuccessDispatch(token);
    },
    [loginSuccessDispatch]
  );

  const handleLoginFailure = useCallback(
    (failure: LoginFailureOf<"loginErrorPage">) => {
      const { errorCode, errorMessage } = failure.details;
      setFailure(failure);
      loginFailureDispatch(
        new Error(
          `login CIE failure with code ${errorCode || errorMessage || "n/a"}`
        )
      );
    },
    [loginFailureDispatch]
  );

  const handleShouldStartLoading = useCallback(
    (event: WebViewNavigation): boolean => {
      const isLoginUrlWithToken = onLoginUriChanged(
        handleLoginFailure,
        handleLoginSuccess,
        "cie"
      )(event);
      // URL can be loaded if it's not the login URL containing the session token - this avoids
      // making a (useless) GET request with the session in the URL
      return !isLoginUrlWithToken;
    },
    [handleLoginFailure, handleLoginSuccess]
  );

  // fix of https://github.com/pagopa/io-app/pull/5750/files#diff-89c251a9a9539e3470c6001c13917f0881272bfa692f61bdc4a6f191b0435fa3
  useOnFirstRender(() => {
    void trackLoginCieConsentDataUsageScreen();
  });

  useEffect(() => {
    if (
      failure?.kind === "loginErrorPage" &&
      failure.details.errorCode === "22"
    ) {
      trackLoginCieDataSharingError();
    }
  }, [failure]);

  useEffect(() => {
    if (failure) {
      navigation.dispatch(
        StackActions.replace(AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN, {
          failure,
          authMethod: "CIE",
          authLevel: AUTH_LEVELS.L3
        })
      );
    }
  }, [failure, navigation]);

  if (isLoginSuccess) {
    return <LoaderComponent />;
  }
  if (!failure) {
    return (
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <WebView
          androidCameraAccessDisabled={true}
          androidMicrophoneAccessDisabled={true}
          javaScriptEnabled={true}
          onError={handleWebViewError}
          onHttpError={handleHttpError}
          onShouldStartLoadWithRequest={handleShouldStartLoading}
          originWhitelist={originSchemasWhiteList}
          renderLoading={() => <LoaderComponent />}
          source={{ uri: decodeURIComponent(cieConsentUri) }}
          testID="webview-cie-test"
          textZoom={100}
        />
      </SafeAreaView>
    );
  }
  return null;
};

export default CieConsentDataUsageScreen;
