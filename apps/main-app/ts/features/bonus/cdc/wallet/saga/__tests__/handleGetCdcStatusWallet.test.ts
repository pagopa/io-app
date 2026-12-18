import { CitizenStatus } from "@io-app/api-types/generated/definitions/cdc/CitizenStatus";
import { testSaga } from "redux-saga-test-plan";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import {
  walletAddCards,
  walletRemoveCards
} from "../../../../../wallet/store/actions/cards";
import * as analytics from "../../../analytics";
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

  it("keeps the wallet card when the API returns an expired status", () => {
    const cdcInfo = {
      expiration_date: new Date("2000-01-01T00:00:00.000Z"),
      number_of_cards: 1
    };

    testSaga(handleGetCdcStatusWallet, getCdcStatus, request)
      .next()
      .next({
        _tag: "Right",
        right: {
          status: 200,
          value: cdcInfo
        }
      })
      .put(
        walletAddCards([
          {
            type: "cdc",
            category: "bonus",
            key: "cdc_card",
            ...cdcInfo
          }
        ])
      )
      .next()
      .put(getCdcStatusWallet.success(cdcInfo))
      .next()
      .call(analytics.trackCdcStatus)
      .next()
      .isDone();
  });
});
