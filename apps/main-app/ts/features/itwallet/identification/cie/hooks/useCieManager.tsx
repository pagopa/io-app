import { triggerHaptic } from "@io-app/design-system";
import {
  CieError,
  CieManager,
  InternalAuthAndMrtdResponse,
  NfcError,
  NfcEvent
} from "@pagopa/io-react-native-cie";
import I18n from "i18next";
import { useCallback, useEffect, useRef, useState } from "react";
import { Platform } from "react-native";

import { useIOSelector } from "../../../../../store/hooks";
import { isScreenReaderEnabledSelector } from "../../../../../store/reducers/preferences";
import {
  WAIT_TIMEOUT_NAVIGATION,
  WAIT_TIMEOUT_NAVIGATION_ACCESSIBILITY
} from "../utils/constants";
import { cieUatEndpoint } from "../utils/endpoints";
import { getCieProgressAlertMessage } from "../utils/strings";

export type CieManagerFailure =
  | CieError
  | NfcError
  | { name: "CARD_NOT_DETECTED" };

type SearchHint = "reposition" | "wait";

const SEARCH_HINT_DELAY_MS: Record<SearchHint, number> = {
  wait: 5000,
  reposition: 8000
};
const CARD_DETECTION_TIMEOUT_MS = 17000;

/** Core NFC owns the sheet and session lifetime on iOS. */
const stopAndroidReading = () => {
  if (Platform.OS === "android") {
    void CieManager.stopReading().catch(() => undefined);
  }
};

export type CieManagerState =
  | {
      failure: CieManagerFailure;
      origin?: string;
      progress?: number;
      state: "failure";
    }
  | { hint?: SearchHint; state: "idle" }
  | { progress: number; state: "reading" }
  | { state: "success" };

type UseCieManager = (params: {
  /**
   * Handler called upon successful internal authentication and MRTD with PACE
   * flow. Returned data is base64 encoded.
   */
  onInternalAuthAndMRTDWithPaceSuccess?: (
    data: InternalAuthAndMrtdResponse
  ) => void;
  /** Handler called upon successful CIE authentication flow. */
  onSuccess?: (authorizationUrl: string) => void;
  /** Wether to use UAT endpoints for CIE auth operations. */
  useUat?: boolean;
}) => {
  /**
   * Starts the internal authentication and MRTD with PACE reading process with
   * the provided CAN and challenge to sign.
   */
  startInternalAuthAndMRTDReading: (
    can: string,
    challenge: string
  ) => Promise<void>;
  /**
   * Starts the CIE reading process with the provided PIN and service provider
   * URL.
   */
  startReading: (pin: string, serviceProviderUrl: string) => Promise<void>;

  /** The current state of the CIE manager. */
  state: CieManagerState;
};

