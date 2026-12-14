import { CitizenStatus } from "@io-app/api-types/generated/definitions/cdc/CitizenStatus";
import { testSaga } from "redux-saga-test-plan";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import {
  walletAddCards,
  walletRemoveCards
} from "../../../../../wallet/store/actions/cards";
import { getCdcStatusWallet } from "../../store/actions";
import { handleGetCdcStatusWallet } from "../handleGetCdcStatusWallet";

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

describe("handleGetCdcStatusWallet", () => {
  const request = getCdcStatusWallet.request();
  const getCdcStatus = jest.fn();

  it("removes the wallet card when the API returns 404", () => {
    testSaga(handleGetCdcStatusWallet, getCdcStatus, request)
      .next()
      .next({ _tag: "Right", right: { status: 404 } })
      .select()
      .next(stateWithCdcCard)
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
      .select()
      .next(stateWithCdcCard)
      .put(walletRemoveCards(["cdc_card"]))
      .next()
      .put(getCdcStatusWallet.cancel())
      .next()
      .isDone();
  });
});
