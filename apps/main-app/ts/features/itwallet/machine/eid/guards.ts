import { profileFiscalCodeSelector } from "../../../settings/common/store/selectors";
import { ItwSessionExpiredError } from "../../api/client";
import { isWalletInstanceAttestationValid } from "../../common/utils/itwAttestationUtils";
import { getFiscalCodeFromCredential } from "../../common/utils/itwClaimsUtils";
import { itwLifecycleIsValidSelector } from "../../lifecycle/store/selectors";
import { itwWalletInstanceStatusSelector } from "../../walletInstance/store/selectors";
import { Context } from "./context";
import { EidIssuanceEvents } from "./events";

type GuardArgs = {
  context: Context;
  event: EidIssuanceEvents;
};

/**
 * Guard to check whether the user for whom the eID was issued is the same that
 * is currently authenticated in app.
 */
export const issuedEidMatchesAuthenticatedUserGuard = ({
  context
}: GuardArgs) => {
  if (context.deps.env.BYPASS_IDENTITY_MATCH) {
    return true;
  }

  const authenticatedUserFiscalCode = profileFiscalCodeSelector(
    context.deps.store.getState()
  );

  const eidFiscalCode = getFiscalCodeFromCredential(context.eid?.metadata);

  return authenticatedUserFiscalCode === eidFiscalCode;
};

export const isSessionExpiredGuard = ({ event }: GuardArgs) =>
  "error" in event && event.error instanceof ItwSessionExpiredError;

export const hasValidWalletInstanceAttestationGuard = ({
  context
}: GuardArgs) => {
  const attestation = context.walletInstanceAttestation?.jwt;
  return (
    attestation !== undefined &&
    isWalletInstanceAttestationValid(context.itwVersion, attestation)
  );
};

/**
 * The Wallet Provider requires every wallet instance to have a Status List. The
 * wallet instance is reused unless it is known not to have one.
 *
 * TODO: decide whether to create a new wallet instance also when the status is
 * unknown (e.g. the startup check failed or has not finished). Reusing it might
 * make the L3 issuance fail if there is no Status List; creating a new one
 * might replace a wallet instance that is fine.
 */
export const isWalletInstanceReusableGuard = ({ context }: GuardArgs) =>
  itwWalletInstanceStatusSelector(context.deps.store.getState())
    ?.has_status_list !== false;

export const isWalletValidGuard = ({ context }: GuardArgs) =>
  itwLifecycleIsValidSelector(context.deps.store.getState());
