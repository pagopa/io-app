import * as pot from "@pagopa/ts-commons/lib/pot";

import reducer from "..";
import { getNetworkError } from "../../../../../../utils/errors";
import { hidePaymentsReceiptAction } from "../../actions";

const receipt = {
  eventId: "a",
  amount: "12.00",
  isCart: false,
  isDebtor: false,
  isPayer: true,
  payeeName: "Comune",
  payeeTaxCode: "12345678901",
  noticeDate: "2025-01-02"
};
const other = { ...receipt, eventId: "b" };
const request = hidePaymentsReceiptAction.request({
  transactionId: "a",
  trigger: "swipe"
});
const failure = hidePaymentsReceiptAction.failure(
  getNetworkError(new Error("offline"))
);
const initial = {
  ...reducer(undefined, failure),
  transactions: pot.some([other, receipt]),
  latestTransactions: pot.some([receipt, other])
};

describe("receipt rollback", () => {
  it("restores both lists in their own order", () => {
    const hidden = reducer(initial, request);
    expect(hidden.transactions).toEqual(pot.some([other]));
    expect(hidden.latestTransactions).toEqual(pot.some([other]));
    expect(reducer(hidden, failure)).toEqual(initial);
  });

  it("keeps a replacement list received while hiding", () => {
    const hidden = reducer(initial, request);
    const updated = reducer({ ...hidden, transactions: pot.some([]) }, failure);
    expect(updated.transactions).toEqual(pot.some([]));
    expect(updated.latestTransactions).toEqual(initial.latestTransactions);
  });
});
