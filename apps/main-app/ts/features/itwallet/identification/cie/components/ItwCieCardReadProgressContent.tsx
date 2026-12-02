import { IOButtonProps } from "@io-app/design-system";
import { type NfcAntennaPosition } from "@io-app/expo-nfc-antenna-info";
import I18n from "i18next";
import { useEffect, useState } from "react";
import { Image, ImageSourcePropType, Platform, View } from "react-native";

import { GifImage } from "../../../../../components/GifImage";
import { ItwEidIssuanceMachineContext } from "../../../machine/eid/provider";
import {
  isL3FeaturesEnabledSelector,
  selectIdentification
} from "../../../machine/eid/selectors";
import {
  trackItWalletCardReadingClose,
  trackItWalletCieCardReadingSuccess
} from "../../analytics";
import { CieManagerState } from "../hooks/useCieManager";
import {
  KnownNfcAntennaPosition,
  useNfcAntennaPosition
} from "../hooks/useNfcAntennaPosition";
import { ItwCieCardReadContent } from "./ItwCieCardReadContent";

const ANIMATION_SIZE = 260;
const POSITION_CONFIRMATION_MS = 600;

type AnimationPhase = "reading" | "searching";

type AnimationSources = Record<AnimationPhase, ImageSourcePropType> & {
  staticFrame: ImageSourcePropType;
};

const animations: Record<KnownNfcAntennaPosition, AnimationSources> = {
  top: {
    searching: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_top_searching.gif"),
    reading: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_top_reading.gif"),
    staticFrame: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_top_static.png")
  },
  center: {
    searching: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_center_searching.gif"),
    reading: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_center_reading.gif"),
    staticFrame: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_center_static.png")
  },
  bottom: {
    searching: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_bottom_searching.gif"),
    reading: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_bottom_reading.gif"),
    staticFrame: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_bottom_static.png")
  }
};

const searchingSubtitles: Record<KnownNfcAntennaPosition, () => string> = {
  top: () =>
    I18n.t(
      "features.itWallet.identification.cie.readingCard.android.searching.subtitle.top"
    ),
  center: () =>
    I18n.t(
      "features.itWallet.identification.cie.readingCard.android.searching.subtitle.center"
    ),
  bottom: () =>
    I18n.t(
      "features.itWallet.identification.cie.readingCard.android.searching.subtitle.bottom"
    )
};

const positionGuides: Record<
  NfcAntennaPosition,
  {
    confirmed: ImageSourcePropType;
    image: ImageSourcePropType;
    subtitle: () => string;
  }
> = {
  top: {
    confirmed: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_top_guide_confirmed.png"),
    image: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_top_guide.png"),
    subtitle: () =>
      I18n.t(
        "features.itWallet.identification.cie.readingCard.android.reposition.subtitle.top"
      )
  },
  center: {
    confirmed: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_center_guide_confirmed.png"),
    image: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_center_guide.png"),
    subtitle: () =>
      I18n.t(
        "features.itWallet.identification.cie.readingCard.android.reposition.subtitle.center"
      )
  },
  bottom: {
    confirmed: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_bottom_guide_confirmed.png"),
    image: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_bottom_guide.png"),
    subtitle: () =>
      I18n.t(
        "features.itWallet.identification.cie.readingCard.android.reposition.subtitle.bottom"
      )
  },
  unknown: {
    confirmed: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_unknown_guide_confirmed.png"),
    image: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_unknown_guide.png"),
    subtitle: () =>
      I18n.t(
        "features.itWallet.identification.cie.readingCard.android.reposition.subtitle.unknown"
      )
  }
};

type CardReadAnimationProps = {
  phase: AnimationPhase;
  position?: KnownNfcAntennaPosition;
};

/** Renders the card read animation matching the device NFC antenna position */
const CardReadAnimation = ({ phase, position }: CardReadAnimationProps) => (
  <View style={{ width: ANIMATION_SIZE, height: ANIMATION_SIZE }}>
    {position && (
      <GifImage
        accessibilityIgnoresInvertColors
        // Remount to restart playback when the phase changes
        key={phase}
        // Keep guiding the user for as long as the reading takes
        maxDurationMs={Infinity}
        pauseAccessibilityLabel={I18n.t(
          "features.itWallet.identification.cie.prepare.animation.pause"
        )}
        playAccessibilityLabel={I18n.t(
          "features.itWallet.identification.cie.prepare.animation.play"
        )}
        resizeMode="contain"
        source={animations[position][phase]}
        staticSource={animations[position].staticFrame}
      />
    )}
  </View>
);

const getSearchContent = (
  hint: "confirmed" | "reposition" | "wait" | undefined,
  position: NfcAntennaPosition | undefined
) => {
  if (Platform.OS === "ios") {
    // On iOS the timed instructions are shown in the system NFC sheet.
    return {
      title: I18n.t(
        "features.itWallet.identification.cie.readingCard.ios.searching.title"
      )
    };
  }
  if (hint === "reposition" || hint === "confirmed") {
    const guide = positionGuides[position ?? "unknown"];
    return {
      title: I18n.t(
        "features.itWallet.identification.cie.readingCard.android.reposition.title"
      ),
      subtitle: guide.subtitle(),
      illustration: (
        <Image
          accessibilityIgnoresInvertColors
          accessible={false}
          resizeMode="contain"
          source={hint === "confirmed" ? guide.confirmed : guide.image}
        />
      )
    };
  }
  const antenna = position === "unknown" ? "top" : position;
  return {
    title: I18n.t(
      hint === "wait"
        ? "features.itWallet.identification.cie.readingCard.android.wait.title"
        : "features.itWallet.identification.cie.readingCard.android.searching.title"
    ),
    subtitle:
      hint === "wait"
        ? I18n.t(
            "features.itWallet.identification.cie.readingCard.android.wait.subtitle"
          )
        : antenna && searchingSubtitles[antenna](),
    illustration: <CardReadAnimation phase="searching" position={antenna} />
  };
};

