import {
  CredentialIssuance,
  CredentialOffer,
  CredentialStatus,
  RemotePresentation,
  SdJwt,
  WalletInstance
} from "@pagopa/io-react-native-wallet";

import { CredentialType } from "./itwMocksUtils.ts";

export const enum CredentialFormat {
  LEGACY_SD_JWT = "vc+sd-jwt",
  MDOC = "mso_mdoc",
  SD_JWT = "dc+sd-jwt"
}

/** Alias for the AccessToken type */
export type CredentialAccessToken = Awaited<
  ReturnType<CredentialIssuance.IssuanceApi["authorizeAccess"]>
>["accessToken"];

/**
 * Credentials's metadata along with the cryptographic material. Represents the
 * type for the output of the credential issuance process before it is stored.
 * Conveniently splitted in two parts for easier handling and storage
 * optimization.
 */
export type CredentialBundle = {
  /** The credential's cryptographic material in SD-JWT/MDOC format. */
  credential: string;

  /** The credential's metadata for UI rendering and management. */
  metadata: CredentialMetadata;

  /**
   * Optional credential's status list to persist via the
   * `StatusListRepository`. This field is not present when the active IT-Wallet
   * specs do not support the status list, or when it has already been stored
   * after the issuance.
   */
  statusList?: { payload: CredentialStatus.StatusList; uri: string };
};

/**
 * Credential's metadata for UI rendering and management. Represents the type
 * for the stored credentials in the wallet. Does not include the actual
 * credential cryptographic material.
 */
export type CredentialMetadata = {
  credentialId: string;
  credentialType: string;
  format: string;
  issuerConf: IssuerConfiguration;
  /**
   * The SD-JWT issuance and expiration dates in ISO format. These might be
   * different from the underlying document's dates.
   */
  // TODO: [SIW-2740] This type needs to be rafactored once mdoc format will be available
  jwt: {
    expiration: string;
    issuedAt?: string;
  };
  /**
   * The ID of the Key Attestation that contains the credential attested key.
   * The corresponding attestation is stored in `walletInstace.keyAttestations`.
   * Only credentials issued with the newer IT-Wallet specs contain this field.
   */
  keyAttestationId?: string;
  keyTag: string;
  /**
   * Key tags of every copy of a batch credential (e.g. one-time-use credentials
   * obtained in batch). Present only for batch credentials; non-batch
   * credentials omit it. The array is the source of truth for the batch and
   * `keyTags[0]` is the representative copy, mirrored by `keyTag` so existing
   * single-credential consumers keep working. The raw bytes of each copy are
   * stored in {@link CredentialsVault} under that copy's `keyTag` as vault id.
   */
  keyTags?: ReadonlyArray<string>;
  /**
   * How the credential was obtained: through the credentials catalogue/list, or
   * through a third-party credential offer (deeplink/QR code). Upgrade and
   * reissuance keep the value of the credential they replace. Undefined for the
   * PID and for credentials stored before this field was introduced. Used to
   * attribute the credential to the correct aggregate analytics property.
   */
  origin?: "catalogue" | "credentialOffer";
  parsedCredential: ParsedCredential;
  spec_version: string;
  validity?: CredentialValidity | LegacyCredentialValidity;
  verification?: StoredVerification;
};

export type CredentialOfferResolved = {
  grantDetails: CredentialOffer.ExtractGrantDetailsResult;
  offer: CredentialOffer.CredentialOffer;
};

/** Alias for the result of evaluating a DCQL query against local credentials. */
export type EvaluatedDcqlQueryResult = Awaited<
  ReturnType<RemotePresentation.RemotePresentationApi["evaluateDcqlQuery"]>
>;

/** Alias for the IssuerConfiguration type */
export type IssuerConfiguration = CredentialIssuance.IssuerConfig;

export type ItwAuthLevel = "L2" | "L3";
// Combined status of a credential, that includes both the physical and the digital version
export type ItwCredentialStatus =
  | "expired"
  | "expiring"
  | "invalid"
  | "suspended"
  | "unknown"
  | "valid"
  | ItwJwtCredentialStatus;

// eID status: the JWT status, or "invalid" when revoked by the PID Status List
export type ItwEidStatus = "invalid" | ItwJwtCredentialStatus;

// Digital credential status
export type ItwJwtCredentialStatus = "jwtExpired" | "jwtExpiring" | "valid";

/** Alias for the SupportedCredentialConfiguration type */
export type MdocSupportedCredentialConfiguration = Extract<
  IssuerConfiguration["credential_configurations_supported"][string],
  { format: "mso_mdoc" }
>;

/** Alias for the ParseCredential type */
export type ParsedCredential = CredentialIssuance.ParsedCredential;

/** Alias for the ParsedStatusAssertion type */
export type ParsedStatusAssertion = CredentialStatus.ParsedStatusAssertion;

/** Alias for RequestObject */
export type RequestObject = RemotePresentation.RequestObject;

/**
 * Slim version of Verification for storage. Only persists the fields actually
 * used by the app. The `evidence` field is excluded as it's being dropped in
 * spec v1.3.3.
 */
export type StoredVerification = Pick<
  Verification,
  "assurance_level" | "trust_framework"
>;

export type WalletInstanceAttestations = {
  [CredentialFormat.MDOC]?: string;
  [CredentialFormat.SD_JWT]?: string;
  jwt: string;
};

/** Alias for the WalletInstanceRevocationReason type */
export type WalletInstanceRevocationReason =
  WalletInstanceStatus["revocation_reason"];

/** The status of a Wallet Instance fetched by ID from the Wallet Provider */
export type WalletInstanceStatus = WalletInstance.WalletInstanceStatus & {
  /**
   * The Status List entry of the wallet instance, missing when it has none. The
   * Wallet Provider issues Key Attestations only to wallet instances that have
   * one.
   *
   * TODO: remove once the property is typed by `io-react-native-wallet`
   */
  status?: {
    index: number;
    status_list_id: string;
  };
};

/** Alias for the Verification type */
type Verification = NonNullable<ReturnType<typeof SdJwt.getVerification>>;

// A predefined list of credential types that are potentially multi-level.
const MULTI_LEVEL_CREDENTIAL_TYPES = [
  CredentialType.EDUCATION_DEGREE,
  CredentialType.EDUCATION_ENROLLMENT
];

/**
 * Checks if a given credential is "multi-level". A credential is multi-level if
 * its type is in a predefined list and its parsed data contains at least one
 * claim that is an array with more than one item.
 *
 * @param credential The stored credential to check.
 * @returns `true` if the credential is multi-level, `false` otherwise.
 */
export const isMultiLevelCredential = (
  credential: CredentialMetadata
): boolean => {
  const { credentialType, parsedCredential } = credential;
  const isMultiLevel = MULTI_LEVEL_CREDENTIAL_TYPES.includes(
    credentialType as CredentialType
  );

  if (!isMultiLevel || !parsedCredential) {
    return false;
  }

  return Object.values(parsedCredential).some(
    claim => Array.isArray(claim.value) && claim.value.length > 1
  );
};

/** Validity information for v1.3+ credentials that support status list. */
export type CredentialValidity = {
  rawStatus: string;
  status: string;
  statusList: { idx: number; uri: string };
  type: "status_list";
};

/** Validity information for legacy credentials that support status assertion. */
type LegacyCredentialValidity =
  | {
      // Error code that might contain more details on the invalid status, provided by the issuer
      errorCode?: string;
      status: "invalid" | "unknown";
      type: "status_assertion";
    }
  | {
      status: "valid";
      statusAssertion: ParsedStatusAssertion;
      type: "status_assertion";
    };
