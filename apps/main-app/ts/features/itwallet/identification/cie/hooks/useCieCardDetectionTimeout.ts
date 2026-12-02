import { CieManager } from "@pagopa/io-react-native-cie";
import { useActorRef, useSelector } from "@xstate/react";
import I18n from "i18next";
import { useCallback, useEffect, useRef } from "react";
import { Platform } from "react-native";

import { cardDetectionMachine, CieSearchHint } from "../machine/cardDetection";

const showIosHint = (hint: "reposition" | "wait") => {
  const progress = I18n.t("global.accessibility.cieReadingProgress", {
    percentage: 0
  });
  const message = I18n.t(
    hint === "wait"
      ? "features.itWallet.identification.cie.readingCard.ios.searching.wait"
      : "features.itWallet.identification.cie.readingCard.ios.searching.reposition"
  );
  CieManager.setCurrentAlertMessage(`${progress}\n${message}`);
};

/** Core NFC owns the sheet and session lifetime on iOS. */
export const stopAndroidReading = () => {
  if (Platform.OS === "android") {
    void CieManager.stopReading().catch(() => undefined);
  }
};

/**
 * Drives the search guidance shown while waiting for a CIE to be detected and
 * ends the native read when no card is found before the deadline.
 */
export const useCieCardDetectionTimeout = (onTimeout: () => void) => {
  const onTimeoutRef = useRef(onTimeout);
  useEffect(() => {
    // eslint-disable-next-line functional/immutable-data
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  const actorRef = useActorRef(
    cardDetectionMachine.provide({
      actions: {
        onHint: (_, { hint }) => {
          if (Platform.OS === "ios") {
            showIosHint(hint);
          }
        },
        onTimeout: () => {
          if (Platform.OS === "ios") {
            CieManager.setCurrentAlertMessage(
              I18n.t(
                "features.itWallet.identification.cie.failure.notDetected.status"
              )
            );
          } else {
            stopAndroidReading();
          }
          onTimeoutRef.current();
        }
      }
    })
  );

  const hint = useSelector(actorRef, (snapshot): CieSearchHint | undefined => {
    if (snapshot.matches({ Searching: "Wait" })) {
      return "wait";
    }
    if (snapshot.matches({ Searching: "Reposition" })) {
      return "reposition";
    }
    if (snapshot.matches("TimedOut")) {
      return "notDetected";
    }
    return undefined;
  });

  const start = useCallback(() => actorRef.send({ type: "start" }), [actorRef]);
  const stop = useCallback(() => actorRef.send({ type: "stop" }), [actorRef]);

  return { hint, start, stop };
};
