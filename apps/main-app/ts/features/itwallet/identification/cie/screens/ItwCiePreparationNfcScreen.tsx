import { IOButton } from "@io-app/design-system";
import { NfcAntennaPosition } from "@io-app/expo-nfc-antenna-info";
import { useFocusEffect } from "@react-navigation/native";
import I18n from "i18next";
import { useCallback } from "react";
import { ImageSourcePropType } from "react-native";

import { GifImage } from "../../../../../components/GifImage";
import { ItwEidIssuanceMachineContext } from "../../../machine/eid/provider";
import {
  isL3FeaturesEnabledSelector,
  selectIdentification
} from "../../../machine/eid/selectors";
import { trackItwCiePinTutorialCie } from "../../analytics";
import { ItwCiePreparationScreenContent } from "../components/ItwCiePreparationScreenContent";
import { useCieInfoBottomSheet } from "../hooks/useCieInfoBottomSheet";
import { useCieNfcInfoBottomSheet } from "../hooks/useCieNfcInfoBottomSheet";
import { useNfcAntennaPosition } from "../hooks/useNfcAntennaPosition";

type PlacingInstructions = {
  animation: ImageSourcePropType;
  description: () => string;
  staticFrame: ImageSourcePropType;
};

const placingInstructions: Record<NfcAntennaPosition, PlacingInstructions> = {
  top: {
    animation: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_top_placing.gif"),
    staticFrame: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_top_static.png"),
    description: () =>
      I18n.t(
        "features.itWallet.identification.cie.prepare.nfc.placing.description.top"
      )
  },
  center: {
    animation: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_center_placing.gif"),
    staticFrame: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_center_static.png"),
    description: () =>
      I18n.t(
        "features.itWallet.identification.cie.prepare.nfc.placing.description.center"
      )
  },
  bottom: {
    animation: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_bottom_placing.gif"),
    staticFrame: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_bottom_static.png"),
    description: () =>
      I18n.t(
        "features.itWallet.identification.cie.prepare.nfc.placing.description.bottom"
      )
  },
  unknown: {
    animation: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_top_placing.gif"),
    staticFrame: require("../../../../../../img/features/itWallet/identification/itw_cie_nfc_top_static.png"),
    description: () =>
      I18n.t(
        "features.itWallet.identification.cie.prepare.nfc.placing.description.unknown"
      )
  }
};

export const ItwCiePreparationNfcScreen = () => {
  const machineRef = ItwEidIssuanceMachineContext.useActorRef();
  const isL3FeaturesEnabled = ItwEidIssuanceMachineContext.useSelector(
    isL3FeaturesEnabledSelector
  );
  const identification =
    ItwEidIssuanceMachineContext.useSelector(selectIdentification);

  const itw_flow = isL3FeaturesEnabled ? "L3" : "L2";

  useFocusEffect(
    useCallback(() => {
      trackItwCiePinTutorialCie({
        itw_flow,
        ITW_ID_method: identification?.mode
      });
    }, [itw_flow, identification])
  );

  const infoBottomSheet = useCieInfoBottomSheet({
    type: "card",
    showSecondaryAction: isL3FeaturesEnabled
  });
  const nfcInfoBottomSheet = useCieNfcInfoBottomSheet();
  // iOS has no antenna position, its NFC antenna is always at the top
  const antennaPosition = useNfcAntennaPosition() ?? "top";
  const instructions = placingInstructions[antennaPosition];

  return (
    <ItwCiePreparationScreenContent
      actions={{
        type: "SingleButton",
        primary: {
          label: I18n.t(`features.itWallet.identification.cie.prepare.nfc.cta`),
          onPress: () => machineRef.send({ type: "next" })
        }
      }}
      description={instructions.description()}
      imageComponent={
        <GifImage
          accessibilityIgnoresInvertColors
          // Restart playback when the antenna position resolves
          key={antennaPosition}
          pauseAccessibilityLabel={I18n.t(
            "features.itWallet.identification.cie.prepare.animation.pause"
          )}
          playAccessibilityLabel={I18n.t(
            "features.itWallet.identification.cie.prepare.animation.play"
          )}
          resizeMode="contain"
          source={instructions.animation}
          staticSource={instructions.staticFrame}
        />
      }
      title={I18n.t(
        "features.itWallet.identification.cie.prepare.nfc.placing.title"
      )}
    >
      <IOButton
        label={I18n.t(
          `features.itWallet.identification.cie.prepare.nfc.buttonLink`
        )}
        onPress={() => nfcInfoBottomSheet.present()}
        variant="link"
      />
      {infoBottomSheet.bottomSheet}
      {nfcInfoBottomSheet.bottomSheet}
    </ItwCiePreparationScreenContent>
  );
};
