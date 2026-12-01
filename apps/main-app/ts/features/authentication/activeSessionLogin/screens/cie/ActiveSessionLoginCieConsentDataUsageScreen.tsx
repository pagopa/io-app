/**
 * A screen to display, by a webview, the consent to send user sensitive data to
 * backend and proceed with the onboarding process
 */
import { Route, StackActions, useRoute } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import WebView from "react-native-webview";
import {
  WebViewErrorEvent,
  WebViewHttpErrorEvent,
  WebViewNavigation
} from "react-native-webview/lib/WebViewTypes";

import { useHeaderSecondLevel } from "../../../../../hooks/useHeaderSecondLevel";
import { useIONavigation } from "../../../../../navigation/params/AppParamsList";
import ROUTES from "../../../../../navigation/routes";
import { useIODispatch } from "../../../../../store/hooks";
import { useOnFirstRender } from "../../../../../utils/hooks/useOnFirstRender";
import { MESSAGES_ROUTES } from "../../../../messages/navigation/routes";
import { trackLoginFailure } from "../../../common/analytics";
import {
  trackLoginCieConsentDataUsageScreen,
  trackLoginCieDataSharingError
} from "../../../common/analytics/cieAnalytics";
import { AUTHENTICATION_ROUTES } from "../../../common/navigation/routes";
import {
  AUTH_LEVELS,
  onLoginUriChanged,
  originSchemasWhiteList
} from "../../../common/utils";
import { AUTH_ERRORS } from "../../../common/utils/authError";
import { ReauthLoginType } from "../../../common/utils/index";
import {
  getErrorCodeOrMessage,
  getWebViewFailure,
  LoginFailure
} from "../../../common/utils/loginFailure";
import { LoaderComponent } from "../../shared/components/LoaderComponent";
import { ACS_PATH } from "../../shared/utils";
import {
  activeSessionLoginFailure,
  activeSessionLoginSuccess,
  setFinishedActiveSessionLoginFlow
} from "../../store/actions";
import useActiveSessionLoginNavigation from "../../utils/useActiveSessionLoginNavigation";

export type ActiveSessionLoginCieConsentDataUsageScreenNavigationParams = {
  cieConsentUri: string;
  errorCodeDebugMode?: string;
  loginType: ReauthLoginType;
};

const ActiveSessionLoginCieConsentDataUsageScreen = () => {
  const route =
    useRoute<
      Route<
        typeof AUTHENTICATION_ROUTES.CIE_CONSENT_DATA_USAGE_ACTIVE_SESSION_LOGIN,
        ActiveSessionLoginCieConsentDataUsageScreenNavigationParams
      >
    >();
  const { cieConsentUri, loginType } = route.params;
  const acsUrl = `${cieConsentUri}${ACS_PATH}`;
  const dispatch = useIODispatch();
  const [hasError, setHasError] = useState<boolean>(false);
  const [isLoginSuccess, setIsLoginSuccess] = useState<boolean | undefined>();
  const navigation = useIONavigation();
  const { forceLogoutAndNavigateToLanding } = useActiveSessionLoginNavigation();

  useOnFirstRender(() => {
    void trackLoginCieConsentDataUsageScreen(loginType);
  });

  const navigateToErrorScreen = useCallback(
    (failure: LoginFailure) => {
      navigation.dispatch(
        StackActions.replace(AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN, {
          failure,
          authMethod: "CIE",
          authLevel: AUTH_LEVELS.L3
        })
      );
    },
    [navigation]
  );

  const navigateBack = () => {
    dispatch(setFinishedActiveSessionLoginFlow());
    navigation.popTo(ROUTES.MAIN, {
      screen: MESSAGES_ROUTES.MESSAGES_HOME
    });
  };

  useHeaderSecondLevel({
    title: "",
    goBack: navigateBack
  });

  const handleLoginSuccess = useCallback(
    (token: string) => {
      setIsLoginSuccess(true);
      setHasError(false);
      dispatch(activeSessionLoginSuccess(token));
    },
    [dispatch]
  );

  const handleLoginFailure = useCallback(
    (failure: LoginFailure) => {
      const { errorCode } =
        failure.kind === "loginErrorPage" ? failure.details : {};
      if (errorCode !== AUTH_ERRORS.ERROR_1004) {
        dispatch(activeSessionLoginFailure());
      }
      if (errorCode === "22") {
        trackLoginCieDataSharingError(loginType);
      }
      setHasError(true);
      navigateToErrorScreen(failure);
      trackLoginFailure({
        reason: `login CIE failure with code ${getErrorCodeOrMessage(failure) ?? "n/a"}`,
        idp: "cie",
        flow: loginType
      });
    },
    [dispatch, navigateToErrorScreen, loginType]
  );

  const handleLoadingError = useCallback(
    (error: WebViewErrorEvent | WebViewHttpErrorEvent): void => {
      // TODO: error tracking  https://pagopa.atlassian.net/browse/IOPID-2079
      const webViewHttpError = error as WebViewHttpErrorEvent;
      if (webViewHttpError.nativeEvent.statusCode) {
        const { statusCode, url } = webViewHttpError.nativeEvent;
        if (url.includes(acsUrl)) {
          forceLogoutAndNavigateToLanding();
        } else if (statusCode !== 403) {
          handleLoginFailure(getWebViewFailure(error));
        }
      } else {
        handleLoginFailure(getWebViewFailure(error));
      }
    },
    [acsUrl, forceLogoutAndNavigateToLanding, handleLoginFailure]
  );

  const handleShouldStartLoading = useCallback(
    (event: WebViewNavigation): boolean => {
      const isLoginUrlWithToken = onLoginUriChanged(
        handleLoginFailure,
        handleLoginSuccess,
        "cie",
        "reauth"
      )(event);
      // URL can be loaded if it's not the login URL containing the session token - this avoids
      // making a (useless) GET request with the session in the URL
      return !isLoginUrlWithToken;
    },
    [handleLoginFailure, handleLoginSuccess]
  );

  if (isLoginSuccess) {
    return <LoaderComponent />;
  }
  if (!hasError) {
    return (
      <SafeAreaView edges={["bottom"]} style={{ flex: 1 }}>
        <WebView
          androidCameraAccessDisabled={true}
          androidMicrophoneAccessDisabled={true}
          javaScriptEnabled={true}
          onError={handleLoadingError}
          onHttpError={handleLoadingError}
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

export default ActiveSessionLoginCieConsentDataUsageScreen;
