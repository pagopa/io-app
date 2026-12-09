import type { IdentificationContext } from "../machine/eid/context";

import { mixpanelTrack } from "../../../mixpanel";
import { buildEventProperties } from "../../../utils/analytics";
import {
  ITW_ACTIONS_EVENTS,
  ITW_CONFIRM_EVENTS,
  ITW_ERRORS_EVENTS,
  ITW_SCREENVIEW_EVENTS,
  ITW_TECH_EVENTS
} from "./enum";
import {
  CredentialStatusAssertionFailure,
  ItwCopyListItem,
  ItwCredentialDetails,
  ItwCredentialInfoDetails,
  ItwDismissalAction,
  ItwFlow,
  ItwIdMethod,
  ItwScreenFlowContext,
  ItwWalletDataShare,
  KoState,
  MixPanelCredential,
  NewCredential,
  TrackITWalletIDMethodSelected,
  TrackItwBannerProperties,
  TrackItwDeactivation,
  TrackItwWalletSelectItem,
  TrackQualtricsSurvey,
  TrackSaveCredentialSuccess,
  TrackStartCredentialUpgradeProperties,
  WalletAddEntryPoint
} from "./utils/types";

// Screen view events

export const trackItwActivationModalDialog = () => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.ITW_ACTIVATION_MODAL_DIALOG,
    buildEventProperties("UX", "screen_view")
  );
};

export const trackItwBannerVisualized = (
  properties: TrackItwBannerProperties
) => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.BANNER,
    buildEventProperties("UX", "screen_view", properties)
  );
};

export const trackItWalletIntroScreen = (itw_flow: ItwFlow) => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.ITW_INTRO,
    buildEventProperties("UX", "screen_view", { itw_flow })
  );
};

export const trackItwPrivacyScreen = (itw_flow: ItwFlow) => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.ITW_PRIVACY,
    buildEventProperties("UX", "screen_view", { itw_flow })
  );
};

export const trackOpenWalletScreen = (
  credential_details: ItwCredentialDetails
) => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.WALLET,
    buildEventProperties("UX", "screen_view", { credential_details })
  );
};

export const trackShowCredentialsList = () => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.WALLET_ADD_LIST_ITEM,
    buildEventProperties("UX", "screen_view")
  );
};

export const trackWalletDataShare = (properties: ItwWalletDataShare) => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.ITW_DATA_SHARE,
    buildEventProperties("UX", "screen_view", properties)
  );
};

export const trackItwDismissalContext = (
  screenFlowContext: ItwScreenFlowContext
) => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.ITW_OPERATION_BLOCK,
    buildEventProperties("UX", "screen_view", screenFlowContext)
  );
};

export const trackItwDiscoveryBanner = (
  properties: TrackItwBannerProperties
) => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.ITW_BANNER,
    buildEventProperties("UX", "screen_view", properties)
  );
};

export const trackItwDiscoveryNewUser = () => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.ITW_DISCOVERY_NEW_USER,
    buildEventProperties("UX", "screen_view")
  );
};

export const trackItwSurveyRequest = (properties: TrackQualtricsSurvey) => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.SURVEY_REQUEST,
    buildEventProperties("UX", "screen_view", properties)
  );
};

export const trackItwSettings = () => {
  void mixpanelTrack(
    ITW_SCREENVIEW_EVENTS.ITW_SETTINGS,
    buildEventProperties("UX", "screen_view")
  );
};

// Actions events

export const trackItwActivationModalDialogActivationStart = () => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_ACTIVATION_MODAL_DIALOG_ACTIVATION_START,
    buildEventProperties("UX", "action")
  );
};

export const trackItwActivationModalDialogDismissed = () => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_ACTIVATION_MODAL_DIALOG_DISMISSED,
    buildEventProperties("UX", "action")
  );
};

export const trackItwBannerTap = (properties: TrackItwBannerProperties) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.TAP_BANNER,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackItwBannerClosure = (properties: TrackItwBannerProperties) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.CLOSE_BANNER,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackOpenItwTos = () => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_TOS,
    buildEventProperties("UX", "action")
  );
};

export const trackWalletDataShareAccepted = (
  properties: ItwWalletDataShare
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_DATA_SHARE_ACCEPTED,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackStartAddNewCredential = (wallet_item: NewCredential) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.WALLET_ADD_START,
    buildEventProperties("UX", "action", {
      wallet_item,
      add_entry_point: "wallet_home",
      payment_home_status: "not_set"
    })
  );
};

export const trackItwWalletSelectItem = (
  properties: TrackItwWalletSelectItem
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_WALLET_SELECT_ITEM,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackItwKoStateAction = (params: KoState) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_KO_STATE_ACTION_SELECTED,
    buildEventProperties("UX", "action", { ...params })
  );
};

export const trackItWalletIDMethodSelected = (
  properties: TrackITWalletIDMethodSelected
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_ID_METHOD_SELECTED,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackWalletAdd = (add_entry_point: WalletAddEntryPoint) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.WALLET_ADD,
    buildEventProperties("UX", "action", { add_entry_point })
  );
};

