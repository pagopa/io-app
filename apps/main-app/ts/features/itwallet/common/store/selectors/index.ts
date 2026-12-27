import { createSelector } from "reselect";

import { GlobalState } from "../../../../../store/reducers/types";
import { OfflineAccessReasonEnum } from "../../../../ingress/store/reducer";
import { offlineAccessReasonSelector } from "../../../../ingress/store/selectors";
import {
  itwCredentialsEidIssuedAtSelector,
  itwCredentialsEidStatusSelector,
  itwCredentialsSelector,
  itwHasWalletAtLeastTwoCredentialsSelector,
  itwIsWalletEmptySelector
} from "../../../credentials/store/selectors";
import {
  itwLifecycleIsITWalletValidSelector,
  itwLifecycleIsOperationalOrValid,
  itwLifecycleIsValidSelector
} from "../../../lifecycle/store/selectors";
import { hasPresentableCredentialsSelector } from "../../../presentation/proximity/store/selectors/credentials";
import {
  itwIsRemotelyActiveSelector,
  itwIsWalletInstanceStatusFailureSelector
} from "../../../walletInstance/store/selectors";
import { isCredentialIssuedBeforePid } from "../../utils/itwCredentialUtils";
import { ItwBannerId } from "../reducers/banners";
import {
  itwIsAgeVerificationUsageDetailsBannerVisibleSelector,
  itwIsBannerVisibleSelector,
  itwIsDiscoveryBannerVisibleSelector,
  itwIsWalletUpgradeMDLDetailsBannerVisibleSelector
} from "./banners";
import {
  itwCredentialUpgradeFailedSelector,
  itwIsActivationDisabledSelector,
  itwIsFiscalCodeWhitelisted,
  itwIsProximityNfcLocallyEnabledSelector
} from "./preferences";
import {
  isItwEnabledSelector,
  isItwMinAppVersionSupportedSelector,
  isItwProximityMinAppVersionSupportedSelector,
  isItwProximityNfcMinAppVersionSupportedSelector
} from "./remoteConfig";

/**
 * Returns whether the L3 features are enabled.
 *
 * @param state The application global state
 */
export const itwIsL3EnabledSelector = (state: GlobalState) =>
  !!itwIsFiscalCodeWhitelisted(state) ||
  isItwMinAppVersionSupportedSelector(state);

/**
 * Identifies an active Documenti su IO wallet obtained through an IT-Wallet
 * fallback.
 */
export const itwIsL2FallbackSelector = (state: GlobalState) =>
  itwLifecycleIsValidSelector(state) &&
  !itwLifecycleIsITWalletValidSelector(state) &&
  state.features.itWallet.preferences.isL2Fallback === true;

/**
 * Returns if the discovery banner should be rendered. The banner is rendered
 * if:
 *
 * - The user has online access (not available in the mini-app)
 * - The Wallet is not already activated and valid
 * - The IT Wallet feature flag is enabled
 * - The L3 feature flag is disabled
 *
 * @param state The application global state
 * @returns True if the banner should be rendered, false otherwise
 */
export const isDocSuIODiscoveryBannerRenderableSelector = (
  state: GlobalState
) =>
  offlineAccessReasonSelector(state) === undefined &&
  !itwLifecycleIsValidSelector(state) &&
  isItwEnabledSelector(state) &&
  !itwIsL3EnabledSelector(state);

/**
 * Returns the renderable state of the discovery banner with the persisted
 * user's preference: after being closed by the user it should stay hidden for 6
 * months.
 */
export const isDocSuIOPersistedDiscoveryBannerRenderableSelector = (
  state: GlobalState
) =>
  itwIsDiscoveryBannerVisibleSelector(state) &&
  isDocSuIODiscoveryBannerRenderableSelector(state);

/**
 * Returns the wallet ready banner identifier: the legacy wallet always uses
 * `itwAddCredential`, the new IT-Wallet picks it from the current document
 * count.
 */
export const itwWalletReadyBannerIdSelector = (
  state: GlobalState
): Extract<ItwBannerId, "itwAddCredential" | "itwCompleteWallet"> =>
  !itwShouldRenderNewItWalletSelector(state) || itwIsWalletEmptySelector(state)
    ? "itwAddCredential"
    : "itwCompleteWallet";

/**
 * Returns if the new IT-Wallet banner can be shown: the wallet has fewer than
 * two documents and the banner for the current document count was not
 * dismissed.
 */
