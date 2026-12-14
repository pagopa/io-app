import { Body, VStack } from "@io-app/design-system";
import I18n from "i18next";
import { useCallback, useState } from "react";
import { View } from "react-native";

import { renderActionButtons } from "../../../../components/ui/IOScrollView";
import { useOfflineToastGuard } from "../../../../hooks/useOfflineToastGuard";
import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import { useIOBottomSheetModal } from "../../../../utils/hooks/bottomSheet";
import { ITW_ROUTES } from "../../navigation/routes";

/**
 * Bottom sheet that asks the user to upgrade a credential to IT-Wallet.
 *
 * `present` takes the type of the credential to upgrade, so a single bottom
 * sheet can serve a whole list of credentials.
 */
export const useItwCredentialUpgradeBottomSheet = () => {
  const navigation = useIONavigation();
  const [credentialType, setCredentialType] = useState<string>();

  const handleCredentialUpgrade = useOfflineToastGuard((type: string) =>
    navigation.navigate(ITW_ROUTES.MAIN, {
      screen: ITW_ROUTES.ISSUANCE.CREDENTIAL_TRUST_ISSUER,
      params: {
        credentialType: type,
        isUpgrade: true
      }
    })
  );

  const upgradeModal = useIOBottomSheetModal({
    title: I18n.t("features.itWallet.modal.credentialUpgrade.title"),
    component: (
      <VStack space={24}>
        <Body>
          {I18n.t("features.itWallet.modal.credentialUpgrade.content")}
        </Body>
        <View>
          {renderActionButtons(
            {
              type: "TwoButtons",
              primary: {
                label: I18n.t(
                  "features.itWallet.modal.credentialUpgrade.primaryButton"
                ),
                onPress: () => {
                  upgradeModal.dismiss();
                  if (credentialType) {
                    handleCredentialUpgrade(credentialType);
                  }
                }
              },
              secondary: {
                label: I18n.t(
                  "features.itWallet.modal.credentialUpgrade.secondaryButton"
                ),
                onPress: () => {
                  upgradeModal.dismiss();
                  if (credentialType) {
                    navigation.navigate(ITW_ROUTES.MAIN, {
                      screen: ITW_ROUTES.PRESENTATION.CREDENTIAL_DETAIL,
                      params: { credentialType }
                    });
                  }
                }
              }
            },
            16
          )}
        </View>
      </VStack>
    )
  });

  const { present: presentModal } = upgradeModal;
  const present = useCallback(
    (type: string) => {
      setCredentialType(type);
      presentModal();
    },
    [presentModal]
  );

  return { present, bottomSheet: upgradeModal.bottomSheet };
};
