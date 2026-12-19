import { CitizenStatus } from "@io-app/api-types/generated/definitions/cdc/CitizenStatus";
import { testSaga } from "redux-saga-test-plan";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { backendStatusLoadSuccess } from "../../../../../../store/actions/backendStatus";
import { appReducer } from "../../../../../../store/reducers";
import { isCdcAppVersionSupportedSelector } from "../../../../../../store/reducers/backendStatus/remoteConfig";
import {
  walletAddCards,
  walletRemoveCards
} from "../../../../../wallet/store/actions/cards";
import { isCdCWalletVisibilityEnabledSelector } from "../../store/selectors/remoteConfig";
import { handleCdcWalletVisibilityConfigChanged, watchCdcSaga } from "../index";

const cdcCard = {
  type: "cdc",
  category: "bonus",
  key: "cdc_card",
  expiration_date: new Date("2099-01-01T00:00:00.000Z"),
  number_of_cards: 1
} as const satisfies CitizenStatus & {
  category: "bonus";
  key: string;
  type: "cdc";
};

const stateWithCdcCard = appReducer(
  appReducer(undefined, applicationChangeState("active")),
  walletAddCards([cdcCard])
);
const stateWithoutCdcCard = appReducer(
  undefined,
  applicationChangeState("active")
);

describe("watchCdcSaga", () => {
  it("removes the wallet card immediately when the feature flag is disabled", () => {
    testSaga(watchCdcSaga, "session-token")
      .next()
      .select(isCdcAppVersionSupportedSelector)
      .next(false)
      .select(isCdCWalletVisibilityEnabledSelector)
      .next(true)
      .select()
      .next(stateWithCdcCard)
      .put(walletRemoveCards(["cdc_card"]))
      .next()
      .takeEvery(
        backendStatusLoadSuccess,
        handleCdcWalletVisibilityConfigChanged
      )
      .next()
      .isDone();
  });

  it("removes the wallet card when app version support is disabled", () => {
    testSaga(handleCdcWalletVisibilityConfigChanged)
      .next()
      .select(isCdcAppVersionSupportedSelector)
      .next(false)
      .select(isCdCWalletVisibilityEnabledSelector)
      .next(true)
      .select()
      .next(stateWithCdcCard)
      .put(walletRemoveCards(["cdc_card"]))
      .next()
      .isDone();
  });

  it("removes the wallet card when wallet visibility is disabled", () => {
    testSaga(handleCdcWalletVisibilityConfigChanged)
      .next()
      .select(isCdcAppVersionSupportedSelector)
      .next(true)
      .select(isCdCWalletVisibilityEnabledSelector)
      .next(false)
      .select()
      .next(stateWithCdcCard)
      .put(walletRemoveCards(["cdc_card"]))
      .next()
      .isDone();
  });

  it("does not dispatch a removal when the wallet card is already absent", () => {
    testSaga(handleCdcWalletVisibilityConfigChanged)
      .next()
      .select(isCdcAppVersionSupportedSelector)
      .next(false)
      .select(isCdCWalletVisibilityEnabledSelector)
      .next(false)
      .select()
      .next(stateWithoutCdcCard)
      .isDone();
  });

  it("keeps the wallet card when the updated remote config enables the feature", () => {
    testSaga(handleCdcWalletVisibilityConfigChanged)
      .next()
      .select(isCdcAppVersionSupportedSelector)
      .next(true)
      .select(isCdCWalletVisibilityEnabledSelector)
      .next(true)
      .next()
      .isDone();
  });
});
