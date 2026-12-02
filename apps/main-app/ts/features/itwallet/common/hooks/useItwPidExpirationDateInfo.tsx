import {
  IOButton,
  IOMarkdownLite,
  ListItemInfo,
  VStack
} from "@io-app/design-system";
import I18n from "i18next";

import { useIOBottomSheetModal } from "../../../../utils/hooks/bottomSheet";
import { trackItwCredentialExpiringDateInfo } from "../../analytics";
import { ItwCredentialInfoDetails } from "../../analytics/utils/types";

export const useItwPidExpirationDateInfo = (
  screenType: ItwCredentialInfoDetails["credential_screen_type"]
) => {
  const { bottomSheet, dismiss, present } = useIOBottomSheetModal({
    title: I18n.t(
      "features.itWallet.presentation.itWalletId.expirationDateInfo.title"
    ),
    component: (
      <VStack space={24}>
        <IOMarkdownLite
          content={I18n.t(
            "features.itWallet.presentation.itWalletId.expirationDateInfo.content"
          )}
        />
        <IOButton
          fullWidth
          label={I18n.t(
            "features.itWallet.presentation.itWalletId.expirationDateInfo.primaryAction"
          )}
          onPress={() => dismiss()}
          variant="solid"
        />
      </VStack>
    )
  });

  const endElement: ListItemInfo["endElement"] = {
    type: "iconButton",
    componentProps: {
      accessibilityLabel: I18n.t(
        "features.itWallet.presentation.itWalletId.expirationDateInfo.accessibilityLabel"
      ),
      icon: "info",
      onPress: () => {
        trackItwCredentialExpiringDateInfo(screenType);
        present();
      }
    }
  };

  return { bottomSheet, endElement };
};
