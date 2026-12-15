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
import { CieSearchHint } from "../machine/cardDetection";
import {
  WAIT_TIMEOUT_NAVIGATION,
  WAIT_TIMEOUT_NAVIGATION_ACCESSIBILITY
} from "../utils/constants";
import { cieUatEndpoint } from "../utils/endpoints";
import { getCieProgressAlertMessage } from "../utils/strings";
import {
  stopAndroidReading,
  useCieCardDetectionTimeout
} from "./useCieCardDetectionTimeout";

/**
 * Errors caused by the card moving away, which can be recovered by reading
 * again. On some Android devices a lost tag surfaces as a generic transceive
 * failure, hence GENERIC_ERROR.
 */
const RESUMABLE_ERRORS: ReadonlyArray<NfcError["name"]> = [
  "TAG_LOST",
  "APDU_ERROR",
  "GENERIC_ERROR"
];

export type CieManagerFailure =
  | CieError
  | NfcError
  | { name: "CARD_NOT_DETECTED" };

export type CieManagerState =
  | {
      failure: CieManagerFailure;
      origin?: string;
      progress?: number;
      state: "failure";
    }
  | { hint?: CieSearchHint; state: "idle" }
  | { progress: number; state: "reading" }
  | { state: "success" };

type ReadAttempt = {
  kind: "can" | "pin";
  read: () => Promise<void>;
};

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
  const activeAttempt = useRef<null | ReadAttempt>(null);
  const hasResumed = useRef(false);
  const pinVerificationPending = useRef(false);
  const pendingCanError = useRef<NfcError["name"] | undefined>(undefined);
  // iOS keeps the NFC sheet open after the timeout, so a card can still be read
  // until the session closes.
  const isCardNotDetected = useRef(false);

  const handleCardNotDetected = useCallback(() => {
    if (Platform.OS === "ios") {
      isCardNotDetected.current = true;
      return;
    }
    activeAttempt.current = null;
    setState({ state: "failure", failure: { name: "CARD_NOT_DETECTED" } });
  }, []);

  const cardDetection = useCieCardDetectionTimeout(handleCardNotDetected);
  const { resume: resumeCardDetection, stop: stopCardDetection } =
    cardDetection;

  const finishAttempt = useCallback(() => {
    stopCardDetection();
    activeAttempt.current = null;
    isCardNotDetected.current = false;
  }, [stopCardDetection]);

  const runAttempt = useCallback(
    async (attempt: ReadAttempt) => {
      try {
        await attempt.read();
      } catch (error) {
        if (activeAttempt.current === attempt) {
          const failure: CieManagerFailure = isCardNotDetected.current
            ? { name: "CARD_NOT_DETECTED" }
            : (error as CieManagerFailure);
          finishAttempt();
          setState({
            state: "failure",
            failure,
            origin: attempt.kind === "pin" ? "ITW_CIE_START_READING" : undefined
          });
        }
      }
    },
    [finishAttempt]
  );

  /** Silently restarts the reading after the card was lost. */
  const resumeAttempt = useCallback(
    async (attempt: ReadAttempt) => {
      hasResumed.current = true;
      setState({ state: "idle" });
      triggerHaptic("notificationWarning");
      if (Platform.OS === "ios") {
        CieManager.setAlertMessage(
          "readingInstructions",
          I18n.t(
            "features.itWallet.identification.cie.readingCard.ios.searching.lost"
          )
        );
      } else {
        await CieManager.stopReading().catch(() => undefined);
      }
      if (activeAttempt.current === attempt) {
        resumeCardDetection();
        await runAttempt(attempt);
      }
    },
    [resumeCardDetection, runAttempt]
  );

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
      const attempt = activeAttempt.current;
      if (!attempt) {
        return;
      }
      if (attempt.kind === "pin") {
        // Both SDKs emit VERIFY_PIN before sending it, and read the certificate
        // only after a successful PIN response.
        if (event.name === "VERIFY_PIN") {
          pinVerificationPending.current = true;
        } else if (
          event.name ===
          (Platform.OS === "android" ? "READ_FILE_SM" : "READ_CERTIFICATE")
        ) {
          pinVerificationPending.current = false;
        }
      }
      stopCardDetection();
      isCardNotDetected.current = false;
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
    [isScreenReaderEnabled, stopCardDetection]
  );

  /**
   * Handler for NFC errors emitted by the CieManager.
   *
   * @param error The NFC error occurred during the reading process
   */
  const onErrorListener = useCallback(
    (error: NfcError) => {
      const attempt = activeAttempt.current;
      if (!attempt) {
        return;
      }
      if (isCardNotDetected.current) {
        finishAttempt();
        setState({ state: "failure", failure: { name: "CARD_NOT_DETECTED" } });
        return;
      }
      if (
        !hasResumed.current &&
        !pinVerificationPending.current &&
        RESUMABLE_ERRORS.includes(error.name)
      ) {
        if (Platform.OS !== "android" || attempt.kind !== "can") {
          void resumeAttempt(attempt);
          return;
        }

        // The Android CAN bridge emits the NFC listener error and then the
        // completion callback's copy. Wait for both before restarting.
        if (pendingCanError.current === undefined) {
          pendingCanError.current = error.name;
          return;
        }
        if (pendingCanError.current === error.name) {
          void resumeAttempt(attempt);
          return;
        }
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
    [finishAttempt, resumeAttempt]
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

  const startAttempt = async (attempt: ReadAttempt) => {
    if (activeAttempt.current) {
      return;
    }
    setState({ state: "idle" });
    CieManager.setAlertMessage(
      "readingInstructions",
      getCieProgressAlertMessage(0, isScreenReaderEnabled)
    );
    activeAttempt.current = attempt;
    hasResumed.current = false;
    pinVerificationPending.current = false;
    pendingCanError.current = undefined;
    cardDetection.start();
    await runAttempt(attempt);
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
    startAttempt({
      kind: "pin",
      read: () => {
        CieManager.setCustomIdpUrl(useUat ? cieUatEndpoint : undefined);
        return CieManager.startReading(pin, serviceProviderUrl);
      }
    });

  /**
   * Starts the internal authentication and MRTD with PACE reading process with
   * the provided CAN and challenge to sign.
   *
   * @param can The CIE card CAN code.
   * @param challenge The challenge to be signed with PACE.
   */
  const startInternalAuthAndMRTDReading = (can: string, challenge: string) =>
    startAttempt({
      kind: "can",
      read: () =>
        CieManager.startInternalAuthAndMRTDReading(can, challenge, "base64")
    });

  return {
    state:
      state.state === "idle" ? { ...state, hint: cardDetection.hint } : state,
    startReading,
    startInternalAuthAndMRTDReading
  };
};
