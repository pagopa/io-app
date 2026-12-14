import { testSaga } from "redux-saga-test-plan";

import { walletRemoveCards } from "../../../../../wallet/store/actions/cards";
import { getCdcStatusWallet } from "../../store/actions";
import { handleGetCdcStatusWallet } from "../handleGetCdcStatusWallet";

describe("handleGetCdcStatusWallet", () => {
  const request = getCdcStatusWallet.request();
  const getCdcStatus = jest.fn();

  it("removes the wallet card when the API returns 404", () => {
    testSaga(handleGetCdcStatusWallet, getCdcStatus, request)
      .next()
      .next({ _tag: "Right", right: { status: 404 } })
      .put(walletRemoveCards(["cdc_card"]))
      .next()
      .put(getCdcStatusWallet.cancel())
      .next()
      .isDone();
  });

  it("removes the expired wallet card", () => {
    testSaga(handleGetCdcStatusWallet, getCdcStatus, request)
      .next()
      .next({
        _tag: "Right",
        right: {
          status: 200,
          value: {
            expiration_date: new Date("2000-01-01T00:00:00.000Z"),
            number_of_cards: 1
          }
        }
      })
      .put(walletRemoveCards(["cdc_card"]))
      .next()
      .put(getCdcStatusWallet.cancel())
      .next()
      .isDone();
  });
});
