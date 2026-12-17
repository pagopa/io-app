import { ActionArgs, assertEvent } from "xstate";

import { checkCurrentSession } from "../../../authentication/common/store/actions";
import { getMixPanelCredential } from "../../analytics/utils";
import { itwCredentialsReplaceByType } from "../../credentials/store/actions";
import { trackItwCredentialReissuingSuccess } from "../../issuance/analytics";
import { itwKeyAttestationsStore } from "../../walletInstance/store/actions";
import { Context } from "./context";
import { CredentialUpgradeEvents } from "./events";

export const storeCredentialAction = ({
  context,
  event
}: ActionArgs<Context, CredentialUpgradeEvents, CredentialUpgradeEvents>) => {
  assertEvent(event, "xstate.done.actor.upgradeCredential");
  const { credentialType, credentials, keyAttestations } = event.output;
  const { store } = context.deps;
  // The upgraded credentials replace the owned ones, so they must keep the
  // channel the original credential was obtained from, for analytics attribution.
  const ownedCredential = context.credentials.find(
    c => c.credentialType === credentialType
  );
  const credentialsWithOrigin = credentials.map(bundle => ({
    ...bundle,
    metadata: { ...bundle.metadata, origin: ownedCredential?.origin }
  }));
  // Removes old credentials and stores the new ones atomically
  store.dispatch(
    itwCredentialsReplaceByType(credentialsWithOrigin, {
      onComplete: () => {
        if (!ownedCredential || credentials.length === 0) {
          return;
        }

        const isL3 = context.issuanceLevel === "l3";
        const flow = isL3 ? "L3" : "L2";
        const reissuingFlow = isL3 ? "reissuing_PID" : "reissuing_eID";

        trackItwCredentialReissuingSuccess(
          getMixPanelCredential(credentialType, isL3),
          context.issuanceMode === "reissuance" ? reissuingFlow : flow
        );
      }
    })
  );
  // Stores Key Attestations separately
  store.dispatch(itwKeyAttestationsStore(keyAttestations));
};

export const handleSessionExpiredAction = ({
  context
}: ActionArgs<Context, CredentialUpgradeEvents, CredentialUpgradeEvents>) =>
  context.deps.store.dispatch(
    checkCurrentSession.success({ isSessionValid: false })
  );
