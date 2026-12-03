import { triggerHaptic } from "@io-app/design-system";
import cieManager, { Event as CEvent } from "@pagopa/react-native-cie";
import I18n from "i18next";
import { useCallback, useEffect, useState } from "react";
import { Platform } from "react-native";

import { useIODispatch, useIOStore } from "../../../../../store/hooks";
import { assistanceToolConfigSelector } from "../../../../../store/reducers/backendStatus/remoteConfig";
import { isScreenReaderEnabledSelector } from "../../../../../store/reducers/preferences";
import { isDevEnv } from "../../../../../utils/environment";
import { unknownToString } from "../../../../../utils/errors";
import {
  assistanceToolRemoteConfig,
  handleSendAssistanceLog
} from "../../../../../utils/supportAssistance";
import { cieLoginFlowSelector } from "../../../activeSessionLogin/store/selectors";
import {
  trackLoginCieCardReadingError,
  trackLoginCieCardReadingSuccess
} from "../../../common/analytics/cieAnalytics";
import {
  cieErrorMessagesMap,
  WAIT_TIMEOUT_NAVIGATION,
  WAIT_TIMEOUT_NAVIGATION_ACCESSIBILITY
} from "../../../common/utils/constants";
import {
  CieSdkEvent,
  LoginFailureOf
} from "../../../common/utils/loginFailure";
import { cieAuthenticationError } from "../store/actions";
import { cieEnvSelector } from "../store/selectors";
import { getCieIdpUrl } from "../utils/endpoints";

const CIE_ALERT_MESSAGES_CONFIG = Platform.select<
  Parameters<typeof cieManager.start>[0]
>({
  ios: {
    readingInstructions: I18n.t(
      "authentication.cie.card.iosAlert.readingInstructions"
    ),
    moreTags: I18n.t("authentication.cie.card.iosAlert.moreTags"),
    readingInProgress: I18n.t(
      "authentication.cie.card.iosAlert.readingInProgress"
    ),
    readingSuccess: I18n.t("authentication.cie.card.iosAlert.readingSuccess"),
    invalidCard: I18n.t("authentication.cie.card.iosAlert.invalidCard"),
    tagLost: I18n.t("authentication.cie.card.iosAlert.tagLost"),
    cardLocked: I18n.t("authentication.cie.card.iosAlert.cardLocked"),
    wrongPin1AttemptLeft: I18n.t(
      "authentication.cie.card.iosAlert.wrongPin1AttemptLeft"
    ),
    wrongPin2AttemptLeft: I18n.t(
      "authentication.cie.card.iosAlert.wrongPin2AttemptLeft"
    ),
    genericError: I18n.t("authentication.cie.card.iosAlert.genericError")
  },
  default: undefined
});

/** The SDK events that halt the reading, with a dedicated failure screen. */
const FAILURE_EVENTS = new Set<CieSdkEvent>([
  "AUTHENTICATION_ERROR",
  "CERTIFICATE_EXPIRED",
  "CERTIFICATE_REVOKED",
  "EXTENDED_APDU_NOT_SUPPORTED",
  "Function not supported",
  "ON_CARD_PIN_LOCKED",
  "ON_NO_INTERNET_CONNECTION",
  "ON_PIN_ERROR",
  "ON_TAG_DISCOVERED_NOT_CIE",
  "PIN Locked",
  "TAG_ERROR_NFC_NOT_SUPPORTED"
]);

/**
 * Decodes the URL returned by the CIE SDK, falling back to the raw value if
 * malformed.
 */
const safeDecodeURIComponent = (url: string): string => {
  try {
    return decodeURIComponent(url);
  } catch {
    return url;
  }
};

export type CieManagerState =
  /** The reading halted: a dedicated failure screen is shown. */
  | { failure: LoginFailureOf<"cieCard">; status: "failure" }
  | { status: "idle" }
  | { status: "reading" }
  /** A recoverable reading failure (tag lost, transmission, SDK error). */
  | { status: "reading-failure" }
  | { status: "success" };

type UseCieManager = (params: { onSuccess: (authUrl: string) => void }) => {
  /**
   * Starts the reading process for the CIE card by providing the user's PIN and
   * the authentication URL.
   */
  startReading: (pin: string, authUrl: string) => Promise<void>;
  /** The current state of the CIE manager. */
  state: CieManagerState;
};

