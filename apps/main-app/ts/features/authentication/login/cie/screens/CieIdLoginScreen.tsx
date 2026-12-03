import { openCieIdApp } from "@pagopa/io-react-native-cieid";
import { StackActions } from "@react-navigation/native";
import _isEqual from "lodash/isEqual";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Linking, Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { URL } from "react-native-url-polyfill";
import WebView, { type WebViewNavigation } from "react-native-webview";
import {
  WebViewErrorEvent,
  WebViewHttpErrorEvent
} from "react-native-webview/lib/WebViewTypes";

import {
  HeaderSecondLevelHookProps,
  useHeaderSecondLevel
} from "../../../../../hooks/useHeaderSecondLevel";
import { IOStackNavigationRouteProps } from "../../../../../navigation/params/AppParamsList";
import { useIODispatch, useIOSelector } from "../../../../../store/hooks";
import { getNativeRejectionCode } from "../../../../../utils/errors";
import { useLollipopLoginSource } from "../../../../lollipop/hooks/useLollipopLoginSource";
import { useOnboardingAbortAlert } from "../../../../onboarding/hooks/useOnboardingAbortAlert";
import { remoteApiLoginUrlPrefixSelector } from "../../../activeSessionLogin/store/selectors";
import { trackLoginSpidError } from "../../../common/analytics/spidAnalytics";
import { IdpSuccessfulAuthentication } from "../../../common/components/IdpSuccessfulAuthentication";
import { AuthenticationParamsList } from "../../../common/navigation/params/AuthenticationParamsList";
import { AUTHENTICATION_ROUTES } from "../../../common/navigation/routes";
import { loginFailure, loginSuccess } from "../../../common/store/actions";
import { loggedInAuthSelector } from "../../../common/store/selectors";
import {
  AUTH_LEVELS,
  onLoginUriChanged,
  originSchemasWhiteList
} from "../../../common/utils";
import {
  defaultUserAgent,
  WHITELISTED_DOMAINS
} from "../../../common/utils/cie";
import {
  getErrorCodeOrMessage,
  LoginFailure
} from "../../../common/utils/loginFailure";
import { IdpCIE_ID } from "../../hooks/useNavigateToLoginMethod";
import { LoadingOverlay } from "../shared/LoadingSpinnerOverlay";
import {
  cieEnvSelector,
  cieIDSelectedSecurityLevelSelector
} from "../store/selectors";
import { getCieIDLoginUri, isAuthenticationUrl } from "../utils";
import {
  CIE_ID_ERROR,
  CIE_ID_ERROR_MESSAGE,
  IO_LOGIN_CIE_SOURCE_APP,
  IO_LOGIN_CIE_URL_SCHEME
} from "../utils/cie";

type CieIdLoginScreenProps = IOStackNavigationRouteProps<
  AuthenticationParamsList,
  typeof AUTHENTICATION_ROUTES.CIE_ID_LOGIN
>;

