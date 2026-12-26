import { Errors } from "@pagopa/io-react-native-wallet";
import { all, call, put, select } from "typed-redux-saga/macro";
import { ActionType } from "typesafe-actions";

import { ReduxSagaEffect } from "../../../../types/utils";
import { trackItwStatusCredentialAssertionFailure } from "../../analytics";
import { syncItwAnalyticsProperties } from "../../analytics/saga";
import { getMixPanelCredential } from "../../analytics/utils";
import {
  itwUnverifiedCredentialsCounterReset,
  itwUnverifiedCredentialsCounterUp
} from "../../common/store/actions/securePreferences";
import {
  selectItwEnv,
  selectItwSpecsVersion
} from "../../common/store/selectors/environment";
import { itwUnverifiedCredentialsCounterLimitReached } from "../../common/store/selectors/securePreferences";
import { getEnv } from "../../common/utils/environment";
import {
  getCredentialStatusAssertion,
  shouldRequestStatusAssertion
} from "../../common/utils/itwCredentialStatusAssertionUtils";
import { getRepresentativeVaultId } from "../../common/utils/itwCredentialUtils";
import { statusAssertionFailure } from "../../common/utils/itwFailureUtils";
import { getIoWallet } from "../../common/utils/itwIoWallet";
import { CredentialType } from "../../common/utils/itwMocksUtils";
import { CredentialMetadata } from "../../common/utils/itwTypesUtils";
import {
  itwLifecycleIsITWalletValidSelector,
  itwLifecycleIsValidSelector
} from "../../lifecycle/store/selectors";
import {
  itwCredentialsRefreshStatusByType,
  itwCredentialsStore
} from "../store/actions";
import {
  itwCredentialsAllSelector,
  itwCredentialsEidSelector,
  itwCredentialSelector
} from "../store/selectors";
import { CredentialsVault } from "../utils/vault";

const { isIssuerResponseError, IssuerResponseErrorCodes: Codes } = Errors;

/**
 * This saga is responsible to check the status assertion for each credential in
 * the wallet.
 */
export function* checkCredentialsStatusAssertion() {
  const isWalletValid = yield* select(itwLifecycleIsValidSelector);
  const itwVersion = yield* select(selectItwSpecsVersion);

  // Credentials can be requested only when the wallet is valid, i.e. the eID was issued
  if (!isWalletValid) {
    return;
  }

  if (!getIoWallet(itwVersion).CredentialStatus.statusAssertion.isSupported) {
    return;
  }

  const credentials = yield* select(itwCredentialsAllSelector);
  const credentialsToCheck = Object.values(credentials).filter(
    shouldRequestStatusAssertion
  );

  if (credentialsToCheck.length === 0) {
    return;
  }

  const updatedCredentials = yield* all(
    credentialsToCheck.map(credential =>
      call(updateCredentialStatusAssertionSaga, credential)
    )
  );

  const eid = updatedCredentials.find(
    c => c.credentialType === CredentialType.PID
  );
  // A transient failure must neither clear a revocation nor affect the document retry counter.
  if (eid && eid.validity?.status !== "unknown") {
    const currentEid = yield* select(itwCredentialsEidSelector);
    // The user may have renewed or removed the eID during the request.
    if (currentEid?.keyTag === eid.keyTag) {
      yield* put(itwCredentialsStore([eid]));
    }
  }

  const documents = updatedCredentials.filter(
    c => c.credentialType !== CredentialType.PID
  );
  if (!documents.length) {
    return;
  }
  const failedCredentials = documents.filter(
    c => c.validity?.status === "unknown"
  );

  const successfulCredentials = documents.filter(
    c => c.validity?.status !== "unknown"
  );

  const hasFailures = failedCredentials.length > 0;
  const hasSuccesses = successfulCredentials.length > 0;

  const isLimitReached = yield* select(
    itwUnverifiedCredentialsCounterLimitReached
  );

  if (hasSuccesses) {
    yield* put(itwCredentialsStore(successfulCredentials));
  }

  if (hasFailures) {
    if (isLimitReached) {
      yield* put(itwCredentialsStore(failedCredentials));
    } else {
      yield* put(itwUnverifiedCredentialsCounterUp());
    }
  } else {
    yield* put(itwUnverifiedCredentialsCounterReset());
  }

  yield* call(syncItwAnalyticsProperties);
}

/**
 * Saga that updates a specific credential status assertion without additional
 * logic. It is triggered by the user when the credential status is unknown.
 */
export function* handleCredentialStatusAssertionRetry(
  action: ActionType<typeof itwCredentialsRefreshStatusByType>
) {
  const credential = yield* select(itwCredentialSelector(action.payload));

  if (credential !== undefined) {
    const updatedCredential = yield* call(
      updateCredentialStatusAssertionSaga,
      credential
    );
    yield* put(itwCredentialsStore([updatedCredential]));
  }
}

export function* updateCredentialStatusAssertionSaga(
  metadata: CredentialMetadata
): Generator<ReduxSagaEffect, CredentialMetadata> {
  const env = yield* select(selectItwEnv);
  const itwVersion = yield* select(selectItwSpecsVersion);
  const isItwL3 = yield* select(itwLifecycleIsITWalletValidSelector);
  const mixpanelCredential = getMixPanelCredential(
    metadata.credentialType,
    isItwL3
  );
  try {
    const credential = yield* call(() =>
      CredentialsVault.get(getRepresentativeVaultId(metadata))
    );
    if (!credential) {
      throw new Error(
        `Credential with id ${metadata.credentialId} not found in secure storage`
      );
    }

    const { parsedStatusAssertion } = yield* call(
      getCredentialStatusAssertion,
      { metadata, credential },
      getEnv(env),
      itwVersion
    );
    return {
      ...metadata,
      validity: {
        type: "status_assertion",
        status: "valid",
        statusAssertion: parsedStatusAssertion
      }
    };
  } catch (e) {
    if (isIssuerResponseError(e, Codes.CredentialInvalidStatus)) {
      const parsed = statusAssertionFailure.safeParse(e.reason);
      const errorCode = parsed.success ? parsed.data.error : undefined;

      trackItwStatusCredentialAssertionFailure({
        credential: mixpanelCredential,
        credential_status: errorCode || "invalid"
      });

      return {
        ...metadata,
        validity: { type: "status_assertion", status: "invalid", errorCode }
      };
    }
    // We do not have enough information on the status, the error was unexpected
    trackItwStatusCredentialAssertionFailure({
      credential: mixpanelCredential,
      credential_status: "unknown",
      reason: e instanceof Error ? e.message : e
    });

    return {
      ...metadata,
      validity: { type: "status_assertion", status: "unknown" }
    };
  }
}