export const useCieManager: UseCieManager = ({ onSuccess }) => {
  const dispatch = useIODispatch();
  const store = useIOStore();

  const loginFlow = cieLoginFlowSelector(store.getState());
  const assistanceToolConfig = assistanceToolConfigSelector(store.getState());
  const choosenTool = assistanceToolRemoteConfig(assistanceToolConfig);

  const [state, setState] = useState<CieManagerState>({ status: "idle" });

  const commonErrorHandling = useCallback(
    (
      reason: "GENERIC" | CEvent["event"],
      description: string | undefined,
      handler: () => void
    ) => {
      trackLoginCieCardReadingError(loginFlow);

      dispatch(
        cieAuthenticationError({
          reason,
          cieDescription: description ?? cieErrorMessagesMap[reason] ?? "",
          flow: loginFlow
        })
      );
      triggerHaptic("notificationError");
      handler();
    },
    [dispatch, loginFlow]
  );

  const handleError = useCallback(
    (errorMessage: string) => {
      handleSendAssistanceLog(choosenTool, errorMessage);

      commonErrorHandling("GENERIC", errorMessage, () =>
        setState({ status: "reading-failure" })
      );
    },
    [choosenTool, commonErrorHandling]
  );

  const handleEvent = useCallback(
    (event: CEvent) => {
      handleSendAssistanceLog(choosenTool, event.event);

      // Trigger a light haptic feedback and update the state to reflect
      // the start of the reading when the tag is discovered
      if (event.event === "ON_TAG_DISCOVERED") {
        setState({ status: "reading" });
        triggerHaptic("impactLight");
        return;
      }

      // Handle recoverable errors by allowing
      // the user to retry the reading process
      if (
        event.event === "ON_TAG_LOST" ||
        event.event === "Transmission Error"
      ) {
        commonErrorHandling(event.event, undefined, () =>
          setState({ status: "reading-failure" })
        );
        return;
      }

      // Halt the reading process and transition to a failure state.
      // This delegates the rendering to the specific Failure components.
      if (FAILURE_EVENTS.has(event.event)) {
        const failure: LoginFailureOf<"cieCard"> = {
          kind: "cieCard",
          details: { attemptsLeft: event.attemptsLeft, event: event.event },
          reason: `cie card failure (${event.event})`
        };
        commonErrorHandling(event.event, undefined, () =>
          setState({ failure, status: "failure" })
        );
        return;
      }
      // Any other/unknown event is ignored
    },
    [choosenTool, commonErrorHandling]
  );

  const handleSuccess = useCallback(
    (url: string) => {
      setState({ status: "success" });
      triggerHaptic("notificationSuccess");

      handleSendAssistanceLog(choosenTool, "authentication SUCCESS");
      trackLoginCieCardReadingSuccess(loginFlow);

      const isScreenReaderEnabled = isScreenReaderEnabledSelector(
        store.getState()
      );

      setTimeout(
        () => onSuccess(safeDecodeURIComponent(url)),
        isScreenReaderEnabled
          ? WAIT_TIMEOUT_NAVIGATION_ACCESSIBILITY
          : WAIT_TIMEOUT_NAVIGATION
      );
    },
    [choosenTool, loginFlow, onSuccess, store]
  );

  const startReading = useCallback(
    async (pin: string, authUrl: string) => {
      setState({ status: "idle" });

      cieManager.removeAllListeners();
      cieManager.onEvent(handleEvent);
      cieManager.onError(error => handleError(error.message));
      cieManager.onSuccess(handleSuccess);

      cieManager.enableLog(isDevEnv);
      // Set the IDP URL based on the environment (null falls back to PROD)
      const idpUrl = getCieIdpUrl(cieEnvSelector(store.getState()));
      cieManager.setCustomIdpUrl(idpUrl);
      cieManager.setAuthenticationUrl(authUrl);

      try {
        await cieManager.setPin(pin);
        await cieManager.start(CIE_ALERT_MESSAGES_CONFIG);
        await cieManager.startListeningNFC();
      } catch (e) {
        const errorMessage = unknownToString(e);
        handleError(errorMessage);
      }
    },
    [handleEvent, handleError, handleSuccess, store]
  );

  useEffect(
    () =>
      // Cleanup on unmount
      () => {
        void cieManager.stopListeningNFC().catch(() => {
          // Ignore errors on stop listening NFC
        });
        cieManager.removeAllListeners();
      },
    []
  );

  return {
    state,
    startReading
  };
};
