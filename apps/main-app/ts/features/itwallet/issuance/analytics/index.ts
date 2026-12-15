import { mixpanelTrack } from "../../../../mixpanel";
import { buildEventProperties } from "../../../../utils/analytics";
import {
  ItwFlow,
  ItwIdMethod,
  ItwStatus,
  MixPanelCredential
} from "../../analytics/utils/types";
import { isWebViewError } from "../../common/utils/itwFailureUtils";
import {
  IssuanceFailure,
  IssuanceFailureType
} from "../../machine/eid/failure";
import {
  ITW_ISSUANCE_ACTIONS_EVENTS,
  ITW_ISSUANCE_ERRORS_EVENTS,
  ITW_ISSUANCE_EXIT_EVENTS,
  ITW_ISSUANCE_SCREENVIEW_EVENTS,
  ITW_ISSUANCE_TECH_EVENTS
} from "./enum";
import {
  AddCredentialFailure,
  BackToWallet,
  CredentialUnexpectedFailure,
  IdRequestFailure,
  IdRequestFederationFailure,
  IdUnexpectedFailure,
  ItwCredentialReissuingFailedProperties,
  ItwExit,
  TrackCredentialPreview,
  TrackGetChallengeInfoFailure
} from "./types";

// Screen view events

export const trackCredentialPreview = (
  credentialPreview: TrackCredentialPreview
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_SCREENVIEW_EVENTS.ITW_CREDENTIAL_PREVIEW,
    buildEventProperties("UX", "screen_view", credentialPreview)
  );
};

export const trackItwCredentialIntro = (credential: MixPanelCredential) => {
  void mixpanelTrack(
    ITW_ISSUANCE_SCREENVIEW_EVENTS.ITW_CREDENTIAL_INTRO,
    buildEventProperties("UX", "screen_view", { credential })
  );
};

// Actions events

export const trackAddFirstCredential = () => {
  void mixpanelTrack(
    ITW_ISSUANCE_ACTIONS_EVENTS.ITW_ADD_FIRST_CREDENTIAL,
    buildEventProperties("UX", "action")
  );
};

export const trackSaveCredentialToWallet = (credential: MixPanelCredential) => {
  if (credential) {
    void mixpanelTrack(
      ITW_ISSUANCE_ACTIONS_EVENTS.ITW_UX_CONVERSION,
      buildEventProperties("UX", "action", { credential })
    );
  }
};

export const trackItwCredentialStartIssuing = (
  credential: MixPanelCredential
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ACTIONS_EVENTS.ITW_CREDENTIAL_START_ISSUING,
    buildEventProperties("UX", "action", { credential })
  );
};

export const trackIssuanceCredentialScrollToBottom = (
  credential: MixPanelCredential,
  screenRoute: string
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ACTIONS_EVENTS.ITW_ISSUANCE_CREDENTIAL_SCROLL,
    buildEventProperties("UX", "action", { credential, screen: screenRoute })
  );
};

// Errors events

export const trackIdNotMatch = (
  ITW_ID_method: ItwIdMethod,
  itw_flow: ItwFlow
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ID_NOT_MATCH,
    buildEventProperties("KO", "error", { ITW_ID_method, itw_flow })
  );
};

/**
 * A WebView failure carries an Error, which has no enumerable properties and
 * would be tracked as an empty object.
 */
const serializeWebViewReason = (reason: unknown) =>
  reason instanceof Error && isWebViewError(reason)
    ? { code: "WEBVIEW_ERROR", errorDescription: reason.message }
    : reason;

export const trackItwIdRequestFailure = (properties: IdRequestFailure) => {
  if (properties.ITW_ID_method) {
    void mixpanelTrack(
      ITW_ISSUANCE_ERRORS_EVENTS.ITW_ID_REQUEST_FAILURE,
      buildEventProperties("KO", "error", {
        ...properties,
        reason: serializeWebViewReason(properties.reason)
      })
    );
  }
};

export const trackItwIdRequestAuthTimeout = (
  reason: Extract<
    IssuanceFailure,
    { type: IssuanceFailureType.MRTD_AUTH_TIMEOUT }
  >["reason"]
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ID_REQUEST_AUTH_TIMEOUT,
    buildEventProperties("KO", "error", { reason })
  );
};

export const trackItwUnsupportedDevice = (properties: IssuanceFailure) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_DEVICE_NOT_SUPPORTED,
    buildEventProperties("KO", "error", { reason: properties.reason })
  );
};

export const trackAddCredentialFailure = ({
  credential,
  reason,
  type
}: AddCredentialFailure) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ADD_CREDENTIAL_FAILURE,
    buildEventProperties("KO", "error", { credential, reason, type })
  );
};

