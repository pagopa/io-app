import { testSaga } from "redux-saga-test-plan";

import { backendStatusLoadSuccess } from "../../../../../../store/actions/backendStatus";
import { walletRemoveCards } from "../../../../../wallet/store/actions/cards";
import { isCdCWalletVisibilityEnabledSelector } from "../../store/selectors/remoteConfig";
import { handleCdcWalletVisibilityConfigChanged, watchCdcSaga } from "../index";

describe("watchCdcSaga", () => {
  it("removes the wallet card immediately when the feature flag is disabled", () => {
    testSaga(watchCdcSaga, "session-token")
      .next()
      .select(isCdCWalletVisibilityEnabledSelector)
      .next(false)
      .put(walletRemoveCards(["cdc_card"]))
      .next()
      .takeEvery(
        backendStatusLoadSuccess,
        handleCdcWalletVisibilityConfigChanged
      )
      .next()
      .isDone();
  });

  it("removes the wallet card when an updated remote config disables the feature", () => {
    testSaga(handleCdcWalletVisibilityConfigChanged)
      .next()
      .select(isCdCWalletVisibilityEnabledSelector)
      .next(false)
      .put(walletRemoveCards(["cdc_card"]))
      .next()
      .isDone();
  });

  it("keeps the wallet card when the updated remote config enables the feature", () => {
    testSaga(handleCdcWalletVisibilityConfigChanged)
      .next()
      .select(isCdCWalletVisibilityEnabledSelector)
      .next(true)
      .next()
      .isDone();
  });
});
