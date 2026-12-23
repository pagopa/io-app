import { NoticeDetailResponse } from "@io-app/api-types/generated/definitions/pagopa/biz-events/NoticeDetailResponse";
import { NoticeListItem } from "@io-app/api-types/generated/definitions/pagopa/biz-events/NoticeListItem";
import * as pot from "@pagopa/ts-commons/lib/pot";
import { getType } from "typesafe-actions";

import { Action } from "../../../../../store/actions/types";
import { NetworkError } from "../../../../../utils/errors";
import { ReceiptDownloadFailure } from "../../types";
import { filterTransactionsByIdAndGetIndex } from "../../utils";
import {
  getPaymentsLatestReceiptAction,
  getPaymentsReceiptAction,
  getPaymentsReceiptDetailsAction,
  getPaymentsReceiptDownloadAction,
  hidePaymentsReceiptAction,
  PaymentsTransactionReceiptInfoPayload,
  setNeedsHomeListRefreshAction
} from "../actions";

export type ReceiptTransactionState = {
  cancelTransactionRecord: pot.Pot<CancelTransactionRecord, NetworkError>;
  details: pot.Pot<NoticeDetailResponse, NetworkError>;
  latestTransactions: pot.Pot<ReadonlyArray<NoticeListItem>, NetworkError>;
  latestTransactionsContinuationToken?: string;
  needsHomeListRefresh: boolean;
  receiptDocument: pot.Pot<
    PaymentsTransactionReceiptInfoPayload,
    NetworkError | ReceiptDownloadFailure
  >;
  transactions: pot.Pot<ReadonlyArray<NoticeListItem>, NetworkError>;
};

type ReceiptList = ReceiptTransactionState["transactions"];

type ListChange = {
  before: ReceiptList;
  after: ReceiptList;
};

type CancelTransactionRecord = {
  transactions: ListChange;
  latestTransactions: ListChange;
};

const hideFromList = (before: ReceiptList, id: string): ListChange => {
  const { filteredTransactions, removedIndices } =
    filterTransactionsByIdAndGetIndex(before, id);
  return {
    before,
    after: removedIndices.length
      ? pot.map(before, () => filteredTransactions)
      : before
  };
};

// Never overwrite a newer response or a different category on failure.
const rollback = (current: ReceiptList, change: ListChange) =>
  current === change.after ? change.before : current;

const INITIAL_STATE: ReceiptTransactionState = {
  transactions: pot.noneLoading,
  latestTransactions: pot.none,
  latestTransactionsContinuationToken: undefined,
  details: pot.noneLoading,
  receiptDocument: pot.none,
  cancelTransactionRecord: pot.none,
  needsHomeListRefresh: false
};

// oxlint-disable-next-line complexity
const reducer = (
  state: ReceiptTransactionState = INITIAL_STATE,
  action: Action
): ReceiptTransactionState => {
  switch (action.type) {
    case getType(getPaymentsLatestReceiptAction.cancel):
      return {
        ...state,
        latestTransactions: pot.none
      };
    case getType(getPaymentsLatestReceiptAction.failure):
      return {
        ...state,
        latestTransactions: pot.toError(
          state.latestTransactions,
          action.payload
        )
      };
    // GET LATEST TRANSACTIONS LIST
    case getType(getPaymentsLatestReceiptAction.request):
      return {
        ...state,
        latestTransactions: pot.toLoading(state.latestTransactions)
      };
    case getType(getPaymentsLatestReceiptAction.success):
      return {
        ...state,
        latestTransactions: pot.some(action.payload.data || []),
        latestTransactionsContinuationToken: action.payload.continuationToken
      };
    case getType(getPaymentsReceiptAction.cancel):
      return {
        ...state,
        transactions: pot.none
      };
    case getType(getPaymentsReceiptAction.failure):
      return {
        ...state,
        transactions: pot.toError(state.transactions, action.payload)
      };
    // GET TRANSACTIONS LIST
    case getType(getPaymentsReceiptAction.request):
      const transactions = action.payload.firstLoad
        ? pot.noneLoading
        : pot.toLoading(state.transactions);
      return {
        ...state,
        transactions
      };
    case getType(getPaymentsReceiptAction.success):
      const previousTransactions = pot.getOrElse(state.transactions, []);
      const maybeTransactions = action.payload.data || [];
      return {
        ...state,
        transactions: !action.payload.appendElements
          ? pot.some([...previousTransactions, ...maybeTransactions])
          : pot.some(maybeTransactions),
        needsHomeListRefresh: false
      };
    case getType(getPaymentsReceiptDetailsAction.cancel):
      return {
        ...state,
        details: pot.none
      };
    case getType(getPaymentsReceiptDetailsAction.failure):
      return {
        ...state,
        details: pot.toError(state.details, action.payload)
      };
    // GET BIZ-EVENTS TRANSACTION DETAILS
    case getType(getPaymentsReceiptDetailsAction.request):
      return {
        ...state,
        details: pot.toLoading(state.details)
      };
    case getType(getPaymentsReceiptDetailsAction.success):
      return {
        ...state,
        details: pot.some(action.payload)
      };
    case getType(getPaymentsReceiptDownloadAction.cancel):
      return {
        ...state,
        receiptDocument: pot.none
      };
    case getType(getPaymentsReceiptDownloadAction.failure):
      return {
        ...state,
        receiptDocument: pot.toError(state.receiptDocument, action.payload)
      };
    // GET BIZ-EVENTS TRANSACTION RECEIPT PDF
    case getType(getPaymentsReceiptDownloadAction.request):
      return {
        ...state,
        receiptDocument: pot.noneLoading
      };
    case getType(getPaymentsReceiptDownloadAction.success):
      return {
        ...state,
        receiptDocument: pot.some(action.payload)
      };
    case getType(hidePaymentsReceiptAction.failure): {
      const restoreValue = pot.getOrElse(state.cancelTransactionRecord, null);
      if (!restoreValue) {
        return state;
      }

      return {
        ...state,
        transactions: rollback(state.transactions, restoreValue.transactions),
        latestTransactions: rollback(
          state.latestTransactions,
          restoreValue.latestTransactions
        ),
        cancelTransactionRecord: pot.none
      };
    }
    case getType(hidePaymentsReceiptAction.success):
      return { ...state, cancelTransactionRecord: pot.none };
    case getType(hidePaymentsReceiptAction.request): {
      const { transactionId } = action.payload;
      const transactions = hideFromList(state.transactions, transactionId);
      const latestTransactions = hideFromList(
        state.latestTransactions,
        transactionId
      );
      return {
        ...state,
        cancelTransactionRecord: pot.some({ transactions, latestTransactions }),
        transactions: transactions.after,
        latestTransactions: latestTransactions.after
      };
    }
    case getType(setNeedsHomeListRefreshAction): {
      return {
        ...state,
        needsHomeListRefresh: action.payload
      };
    }
  }
  return state;
};

export default reducer;