const itwIsNewWalletBannerEligibleSelector = (state: GlobalState) =>
  !itwHasWalletAtLeastTwoCredentialsSelector(state) &&
  itwIsBannerVisibleSelector(itwWalletReadyBannerIdSelector(state))(state);

/**
 * Returns if the wallet ready banner should be visible. The banner is visible
 * if:
 *
 * - The user has online access (not available in the mini-app)
 * - The Wallet has valid Wallet Instance with a known status, and a valid eID
 * - The Wallet Instance is not in a failure status
 * - The eID is not expired or expiring
 * - The new IT-Wallet has fewer than two documents and its banner was not
 *   dismissed
 * - The legacy wallet is empty
 *
 * @param state The application global state
 * @returns True if the banner should be visible, false otherwise
 */
export const itwShouldRenderWalletReadyBannerSelector = (state: GlobalState) =>
  offlineAccessReasonSelector(state) === undefined &&
  itwLifecycleIsValidSelector(state) &&
  !itwIsWalletInstanceStatusFailureSelector(state) &&
  itwCredentialsEidStatusSelector(state) !== "jwtExpired" &&
  itwCredentialsEidStatusSelector(state) !== "jwtExpiring" &&
  (itwShouldRenderNewItWalletSelector(state)
    ? itwIsNewWalletBannerEligibleSelector(state)
    : itwIsWalletEmptySelector(state));

/**
 * Selectors that returns if the wallet is available for offline access. It
 * joins three selectors:
 *
 * - If the wallet is operation or valid
 * - If the wallet contains at least one credential
 */
export const itwOfflineAccessAvailableSelector = (state: GlobalState) =>
  itwLifecycleIsOperationalOrValid(state) && !itwIsWalletEmptySelector(state);

/** Returns whether a credential should be upgraded in IT Wallet. */
export const itwShouldUpgradeCredentialSelector =
  (credentialType: string, issuedAt?: string) => (state: GlobalState) => {
    const isItwPid = itwLifecycleIsITWalletValidSelector(state);
    const pidIssuedAt = itwCredentialsEidIssuedAtSelector(state);
    const upgradeFailures = itwCredentialUpgradeFailedSelector(state);

    const hasUpgradeFailed = upgradeFailures.includes(credentialType);
    const isIssuedBeforePid =
      isItwPid && isCredentialIssuedBeforePid(issuedAt, pidIssuedAt);

    return isIssuedBeforePid || hasUpgradeFailed;
  };

/**
 * Returns the types of the stored credentials (eID excluded) that should be
 * upgraded in IT Wallet: those issued before the IT-Wallet PID, failed upgrades
 * included. Empty without an IT-Wallet PID.
 */
export const itwCredentialToUpgradeTypesSelector = createSelector(
  itwCredentialsSelector,
  itwLifecycleIsITWalletValidSelector,
  itwCredentialsEidIssuedAtSelector,
  (credentials, isItwPid, pidIssuedAt) =>
    isItwPid
      ? Object.values(credentials)
          .filter(({ jwt }) =>
            isCredentialIssuedBeforePid(jwt.issuedAt, pidIssuedAt)
          )
          .map(({ credentialType }) => credentialType)
      : []
);

/**
 * Returns whether the new IT-Wallet variant should be rendered.
 *
 * - The wallet is not offline and IT Wallet feature flag is enabled
 * - The wallet is offline
 * - Is ITW Valid
 */
export const itwShouldRenderNewItWalletSelector = (state: GlobalState) => {
  const offlineReason = offlineAccessReasonSelector(state);
  const isItWalletValid = itwLifecycleIsITWalletValidSelector(state);

  if (offlineReason === OfflineAccessReasonEnum.DEVICE_OFFLINE) {
    // when the wallet is offline, we can't check whether the remote flag is
    // enabled or not, so we have to assume that the wallet is enabled
    return isItWalletValid;
  }

  return isItwEnabledSelector(state) && isItWalletValid;
};

/**
 * Returns whether the IT-Wallet upgrade banner in MDL details should be
 * rendered.
 *
 * - The wallet is not offline
 * - The IT Wallet feature flag is enabled
 * - The L3 feature flag is enabled
 * - Isn't ITW Credential
 * - The user did not close the banner
 */