export const trackAddCredentialUnexpectedFailure = ({
  credential,
  origin,
  reason,
  type
}: CredentialUnexpectedFailure) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ADD_CREDENTIAL_UNEXPECTED_FAILURE,
    buildEventProperties("KO", "error", { credential, origin, reason, type })
  );
};

export const trackCredentialNotEntitledFailure = ({
  credential,
  reason,
  type
}: AddCredentialFailure) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ADD_CREDENTIAL_NOT_ENTITLED_FAILURE,
    buildEventProperties("KO", "error", { credential, reason, type })
  );
};

export const trackCredentialInvalidStatusFailure = ({
  credential,
  reason,
  type
}: AddCredentialFailure) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ADD_CREDENTIAL_INVALID_STATUS,
    buildEventProperties("KO", "error", { credential, reason, type })
  );
};

export const trackItwIdRequestUnexpectedFailure = ({
  origin,
  reason,
  type,
  itw_flow
}: IdUnexpectedFailure) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ID_REQUEST_UNEXPECTED_FAILURE,
    buildEventProperties("KO", "error", { origin, reason, type, itw_flow })
  );
};

export const trackItwCieIdCieNotRegistered = (itwFlow: ItwFlow) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_CIEID_CIE_NOT_REGISTERED,
    buildEventProperties("KO", "screen_view", { itwFlow })
  );
};

export const trackItwAddCredentialNotTrustedIssuer = (
  properties: CredentialUnexpectedFailure
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ADD_CREDENTIAL_NOT_TRUSTED_ISSUER,
    buildEventProperties("KO", "screen_view", properties)
  );
};

export const trackItwCredentialReissuingFailed = (
  properties: ItwCredentialReissuingFailedProperties
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_CREDENTIAL_REISSUING_FAILED,
    buildEventProperties("KO", "screen_view", properties)
  );
};

export const trackItwAlreadyHasCredential = (
  credential: MixPanelCredential
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ALREADY_HAS_CREDENTIAL,
    buildEventProperties("KO", "screen_view", { credential })
  );
};

export const trackMrtdPoPChallengeInfoFailed = (
  properties: TrackGetChallengeInfoFailure
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_GET_CHALLENGE_INFO_FAILED,
    buildEventProperties("KO", "screen_view", properties)
  );
};

export const trackItwIdRequestFederationFailed = (
  properties: IdRequestFederationFailure
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_ID_REQUEST_FEDERATION_FAILED,
    buildEventProperties("KO", "error", properties)
  );
};

export const trackItwIssuanceFromMsgFailure = (
  credential: MixPanelCredential
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_CREDENTIAL_ISSUING_FROM_MSG_FAILURE,
    buildEventProperties("KO", "screen_view", { credential })
  );
};

// Exit events

export const trackItwExit = ({ exit_page, credential }: ItwExit) => {
  void mixpanelTrack(
    ITW_ISSUANCE_EXIT_EVENTS.ITW_USER_EXIT,
    buildEventProperties("UX", "exit", {
      exit_page,
      credential
    })
  );
};

export const trackBackToWallet = ({ exit_page, credential }: BackToWallet) => {
  void mixpanelTrack(
    ITW_ISSUANCE_EXIT_EVENTS.ITW_BACK_TO_WALLET,
    buildEventProperties("UX", "exit", {
      exit_page,
      credential
    })
  );
};

export const trackWalletInstanceRenewalSuccess = () => {
  void mixpanelTrack(
    ITW_ISSUANCE_TECH_EVENTS.ITW_WALLET_INSTANCE_RENEWAL_SUCCESS,
    buildEventProperties("TECH", undefined)
  );
};

export const trackWalletInstanceRenewalFailure = (reason: unknown) => {
  void mixpanelTrack(
    ITW_ISSUANCE_ERRORS_EVENTS.ITW_WALLET_INSTANCE_RENEWAL_FAILURE,
    buildEventProperties("KO", "error", { reason })
  );
};

// Tech events

export const trackItwCredentialReissuingSuccess = (
  credential: MixPanelCredential,
  itw_flow: Exclude<ItwFlow, "not_available">
) => {
  void mixpanelTrack(
    ITW_ISSUANCE_TECH_EVENTS.ITW_CREDENTIAL_REISSUING_SUCCESS,
    buildEventProperties("TECH", undefined, { credential, itw_flow })
  );
};

export const trackItwRequestSuccess = (
  method?: ItwIdMethod,
  status?: ItwStatus,
  itw_flow?: ItwFlow
) => {
  if (method) {
    void mixpanelTrack(
      ITW_ISSUANCE_TECH_EVENTS.ITW_ID_REQUEST_SUCCESS,
      buildEventProperties("TECH", undefined, {
        ITW_ID_method: method,
        ITW_ID_V2: status,
        itw_flow
      })
    );
  }
};