export const trackWalletCategoryFilter = (wallet_category: string) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.WALLET_CATEGORY_FILTER,
    buildEventProperties("UX", "action", { wallet_category })
  );
};

export const trackWalletCredentialShowIssuer = (
  properties: ItwCredentialInfoDetails
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_CREDENTIAL_SHOW_ISSUER,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackItwCredentialExpiringDateInfo = (
  credential_screen_type: ItwCredentialInfoDetails["credential_screen_type"]
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_CREDENTIAL_EXPIRING_DATE_INFO,
    buildEventProperties("UX", "action", { credential_screen_type })
  );
};

export const trackWalletCredentialShowAuthSource = (
  properties: ItwCredentialInfoDetails
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_CREDENTIAL_SHOW_AUTH_SOURCE,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackItwStartActivation = (screen_name: string) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_START_ACTIVATION,
    buildEventProperties("UX", "action", { screen_name })
  );
};

export const trackItwStartDeactivation = (props: TrackItwDeactivation) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_START_DEACTIVATION,
    buildEventProperties("UX", "action", props)
  );
};

export const trackCopyListItem = (properties: ItwCopyListItem) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_CREDENTIAL_COPY_LIST_ITEM,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackItwDismissalAction = (
  dismissalAction: ItwDismissalAction
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_OPERATION_BLOCK_ACTION,
    buildEventProperties("UX", "action", dismissalAction)
  );
};

export const trackItwDiscoveryBannerTap = (
  properties: TrackItwBannerProperties
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_TAP_BANNER,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackItwDiscoveryBannerClosure = (
  properties: TrackItwBannerProperties
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_CLOSE_BANNER,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackItwCredentialQualificationDetail = (
  properties: ItwCredentialInfoDetails
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_CREDENTIAL_QUALIFICATION_DETAIL,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackStartCredentialUpgrade = (credential: MixPanelCredential) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_CREDENTIAL_START_REISSUING,
    buildEventProperties("UX", "action", { credential })
  );
};

export const trackCredentialRenewStart = (
  credential: MixPanelCredential,
  properties?: TrackStartCredentialUpgradeProperties
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.ITW_CREDENTIAL_RENEW_START,
    buildEventProperties("UX", "action", { credential, ...properties })
  );
};

export const trackItwSurveyRequestAccepted = (
  properties: TrackQualtricsSurvey
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.SURVEY_REQUEST_ACCEPTED,
    buildEventProperties("UX", "action", properties)
  );
};

export const trackItwSurveyRequestDeclined = (
  properties: TrackQualtricsSurvey
) => {
  void mixpanelTrack(
    ITW_ACTIONS_EVENTS.SURVEY_REQUEST_DECLINED,
    buildEventProperties("UX", "action", properties)
  );
};

// Errors events

export const trackItwStatusCredentialAssertionFailure = ({
  credential,
  credential_status,
  reason
}: CredentialStatusAssertionFailure) => {
  void mixpanelTrack(
    ITW_ERRORS_EVENTS.ITW_STATUS_CREDENTIAL_ATTESTATION_FAILURE,
    buildEventProperties("KO", "error", {
      credential,
      credential_status,
      reason
    })
  );
};

export const trackItwTrustmarkRenewFailure = (
  credential: MixPanelCredential
) => {
  void mixpanelTrack(
    ITW_ERRORS_EVENTS.ITW_TRUSTMARK_RENEW_FAILURE,
    buildEventProperties("KO", "error", { credential })
  );
};

// Confirm events

export const trackSaveCredentialSuccess = (
  properties: TrackSaveCredentialSuccess
) => {
  void mixpanelTrack(
    ITW_CONFIRM_EVENTS.ITW_UX_SUCCESS,
    buildEventProperties("UX", "confirm", properties)
  );
};

export const trackItwDeactivated = (credential: MixPanelCredential) => {
  void mixpanelTrack(
    ITW_CONFIRM_EVENTS.ITW_DEACTIVATED,
    buildEventProperties("UX", "confirm", { credential })
  );
};

// Tech events

export const trackItwRequest = (method?: ItwIdMethod, itw_flow?: ItwFlow) => {
  if (method) {
    void mixpanelTrack(
      ITW_TECH_EVENTS.ITW_ID_REQUEST,
      buildEventProperties("TECH", undefined, {
        ITW_ID_method: method,
        itw_flow
      })
    );
  }
};

/** Tracks the primary authentication method and its assurance level. */
export const trackItwIdAuthenticationCompleted = (
  identification: Exclude<IdentificationContext, { mode: "ciePin" }>
) => {
  void mixpanelTrack(
    ITW_TECH_EVENTS.ITW_ID_AUTHENTICATION_COMPLETED,
    buildEventProperties("TECH", undefined, {
      ITW_ID_method: identification.mode,
      itw_auth_level: identification.level
    })
  );
};

export const trackItwIdVerifiedDocument = (ITW_ID_method: ItwIdMethod) => {
  void mixpanelTrack(
    ITW_TECH_EVENTS.ITW_ID_VERIFIED_DOCUMENT,
    buildEventProperties("TECH", undefined, { ITW_ID_method })
  );
};