export const itwShouldRenderWalletUpgradeMDLDetailsBannerSelector = (
  state: GlobalState
): boolean =>
  offlineAccessReasonSelector(state) === undefined &&
  isItwEnabledSelector(state) &&
  itwIsL3EnabledSelector(state) &&
  !itwLifecycleIsITWalletValidSelector(state) &&
  itwIsWalletUpgradeMDLDetailsBannerVisibleSelector(state);

/**
 * Returns whether the Age Verification usage banner in credential details
 * should be rendered.
 *
 * - The user did not close the banner
 */
export const itwShouldRenderAgeVerificationUsageDetailsBannerSelector = (
  state: GlobalState
): boolean => itwIsAgeVerificationUsageDetailsBannerVisibleSelector(state);

/**
 * Returns whether the IT-Wallet activation or upgrade banner should be
 * rendered.
 *
 * - The IT Wallet feature flag is enabled
 * - The wallet is not offline
 * - The L3 feature flag is enabled
 * - The IT-Wallet is not already active
 * - The itw activation is not disabled (nfc available)
 */
export const itwShouldRenderDiscoveryBannerSelector = (state: GlobalState) =>
  isItwEnabledSelector(state) &&
  offlineAccessReasonSelector(state) === undefined &&
  itwIsL3EnabledSelector(state) &&
  !itwLifecycleIsITWalletValidSelector(state) &&
  !itwIsActivationDisabledSelector(state);

/**
 * Returns whether the new IT-Wallet activation banner in the messages inbox
 * screen should be rendered, or `undefined` while the remote Wallet Instance
 * check is pending and the banner could otherwise be rendered
 */
export const itwShouldRenderInboxDiscoveryBannerSelector = (
  state: GlobalState
): boolean | undefined => {
  if (
    !itwShouldRenderDiscoveryBannerSelector(state) ||
    !itwIsBannerVisibleSelector("discovery_messages_inbox")(state)
  ) {
    return false;
  }
  const isRemotelyActive = itwIsRemotelyActiveSelector(state);
  return isRemotelyActive === undefined ? undefined : !isRemotelyActive;
};

/**
 * Returns whether the new IT-Wallet activation banner in the wallet screen
 * should be rendered.
 */
export const itwShouldRenderWalletDiscoveryBannerSelector = (
  state: GlobalState
) =>
  itwShouldRenderDiscoveryBannerSelector(state) &&
  !itwLifecycleIsValidSelector(state) &&
  itwIsBannerVisibleSelector("discovery_wallet")(state);

/**
 * Returns whether the l2 restricted mode banner should be rendered.
 *
 * - The wallet is not offline
 * - IT Wallet instance is not active
 * - The user is eligible for IT-Wallet (L3), otherwise "Documenti su IO" (L2) is
 *   their normal, non-restricted experience and this banner does not apply
 * - The wallet is not active (because the device does not have the nfc)
 */
export const shouldRenderDocSuIOEngagementBannerForInactiveWalletSelector = (
  state: GlobalState
) =>
  offlineAccessReasonSelector(state) === undefined &&
  !itwLifecycleIsITWalletValidSelector(state) &&
  itwIsL3EnabledSelector(state) &&
  !itwLifecycleIsValidSelector(state) &&
  itwIsActivationDisabledSelector(state);

/**
 * Offers restricted documents after fallback activation or when NFC is
 * unsupported.
 */
export const shouldRenderDocSuIOEngagementBannerSelector = (
  state: GlobalState
) =>
  offlineAccessReasonSelector(state) === undefined &&
  !itwLifecycleIsITWalletValidSelector(state) &&
  itwIsL3EnabledSelector(state) &&
  itwLifecycleIsValidSelector(state) &&
  (itwIsActivationDisabledSelector(state) || itwIsL2FallbackSelector(state));

/**
 * Returns whether the IT Wallet proximity presentation feature is enabled: the
 * wallet must be valid and the app version must meet the proximity minimum. The
 * wallet must have at least one presentable credential.
 */
export const isItwProximityEnabledSelector = (state: GlobalState) =>
  itwLifecycleIsITWalletValidSelector(state) &&
  isItwProximityMinAppVersionSupportedSelector(state) &&
  hasPresentableCredentialsSelector(state);

/**
 * Returns whether NFC engagement in the Proximity presentation is enabled,
 * either remotely or through the local feature flag.
 */
export const isItwProximityNfcEnabledSelector = (state: GlobalState) =>
  isItwProximityNfcMinAppVersionSupportedSelector(state) ||
  itwIsProximityNfcLocallyEnabledSelector(state);
