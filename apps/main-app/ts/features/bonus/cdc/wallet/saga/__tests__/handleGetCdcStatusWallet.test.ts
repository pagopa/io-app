import { testSaga } from "redux-saga-test-plan";

import { walletRemoveCards } from "../../../../../wallet/store/actions/cards";
import { getCdcStatusWallet } from "../../store/actions";
import { handleGetCdcStatusWallet } from "../handleGetCdcStatusWallet";

it("removes the CdC card and its placeholder when the status is not found", () => {
  testSaga(handleGetCdcStatusWallet, jest.fn(), getCdcStatusWallet.request())
    .next()
    .next({ _tag: "Right", right: { status: 404 } })
    .put(walletRemoveCards(["cdc_card"]))
    .next()
    .put(getCdcStatusWallet.cancel())
    .next()
    .isDone();
});
