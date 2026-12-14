import { SagaIterator } from "redux-saga";
import { fork, select, takeEvery } from "typed-redux-saga/macro";

import { apiUrlPrefix } from "../../../../../config";
import { backendStatusLoadSuccess } from "../../../../../store/actions/backendStatus";
import { handleRemoveMissingCards } from "../../../../wallet/saga/handleRemoveMissingCards";
import { watchCdcWalletSaga } from "../../wallet/saga";
import { createCdcClient } from "../api/client";
import { isCdCWalletVisibilityEnabledSelector } from "../store/selectors/remoteConfig";

export function* handleCdcWalletVisibilityConfigChanged(): SagaIterator {
  const isCdcWalletVisibilityEnabled = yield* select(
    isCdCWalletVisibilityEnabledSelector
  );
  if (!isCdcWalletVisibilityEnabled) {
    yield* handleRemoveMissingCards(new Set<string>(), "cdc");
  }
}

export function* watchCdcSaga(sessionToken: string): SagaIterator {
  const cdcClient = createCdcClient(apiUrlPrefix, sessionToken);

  const isCdcWalletVisibilityEnabled = yield* select(
    isCdCWalletVisibilityEnabledSelector
  );
  if (isCdcWalletVisibilityEnabled) {
    yield* fork(watchCdcWalletSaga, cdcClient);
  } else {
    yield* handleRemoveMissingCards(new Set<string>(), "cdc");
  }

  yield* takeEvery(
    backendStatusLoadSuccess,
    handleCdcWalletVisibilityConfigChanged
  );
}
