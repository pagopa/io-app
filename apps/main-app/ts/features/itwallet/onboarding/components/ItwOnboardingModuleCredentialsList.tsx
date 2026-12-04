import { RouteProp, useRoute } from "@react-navigation/native";
import { useCallback } from "react";

import { useOfflineToastGuard } from "../../../../hooks/useOfflineToastGuard";
import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import { useIOSelector } from "../../../../store/hooks";
import { trackItwWalletSelectItem } from "../../analytics";
import { getMixPanelCredential } from "../../analytics/utils";
import { ItwWalletListCredential } from "../../analytics/utils/types";
import { useItwCredentialUpgradeBottomSheet } from "../../common/hooks/useItwCredentialUpgradeBottomSheet";
import {
  itwCredentialToUpgradeTypesSelector,
  itwIsL3EnabledSelector
} from "../../common/store/selectors";
import {
  itwDisabledCredentialsSelector,
  itwNewCredentialsSelector
} from "../../common/store/selectors/remoteConfig";
import { isUpcomingCredential } from "../../common/utils/itwCredentialUtils";
import { itwCredentialsTypesSelector } from "../../credentials/store/selectors";
import { type CredentialsListEntry } from "../../credentialsCatalogue/store/selectors";
import {
  itwLifecycleIsITWalletValidSelector,
  itwLifecycleIsValidSelector
} from "../../lifecycle/store/selectors";
import { ItwCredentialIssuanceMachineContext } from "../../machine/credential/provider";
import {
  selectCredentialType,
  selectIsLoading
} from "../../machine/credential/selectors";
import { ITW_ROUTES } from "../../navigation/routes";
import { getPreviousRouteName, ItwCredentialsCatalogueParams } from "../utils";
import { ItwOnboardingModuleCredential } from "./ItwOnboardingModuleCredential";

type Props = {
  credentialsToDisplay: ReadonlyArray<CredentialsListEntry>;
  isL2Credential?: boolean;
  /**
   * Makes obtained credentials pressable: those to upgrade open the upgrade
   * bottom sheet, the others open the credential detail
   */
  withObtainedCredentialsActions?: boolean;
};

