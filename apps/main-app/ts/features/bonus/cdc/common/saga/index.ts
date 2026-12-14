import { SagaIterator } from "redux-saga";
import { fork, put, select, takeEvery } from "typed-redux-saga/macro";

import { apiUrlPrefix } from "../../../../../config";
import { backendStatusLoadSuccess } from "../../../../../store/actions/backendStatus";
import { walletRemoveCards } from "../../../../wallet/store/actions/cards";
import { watchCdcWalletSaga } from "../../wallet/saga";
import { createCdcClient } from "../api/client";
import { isCdCWalletVisibilityEnabledSelector } from "../store/selectors/remoteConfig";

export function* handleCdcWalletVisibilityConfigChanged(): SagaIterator {
  const isCdcWalletVisibilityEnabled = yield* select(
    isCdCWalletVisibilityEnabledSelector
  );
  if (!isCdcWalletVisibilityEnabled) {
    yield* put(walletRemoveCards(["cdc_card"]));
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
    yield* put(walletRemoveCards(["cdc_card"]));
  }

  yield* takeEvery(
    backendStatusLoadSuccess,
    handleCdcWalletVisibilityConfigChanged
  );
}