type ItwCieCardReadProgressContentProps = Exclude<
  CieManagerState,
  { state: "failure" }
> & {
  /** Restarts the reading when the card was not detected in time. */
  onRetry: () => void;
};

/**
 * Renders the CIE read progress content based on the current progress and
 * platform
 */
export const ItwCieCardReadProgressContent = (
  props: ItwCieCardReadProgressContentProps
) => {
  const issuanceActor = ItwEidIssuanceMachineContext.useActorRef();
  const isL3 = ItwEidIssuanceMachineContext.useSelector(
    isL3FeaturesEnabledSelector
  );
  const identification =
    ItwEidIssuanceMachineContext.useSelector(selectIdentification);

  const position = useNfcAntennaPosition();
  const antennaPosition = position === "unknown" ? "top" : position;
  const hint = props.state === "idle" ? props.hint : undefined;
  const [showPositionGuide, setShowPositionGuide] = useState(false);

  // Keep the guide visible briefly after detection without delaying the native read.
  useEffect(() => {
    if (hint === "reposition" && Platform.OS === "android") {
      setShowPositionGuide(true);
    } else if (showPositionGuide) {
      const timer = setTimeout(
        () => setShowPositionGuide(false),
        POSITION_CONFIRMATION_MS
      );
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [hint, showPositionGuide]);

  const itw_flow = isL3 ? "L3" : "L2";

  // Track success
  useEffect(() => {
    if (props.state === "success") {
      trackItWalletCieCardReadingSuccess({
        itw_flow,
        ITW_ID_method: identification?.mode
      });
    }
  }, [props.state, itw_flow, identification?.mode]);

  const platform = Platform.select({
    ios: "ios" as const,
    default: "android" as const
  });

  const cancelAction: IOButtonProps = {
    variant: "link",
    label: I18n.t("global.buttons.cancel"),
    onPress: () => {
      // On Android, we need to track the manual close when the user taps on the close button
      // On iOS this event is tracked by the machine, which receives the CANCELLED_BY_USER event from the SDK
      Platform.select({
        android: () => {
          const progress = props.state === "reading" ? props.progress : 0;
          // progress is a number between 0 and 1, mixpanel needs a number between 0 and 100
          const percentage = Number((progress * 100).toFixed(0));
          return trackItWalletCardReadingClose({
            cie_reading_progress: percentage,
            itw_flow,
            ITW_ID_method: identification?.mode
          });
        }
      })?.();
      issuanceActor.send({ type: "close" });
    }
  };

  if (hint === "notDetected") {
    return (
      <CieCardReadContent
        hiddenProgressBar
        pictogram={Platform.select({
          ios: "empty",
          default: "nfcScanGreyAndroid"
        })}
        primaryAction={{
          label: I18n.t("global.buttons.retry"),
          onPress: props.onRetry
        }}
        secondaryAction={{
          label: I18n.t("global.buttons.close"),
          onPress: () => issuanceActor.send({ type: "close" })
        }}
        subtitle={I18n.t(
          "features.itWallet.identification.cie.failure.notDetected.subtitle"
        )}
        title={I18n.t(
          "features.itWallet.identification.cie.failure.notDetected.title"
        )}
      />
    );
  }

  const confirmingPosition = props.state === "reading" && showPositionGuide;
  if (props.state === "idle" || confirmingPosition) {
    return (
      <ItwCieCardReadContent
        {...getSearchContent(confirmingPosition ? "confirmed" : hint, position)}
        hiddenProgressBar
        secondaryAction={cancelAction}
      />
    );
  }

  switch (props.state) {
    case "reading": {
      return (
        <ItwCieCardReadContent
          hiddenProgressBar={platform === "ios"}
          illustration={
            <CardReadAnimation phase="reading" position={antennaPosition} />
          }
          progress={props.progress}
          secondaryAction={cancelAction}
          subtitle={
            platform === "android"
              ? I18n.t(
                  "features.itWallet.identification.cie.readingCard.android.inProgress.subtitle"
                )
              : undefined
          }
          title={I18n.t(
            platform === "ios"
              ? "features.itWallet.identification.cie.readingCard.ios.inProgress.title"
              : "features.itWallet.identification.cie.readingCard.android.inProgress.title"
          )}
        />
      );
    }
    case "success":
      return (
        <ItwCieCardReadContent
          pictogram="success"
          progress={1}
          title={I18n.t(
            platform === "ios"
              ? "features.itWallet.identification.cie.readingCard.ios.completed.title"
              : "features.itWallet.identification.cie.readingCard.android.completed.title"
          )}
        />
      );
  }
};