const CieIdLoginScreen = ({ navigation }: CieIdLoginScreenProps) => {
  const dispatch = useIODispatch();
  const [authenticatedUrl, setAuthenticatedUrl] = useState<null | string>(null);
  const loggedInAuth = useIOSelector(loggedInAuthSelector, _isEqual);
  const apiLoginUrlPrefix = useIOSelector(remoteApiLoginUrlPrefixSelector);
  const cieEnv = useIOSelector(cieEnvSelector);
  // cieIDSelectedSecurityLevel is always set before this screen is reached
  // (navigateToCieIdLoginScreen dispatches it synchronously before navigating);
  // the fallback only satisfies the type, since the reducer marks it optional.
  // L2 matches navigateToCieIdLoginScreen's own default for the same value
  const spidLevel =
    useIOSelector(cieIDSelectedSecurityLevelSelector) ?? AUTH_LEVELS.L2;
  const loginUri = getCieIDLoginUri(spidLevel, cieEnv, apiLoginUrlPrefix);
  const [isLoadingWebView, setIsLoadingWebView] = useState(true);

  const navigateToCieIdAuthenticationError = useCallback(() => {
    navigation.replace(AUTHENTICATION_ROUTES.CIE_ID_ERROR);
  }, [navigation]);

  const navigateToCieIdAuthUrlError = useCallback(
    (url: string) => {
      navigation.replace(AUTHENTICATION_ROUTES.CIE_ID_INCORRECT_URL, {
        url
      });
    },
    [navigation]
  );

  const navigateToLandingScreen = useCallback(() => {
    navigation.popTo(AUTHENTICATION_ROUTES.LANDING);
  }, [navigation]);

  const checkIfUrlIsWhitelisted = useCallback(
    (url: string) => {
      // Checks if the URL starts with one of the valid URLs

      try {
        const { origin } = new URL(url);
        const isDomainValid = WHITELISTED_DOMAINS.includes(origin);

        if (isDomainValid) {
          // Set the URL as valid
          setAuthenticatedUrl(url);
        } else {
          // Redirects the user to the error screen
          navigateToCieIdAuthUrlError(url);
        }
      } catch {
        // Redirects the user to the error screen
        navigateToCieIdAuthUrlError(url);
      }
    },
    [navigateToCieIdAuthUrlError]
  );

  const { shouldBlockUrlNavigationWhileCheckingLollipop, webviewSource } =
    useLollipopLoginSource(navigateToCieIdAuthenticationError, loginUri);

  const handleLoginFailure = useCallback(
    (failure: LoginFailure) => {
      const errorCodeOrMessage = getErrorCodeOrMessage(failure);
      const { errorMessage } =
        failure.kind === "loginErrorPage" ? failure.details : {};
      // TODO: move the error tracking in the `AuthErrorScreen`
      trackLoginSpidError(errorCodeOrMessage, {
        idp: IdpCIE_ID.id,
        ...(errorMessage ? { "error message": errorMessage } : {}),
        flow: "auth"
      });
      dispatch(
        loginFailure({
          error: new Error(
            `login failure with code ${errorCodeOrMessage ?? "n/a"}`
          ),
          idp: "cieid"
        })
      );
      // `replace` drops the failed login screen, so retrying mounts a new
      // one, with a new Lollipop key, instead of popping back to it.
      // Dispatched as an action because `navigation` is typed on the root
      // params list.
      navigation.dispatch(
        StackActions.replace(AUTHENTICATION_ROUTES.AUTH_ERROR_SCREEN, {
          failure,
          authMethod: "CIE_ID",
          authLevel: AUTH_LEVELS.L2
        })
      );
    },
    [dispatch, navigation]
  );

  useEffect(() => {
    // https://reactnative.dev/docs/linking#open-links-and-deep-links-universal-links
    const urlListenerSubscription = Linking.addEventListener(
      "url",
      ({ url }) => {
        // if the url is of this format: iologincie:https://idserver.servizicie.interno.gov.it/idp/login/livello2mobile?value=e1s2
        // extract the part after iologincie: and dispatch the action to handle the login
        if (url.startsWith(IO_LOGIN_CIE_URL_SCHEME)) {
          const [, continueUrl] = url.split(IO_LOGIN_CIE_URL_SCHEME);

          if (continueUrl) {
            // https://idserver.servizicie.interno.gov.it/cieiderror?cieid_error_message=Operazione_annullata_dall'utente
            // We check if the continueUrl is an error
            if (continueUrl.indexOf(CIE_ID_ERROR) !== -1) {
              if (continueUrl.indexOf(CIE_ID_ERROR_MESSAGE) !== -1) {
                // And we extract the error message and show it in an alert
                const [, errorMessage] =
                  continueUrl.split(CIE_ID_ERROR_MESSAGE);
                handleLoginFailure({
                  kind: "cieIdApp",
                  details: { errorMessage },
                  reason: `CieID app failure with message (${errorMessage || "n/a"})`
                });
              } else {
                handleLoginFailure({
                  kind: "cieIdApp",
                  details: {},
                  reason: "CieID app failure"
                });
              }
            } else {
              checkIfUrlIsWhitelisted(continueUrl);
            }
          }
        }
      }
    );

    return () => urlListenerSubscription.remove();
  }, [handleLoginFailure, checkIfUrlIsWhitelisted]);

  const handleLoginSuccess = useCallback(
    (token: string) => {
      dispatch(
        loginSuccess({ token, idp: "cieid", isOneIdentityLogin: false })
      );
    },
    [dispatch]
  );

  const handleOpenCieIdApp = useCallback(
    (url: string) => {
      if (Platform.OS === "ios") {
        // TODO: error tracking opening url https://pagopa.atlassian.net/browse/IOPID-2079
        const cieIdAppUrl = `CIEID://${url}&sourceApp=${IO_LOGIN_CIE_SOURCE_APP}`;
        Linking.openURL(cieIdAppUrl).catch((error: unknown) => {
          const code = getNativeRejectionCode(error);
          handleLoginFailure({
            kind: "idpAppNotOpened",
            details: { code, url: cieIdAppUrl },
            reason: `idp app not opened with code (${code || "n/a"})`
          });
        });
      } else {
        openCieIdApp(
          url,
          result => {
            if (result.id === "ERROR") {
              handleLoginFailure({
                kind: "cieIdApp",
                details: { errorCode: result.code },
                reason: `CieID app failure with code (${result.code})`
              });
            } else {
              checkIfUrlIsWhitelisted(result.url);
            }
          },
          cieEnv
        );
      }
    },
    [handleLoginFailure, cieEnv, checkIfUrlIsWhitelisted]
  );

  const handleOnShouldStartLoadWithRequest = (
    event: WebViewNavigation
  ): boolean => {
    const url = event.url;

    if (shouldBlockUrlNavigationWhileCheckingLollipop(url)) {
      return false;
    }

    if (isAuthenticationUrl(url)) {
      handleOpenCieIdApp(url);

      return false;
    }

    const isLoginUrlWithToken = onLoginUriChanged(
      handleLoginFailure,
      handleLoginSuccess,
      "cieid"
    )(event);
    // URL can be loaded if it's not the login URL containing the session token - this avoids
    // making a (useless) GET request with the session in the URL
    return !isLoginUrlWithToken;
  };

  const handleLoadingError = useCallback(
    (error: WebViewErrorEvent | WebViewHttpErrorEvent): void => {
      // TODO: error tracking  https://pagopa.atlassian.net/browse/IOPID-2079
      const webViewHttpError = error as WebViewHttpErrorEvent;
      if (webViewHttpError.nativeEvent.statusCode) {
        const { statusCode, url } = webViewHttpError.nativeEvent;
        if (url.includes(apiLoginUrlPrefix) || statusCode !== 403) {
          navigateToCieIdAuthenticationError();
        }
      } else {
        navigateToCieIdAuthenticationError();
      }
    },
    [apiLoginUrlPrefix, navigateToCieIdAuthenticationError]
  );

  const { showAlert } = useOnboardingAbortAlert();

  const headerProps: HeaderSecondLevelHookProps = useMemo(() => {
    if (webviewSource && !isLoadingWebView) {
      return { title: "", goBack: () => showAlert(navigateToLandingScreen) };
    }
    return {
      title: "",
      canGoBack: false
    };
  }, [isLoadingWebView, navigateToLandingScreen, showAlert, webviewSource]);

  useHeaderSecondLevel(headerProps);

  if (loggedInAuth) {
    return <IdpSuccessfulAuthentication />;
  }

  return (
    <SafeAreaView edges={["bottom"]} style={styles.container}>
      {(webviewSource || authenticatedUrl) && (
        <WebView
          javaScriptEnabled={true}
          onError={handleLoadingError}
          onHttpError={handleLoadingError}
          onLoadEnd={() => setIsLoadingWebView(false)}
          onShouldStartLoadWithRequest={handleOnShouldStartLoadWithRequest}
          originWhitelist={originSchemasWhiteList}
          renderLoading={() => (
            <LoadingOverlay onCancel={navigateToCieIdAuthenticationError} />
          )}
          source={authenticatedUrl ? { uri: authenticatedUrl } : webviewSource}
          startInLoadingState={true}
          testID="cie-id-webview"
          userAgent={defaultUserAgent}
        />
      )}
      {!webviewSource && (
        <LoadingOverlay onCancel={navigateToCieIdAuthenticationError} />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    marginHorizontal: 16
  }
});

export default CieIdLoginScreen;
