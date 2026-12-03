import { openCieIdApp } from "@pagopa/io-react-native-cieid";
import { useCallback, useEffect, useState } from "react";
import { Linking } from "react-native";

import { useIOSelector } from "../../../../../store/hooks";
import { convertUnknownToError } from "../../../../../utils/errors";
import { isAndroid, isIos } from "../../../../../utils/platform";
import { oneIdentityAllowedCieOriginsSelector } from "../../../../authentication/common/store/selectors/remoteConfig";
import { isAllowedUrl } from "../../../../authentication/common/utils/cie";
import {
  CIE_ID_ERROR,
  CIE_ID_ERROR_MESSAGE,
  IO_LOGIN_CIE_SOURCE_APP,
  IO_LOGIN_CIE_URL_SCHEME
} from "../../../../authentication/login/cie/utils/cie";
import { selectItwCieIdEnvironment } from "../../../common/store/selectors/environment";
import { ItwEidIssuanceMachineContext } from "../../../machine/eid/provider";
import { CIEID_NOT_ALLOWED_URL_ERROR } from "../../cie/utils/constants";

type CieIdHookResult = {
  /**
   * The authentication url obtained after a successful identification through
   * CieID.
   */
  authUrl: string | undefined;
  /** Function that handles CieID related errors. */
  handleAuthenticationFailure: (error: unknown) => void;
  /** Whether the CieID app has been opened separately from IO (iOS only). */
  isAppLaunched: boolean;
  /** Function that starts the authentication with CieID. */
  startCieIdAppAuthentication: (url: string) => void;
};

const extractCieIdErrorFromUrl = (url: string) =>
  url.includes(CIE_ID_ERROR)
    ? (url.split(CIE_ID_ERROR_MESSAGE)[1] ?? "Unexpected error from CieID")
    : undefined;

/**
 * Hook that contains CieID related logic and handlers.
 *
 * @returns CieIdHookResult: {@link CieIdHookResult}
 */
export const useCieIdApp = (): CieIdHookResult => {
  const machineRef = ItwEidIssuanceMachineContext.useActorRef();
  const cieIdEnvironment = useIOSelector(selectItwCieIdEnvironment);
  const allowedCieOrigins = useIOSelector(oneIdentityAllowedCieOriginsSelector);
  const [authUrl, setAuthUrl] = useState<string | undefined>(undefined);
  const [isAppLaunched, setIsAppLaunched] = useState(false);

  const sendErrorToMachine = useCallback(
    (error: Error) => {
      machineRef.send({ type: "error", scope: "cieid-login", error });
    },
    [machineRef]
  );

  const handleAuthenticationFailure = useCallback(
    (error: unknown) => sendErrorToMachine(convertUnknownToError(error)),
    [sendErrorToMachine]
  );

  // Only URLs pointing to a trusted CIE identity server are loaded, as in the
  // login flow.
  const handleCieIdAuthUrl = useCallback(
    (url: string) => {
      if (!isAllowedUrl(url, allowedCieOrigins)) {
        return sendErrorToMachine(new Error(CIEID_NOT_ALLOWED_URL_ERROR));
      }
      setAuthUrl(url);
    },
    [allowedCieOrigins, sendErrorToMachine]
  );

  const startCieIdAppAuthentication = useCallback(
    (url: string) => {
      // Use the new CieID app-to-app flow on Android
      if (isAndroid) {
        openCieIdApp(
          url,
          result => {
            if (result.id === "URL") {
              handleCieIdAuthUrl(result.url);
            } else if (result.code === "CIEID_OPERATION_CANCEL") {
              machineRef.send({ type: "back" });
            } else {
              sendErrorToMachine(
                new Error(result.code, { cause: result.message })
              );
            }
          },
          cieIdEnvironment
        );
      }

      // Try to directly open the CieID app on iOS
      if (isIos) {
        Linking.openURL(`CIEID://${url}&sourceApp=${IO_LOGIN_CIE_SOURCE_APP}`)
          .then(() => setIsAppLaunched(true))
          .catch(handleAuthenticationFailure);
      }
    },
    [
      handleAuthenticationFailure,
      handleCieIdAuthUrl,
      sendErrorToMachine,
      machineRef,
      cieIdEnvironment
    ]
  );

  useEffect(() => {
    // Listen for a URL event to continue the flow. This is only needed on iOS,
    // as the CieID app is opened with the Linking module.
    const urlListenerSubscription = Linking.addEventListener(
      "url",
      ({ url }) => {
        if (!url.startsWith(IO_LOGIN_CIE_URL_SCHEME)) {
          return;
        }

        const [, continueUrl] = url.split(IO_LOGIN_CIE_URL_SCHEME);
        const cieIdError = extractCieIdErrorFromUrl(continueUrl);

        if (cieIdError) {
          return sendErrorToMachine(new Error(cieIdError));
        }

        setIsAppLaunched(false);
        handleCieIdAuthUrl(continueUrl);
      }
    );

    return () => urlListenerSubscription.remove();
  }, [handleCieIdAuthUrl, sendErrorToMachine]);

  return {
    authUrl,
    isAppLaunched,
    startCieIdAppAuthentication,
    handleAuthenticationFailure
  };
};