export const ItwOnboardingModuleCredentialsList = ({
  credentialsToDisplay,
  isL2Credential,
  withObtainedCredentialsActions = false
}: Props) => {
  const machineRef = ItwCredentialIssuanceMachineContext.useActorRef();
  const navigation = useIONavigation();
  const { params } =
    useRoute<
      RouteProp<Record<string, ItwCredentialsCatalogueParams | undefined>>
    >();

  const remotelyDisabledCredentials = useIOSelector(
    itwDisabledCredentialsSelector
  );
  const newCredentials = useIOSelector(itwNewCredentialsSelector);
  const itwCredentialsTypes = useIOSelector(itwCredentialsTypesSelector);
  const isL3Enabled = useIOSelector(itwIsL3EnabledSelector);
  const isItWalletValid = useIOSelector(itwLifecycleIsITWalletValidSelector);
  const isL2WalletValid = useIOSelector(itwLifecycleIsValidSelector);
  const credentialTypesToUpgrade = useIOSelector(
    itwCredentialToUpgradeTypesSelector
  );
  const {
    present: presentUpgradeBottomSheet,
    bottomSheet: upgradeBottomSheet
  } = useItwCredentialUpgradeBottomSheet();

  const isCredentialIssuancePending =
    ItwCredentialIssuanceMachineContext.useSelector(selectIsLoading);
  const selectedCredential =
    ItwCredentialIssuanceMachineContext.useSelector(selectCredentialType);

  const beginCredentialIssuance = useOfflineToastGuard(
    useCallback(
      (type: string) => {
        const sendSelectCredential = () => {
          machineRef.send({
            type: "select-credential",
            credentialType: type,
            mode: "issuance"
          });
        };

        if (isUpcomingCredential(type)) {
          /**
           * The credential is an upcoming one, navigate to the screens which
           * displays more information about the upcoming credential
           */
          navigation.navigate(ITW_ROUTES.MAIN, {
            screen: ITW_ROUTES.ISSUANCE.UPCOMING_CREDENTIAL
          });
        } else if (isL2Credential && !isItWalletValid) {
          if (isL2WalletValid) {
            /**
             * User has a whitelisted fiscal code but has requested a credential
             * in restricted mode the user has DocIO enabled
             */
            sendSelectCredential();
          } else {
            /**
             * User has a whitelisted fiscal code but has requested a credential
             * in restricted mode the user has DocIO disabled
             */
            navigation.navigate(ITW_ROUTES.MAIN, {
              screen: ITW_ROUTES.DISCOVERY.INFO,
              params: { level: "l2-fallback", credentialType: type }
            });
          }
        } else if (isL3Enabled && !isItWalletValid) {
          /**
           * User has a whitelisted fiscal code but has not yet obtained an IT
           * Wallet. If he requests an ITW credential, start the credential
           * issuance flow with contextual PID issuance
           */
          navigation.navigate(ITW_ROUTES.MAIN, {
            screen: ITW_ROUTES.DISCOVERY.INFO,
            params: { level: "l3", credentialType: type }
          });
        } else {
          /** Standard credential issuance */
          sendSelectCredential();
        }
      },
      [
        machineRef,
        navigation,
        isL3Enabled,
        isItWalletValid,
        isL2WalletValid,
        isL2Credential
      ]
    )
  );

  const openObtainedCredential = useCallback(
    (type: string) => {
      if (credentialTypesToUpgrade.includes(type)) {
        presentUpgradeBottomSheet(type);
      } else {
        navigation.navigate(ITW_ROUTES.MAIN, {
          screen: ITW_ROUTES.PRESENTATION.CREDENTIAL_DETAIL,
          params: { credentialType: type }
        });
      }
    },
    [credentialTypesToUpgrade, presentUpgradeBottomSheet, navigation]
  );

  const trackSelectItem = (type: string) => {
    const credentialStatus: ItwWalletListCredential =
      !itwCredentialsTypes.includes(type)
        ? "not_available"
        : credentialTypesToUpgrade.includes(type)
          ? "not_valid"
          : "valid";

    trackItwWalletSelectItem({
      wallet_item: getMixPanelCredential(type, isItWalletValid),
      credential_status: credentialStatus,
      add_entry_point:
        params?.entryPoint ?? getPreviousRouteName(navigation) ?? "UNKNOWN"
    });
  };

  const handleIssuancePress = (type: string) => {
    trackSelectItem(type);
    beginCredentialIssuance(type);
  };

  const handleObtainedPress = (type: string) => {
    trackSelectItem(type);
    openObtainedCredential(type);
  };

  const hasCredentialsToUpgrade =
    withObtainedCredentialsActions &&
    credentialsToDisplay.some(({ type }) =>
      credentialTypesToUpgrade.includes(type)
    );

  return (
    <>
      {credentialsToDisplay.map(({ type, name }) => {
        const isActive = itwCredentialsTypes.includes(type);
        const hasActions = withObtainedCredentialsActions && isActive;

        return (
          <ItwOnboardingModuleCredential
            credentialName={name}
            isActive={isActive}
            isActivePressable={hasActions}
            isCredentialIssuancePending={isCredentialIssuancePending}
            isDisabled={remotelyDisabledCredentials.includes(type)}
            isNew={newCredentials.includes(type)}
            isSelectedCredential={selectedCredential === type}
            isUpcoming={isUpcomingCredential(type)}
            key={`itw_credential_${type}`}
            needsUpgrade={hasActions && credentialTypesToUpgrade.includes(type)}
            onPress={hasActions ? handleObtainedPress : handleIssuancePress}
            showIcon={!isL3Enabled}
            type={type}
          />
        );
      })}
      {hasCredentialsToUpgrade && upgradeBottomSheet}
    </>
  );
};