export const useCieManager: UseCieManager = ({
  onSuccess,
  onInternalAuthAndMRTDWithPaceSuccess,
  useUat
}) => {
  const isScreenReaderEnabled = useIOSelector(isScreenReaderEnabledSelector);
  const [state, setState] = useState<CieManagerState>({ state: "idle" });
  const activeAttempt = useRef<null | { cancelSearch: () => void }>(null);

  const finishAttempt = useCallback(() => {
    activeAttempt.current?.cancelSearch();
    activeAttempt.current = null;
  }, []);

  /**
   * Handles the completion of the CIE reading process. It sets the progress to
   * 1, triggers a success haptic feedback, and after a timeout, calls the
   * provided handler.
   */
  const completionHandler = useCallback(
    (handler: () => void) => {
      if (!activeAttempt.current) {
        return;
      }
      finishAttempt();
      // On Android we do not receive a final event with progress = 1
      // This mocks allows to have a consistent behavior across platforms
      setState({ state: "success" });

      // Trigger a success haptic feedback
      triggerHaptic("notificationSuccess");

      // Before proceeding to the next step, give some time to read the success message
      setTimeout(
        handler,
        isScreenReaderEnabled
          ? WAIT_TIMEOUT_NAVIGATION_ACCESSIBILITY // If screen reader is enabled, give more time to read the success message
          : WAIT_TIMEOUT_NAVIGATION
      );
    },
    [finishAttempt, isScreenReaderEnabled]
  );

  /**
   * Handler for NFC events emitted by the CieManager.
   *
   * @param event The NFC event containing the read progress
   */
  const onEventListener = useCallback(
    (event: NfcEvent) => {
      if (!activeAttempt.current) {
        return;
      }
      activeAttempt.current.cancelSearch();
      setState({ state: "reading", progress: event.progress });

      // Trigger a light haptic feedback on the start of the reading
      // when the tag is discovered
      if (event.name === "ON_TAG_DISCOVERED") {
        triggerHaptic("impactLight");
      }

      // Updates the status alert for the iOS NFC system dialog with the current reading progress.
      CieManager.setCurrentAlertMessage(
        getCieProgressAlertMessage(event.progress, isScreenReaderEnabled)
      );
    },
    [isScreenReaderEnabled]
  );

  /**
   * Handler for NFC errors emitted by the CieManager.
   *
   * @param error The NFC error occurred during the reading process
   */
  const onErrorListener = useCallback(
    (error: NfcError) => {
      if (!activeAttempt.current) {
        return;
      }
      finishAttempt();
      setState(prev => {
        // For the failure state we want to preserve the current progress
        const currentProgress = prev.state === "reading" ? prev.progress : 0;
        return {
          state: "failure",
          failure: error,
          progress: currentProgress,
          origin: "ITW_CIE_MANAGER"
        };
      });

      // Trigger a warning haptic feedback on TAG_LOST error
      // or an error haptic feedback for all the other errors
      triggerHaptic(
        error.name === "TAG_LOST" ? "notificationWarning" : "notificationError"
      );

      stopAndroidReading();
    },
    [finishAttempt]
  );

  /**
   * Sets up the CIE Manager alerts and event listeners for NFC events, errors,
   * and success.
   */
  useEffect(() => {
    CieManager.setAlertMessage(
      "readingInstructions",
      getCieProgressAlertMessage(0, isScreenReaderEnabled)
    );
    CieManager.setAlertMessage(
      "readingSuccess",
      I18n.t(
        "features.itWallet.identification.cie.readingCard.ios.completed.alert"
      )
    );

    const cleanup = [
      // Start listening for NFC events
      CieManager.addListener("onEvent", onEventListener),
      // Start listening for errors
      CieManager.addListener("onError", onErrorListener)
    ];

    if (onSuccess) {
      // eslint-disable-next-line functional/immutable-data
      cleanup.push(
        // Start listening for success
        CieManager.addListener("onSuccess", uri => {
          completionHandler(() => onSuccess(uri));
        })
      );
    }

    if (onInternalAuthAndMRTDWithPaceSuccess) {
      // eslint-disable-next-line functional/immutable-data
      cleanup.push(
        // Start listening for internal auth and MRTD with PACE success
        CieManager.addListener("onInternalAuthAndMRTDWithPaceSuccess", data => {
          completionHandler(() => onInternalAuthAndMRTDWithPaceSuccess(data));
        })
      );
    }

    return () => {
      // Remove the event listener on exit
      cleanup.forEach(remove => remove());
    };
  }, [
    completionHandler,
    isScreenReaderEnabled,
    onErrorListener,
    onEventListener,
    onInternalAuthAndMRTDWithPaceSuccess,
    onSuccess
  ]);

  useEffect(
    () => () => {
      finishAttempt();
      stopAndroidReading();
    },
    [finishAttempt]
  );

  const startAttempt = async (read: () => Promise<void>, origin?: string) => {
    if (activeAttempt.current) {
      return;
    }
    setState({ state: "idle" });

    const showHint = (hint: SearchHint) => {
      setState({ state: "idle", hint });
      if (Platform.OS === "ios") {
        const progress = I18n.t("global.accessibility.cieReadingProgress", {
          percentage: 0
        });
        const message = I18n.t(
          hint === "wait"
            ? "features.itWallet.identification.cie.readingCard.ios.searching.wait"
            : "features.itWallet.identification.cie.readingCard.ios.searching.reposition"
        );
        CieManager.setCurrentAlertMessage(`${progress}\n${message}`);
      }
    };

    const timers = [
      setTimeout(() => showHint("wait"), SEARCH_HINT_DELAY_MS.wait),
      setTimeout(() => showHint("reposition"), SEARCH_HINT_DELAY_MS.reposition),
      setTimeout(() => {
        finishAttempt();
        if (Platform.OS === "ios") {
          CieManager.setCurrentAlertMessage(
            I18n.t(
              "features.itWallet.identification.cie.failure.notDetected.status"
            )
          );
        } else {
          stopAndroidReading();
        }
        setState({ state: "failure", failure: { name: "CARD_NOT_DETECTED" } });
      }, CARD_DETECTION_TIMEOUT_MS)
    ];
    const attempt = { cancelSearch: () => timers.forEach(clearTimeout) };
    activeAttempt.current = attempt;
    try {
      await read();
    } catch (error) {
      if (activeAttempt.current === attempt) {
        finishAttempt();
        setState({
          state: "failure",
          failure: error as CieManagerFailure,
          origin
        });
      }
    }
  };

  /**
   * Starts the CIE reading process with the provided PIN and service provider
   * URL.
   *
   * @param pin The CIE card PIN code.
   * @param serviceProviderUrl The service provider URL for the CIE
   *   authentication flow.
   */
  const startReading = (pin: string, serviceProviderUrl: string) =>
    startAttempt(() => {
      CieManager.setCustomIdpUrl(useUat ? cieUatEndpoint : undefined);
      return CieManager.startReading(pin, serviceProviderUrl);
    }, "ITW_CIE_START_READING");

  /**
   * Starts the internal authentication and MRTD with PACE reading process with
   * the provided CAN and challenge to sign.
   *
   * @param can The CIE card CAN code.
   * @param challenge The challenge to be signed with PACE.
   */
  const startInternalAuthAndMRTDReading = (can: string, challenge: string) =>
    startAttempt(() =>
      CieManager.startInternalAuthAndMRTDReading(can, challenge, "base64")
    );

  return {
    state,
    startReading,
    startInternalAuthAndMRTDReading
  };
};
