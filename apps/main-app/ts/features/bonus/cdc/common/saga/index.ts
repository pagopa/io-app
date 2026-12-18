import { SagaIterator } from "redux-saga";
import { fork, select, takeEvery } from "typed-redux-saga/macro";

import { apiUrlPrefix } from "../../../../../config";
import { backendStatusLoadSuccess } from "../../../../../store/actions/backendStatus";
import { isCdcAppVersionSupportedSelector } from "../../../../../store/reducers/backendStatus/remoteConfig";
import { handleRemoveMissingCards } from "../../../../wallet/saga/handleRemoveMissingCards";
import { watchCdcWalletSaga } from "../../wallet/saga";
import { createCdcClient } from "../api/client";

export function* handleCdcAppVersionSupportChanged(): SagaIterator {
  const isCdcAppVersionSupported = yield* select(
    isCdcAppVersionSupportedSelector
  );
  if (!isCdcAppVersionSupported) {
    yield* handleRemoveMissingCards(new Set<string>(), "cdc");
  }
}

export function* watchCdcSaga(sessionToken: string): SagaIterator {
  const cdcClient = createCdcClient(apiUrlPrefix, sessionToken);

  const isCdcAppVersionSupported = yield* select(
    isCdcAppVersionSupportedSelector
  );
  if (isCdcAppVersionSupported) {
    yield* fork(watchCdcWalletSaga, cdcClient);
  } else {
    yield* handleRemoveMissingCards(new Set<string>(), "cdc");
  }

  yield* takeEvery(backendStatusLoadSuccess, handleCdcAppVersionSupportChanged);
}
