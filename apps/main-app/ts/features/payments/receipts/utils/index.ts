import { InfoNotice } from "@io-app/api-types/generated/definitions/pagopa/biz-events/InfoNotice";
import { NoticeListItem } from "@io-app/api-types/generated/definitions/pagopa/biz-events/NoticeListItem";
import * as pot from "@pagopa/ts-commons/lib/pot";
import { ResponseHeaders } from "@pagopa/ts-commons/lib/requests";
import * as E from "fp-ts/lib/Either";
import { pipe } from "fp-ts/lib/function";
import * as O from "fp-ts/lib/Option";
import I18n from "i18next";
import { SectionListData } from "react-native";

import { OperationResultScreenContentProps } from "../../../../components/screens/OperationResultScreenContent";
import { NetworkError } from "../../../../utils/errors";
import { capitalizeTextName } from "../../../../utils/strings";
import {
  DownloadReceiptOutcomeErrorEnum,
  ReceiptDownloadFailure
} from "../types";
import { ReceiptsHeaders } from "./types";

export const RECEIPT_DOCUMENT_TYPE_PREFIX = "data:application/pdf;base64,";

/**
 * Function that groups the transactions by month and returns an array of
 * objects with the month as title and the transactions as data
 *
 * - The year is shown only if it's different from the current year
 */
export const groupTransactionsByMonth = (
  transactions: ReadonlyArray<NoticeListItem>
): Array<SectionListData<NoticeListItem>> => {
  const groups = transactions.reduce(
    (acc, element) => {
      if (element.noticeDate !== undefined) {
        const isCurrentYear =
          new Date().getFullYear() ===
          new Date(element.noticeDate).getFullYear();
        const month = new Date(element.noticeDate).toLocaleString("default", {
          month: "long",
          year: isCurrentYear ? undefined : "numeric"
        });
        return {
          ...acc,
          [month]: [...(acc[month] || []), element]
        };
      }
      return acc;
    },
    {} as { [month: string]: Array<NoticeListItem> }
  );

  return Object.keys(groups).map(month => ({
    title: month,
    data: groups[month]
  }));
};

// This function formats the text of the amount that is a string composed by "1000.00" in the format "1.000,00 €" allowing only two decimal digits
export const formatAmountText = (amount: string): string => {
  const normalizedAmount = amount.replace(",", ".");
  const amountNumber = parseFloat(normalizedAmount);
  if (isNaN(amountNumber)) {
    return "";
  }
  return amountNumber.toLocaleString("it-IT", {
    style: "currency",
    currency: "EUR",
    useGrouping: true,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

export const byteArrayToBase64 = (byteArray: Uint8Array): string => {
  // Convert Uint8Array to Buffer
  const buffer = Buffer.from(byteArray);

  // Convert Buffer to Base64 string
  return buffer.toString("base64");
};

/** Function that returns the payer info label formatted as "name\n(taxCode)" */
export const getPayerInfoLabel = (payer: InfoNotice["payer"]): string => {
  if (!payer) {
    return "";
  }

  const name = payer.name ? capitalizeTextName(payer.name).trim() : "";
  const taxCode = payer.taxCode ? payer.taxCode.trim() : "";

  const payerInfo = name ? (taxCode ? `${name}\n(${taxCode})` : name) : taxCode;

  return payerInfo.trim();
};

const parseReceiptDecimal = (value: string): number | undefined => {
  const normalized = value.trim().replace(",", ".");
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized)) {
    return undefined;
  }
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : undefined;
};

/**
 * Function that calculates the total amount of a transaction by summing the
 * amount and the fee
 */
export const calculateTotalAmount = (
  transactionInfo?: InfoNotice
): string | undefined => {
  if (!transactionInfo || !transactionInfo.amount) {
    return undefined;
  }

  const amount = parseReceiptDecimal(transactionInfo.amount);
  const feeText = transactionInfo.fee?.trim();
  const fee = feeText ? parseReceiptDecimal(feeText) : 0;
  if (amount === undefined || fee === undefined) {
    return undefined;
  }

  const total = amount + fee;
  return Number.isFinite(total) ? total.toFixed(2) : undefined;
};

/**
 * Filters transactions by a given transaction ID and returns the filtered
 * transactions along with indices of removed transactions.
 *
 * For cart transactions:
 *
 * - Payer carts (eventId ends with _CART_): removes all transactions with that
 *   prefix
 * - Debtor carts (eventId contains _CART_<id-biz>): removes only the exact match
 *
 * @param transactions - A potential array of NoticeListItem objects wrapped in
 *   a Pot, which may contain a NetworkError.
 * @param transactionId - The ID of the transaction to filter out.
 * @returns An object containing:
 *
 *   - `filteredTransactions`: An array of NoticeListItem objects excluding the
 *     transaction(s) with the given ID.
 *   - `removedIndices`: Array of indices of removed transactions in the original
 *     array.
 */
export const filterTransactionsByIdAndGetIndex = (
  transactions: pot.Pot<ReadonlyArray<NoticeListItem>, NetworkError>,
  transactionId: string
): {
  filteredTransactions: Array<NoticeListItem>;
  removedIndices: Array<number>;
} => {
  const transactionList = pot.getOrElse(transactions, []);
  const isPayerCart = transactionId.endsWith("_CART_");
  const removedIndices: Array<number> = [];

  const filteredTransactions = transactionList.filter((transaction, index) => {
    const shouldRemove = isPayerCart
      ? transaction.eventId.startsWith(transactionId)
      : transaction.eventId === transactionId;

    if (shouldRemove) {
      // eslint-disable-next-line functional/immutable-data
      removedIndices.push(index);
      return false;
    }
    return true;
  });

  return { filteredTransactions, removedIndices };
};

/**
 * Restores multiple transactions at their original indices. Rebuilds the
 * complete array by placing removed items at their original positions.
 *
 * @param filteredTransactions - The current filtered array (without removed
 *   items).
 * @param removedIndices - Array of original indices where items were removed.
 * @param removedItems - Array of items that were removed.
 * @returns The restored array with all items in their original positions.
 */
export const restoreTransactionsToOriginalOrder = (
  filteredTransactions: ReadonlyArray<NoticeListItem>,
  removedIndices: Array<number>,
  removedItems: Array<NoticeListItem>
): Array<NoticeListItem> => {
  // Create a map of removed indices to items for lookup
  const removedMap = new Map<number, NoticeListItem>();
  removedIndices.forEach((index, i) => {
    removedMap.set(index, removedItems[i]);
  });
  const totalLength = filteredTransactions.length + removedIndices.length;
  const result: Array<NoticeListItem> = [];
  // eslint-disable-next-line functional/no-let
  let filteredIdx = 0;

  Array.from({ length: totalLength }, (_, i) => {
    const removedItem = removedMap.get(i);
    if (removedItem !== undefined) {
      // eslint-disable-next-line functional/immutable-data
      result.push(removedItem);
    } else if (filteredIdx < filteredTransactions.length) {
      // eslint-disable-next-line functional/immutable-data
      result.push(filteredTransactions[filteredIdx]);
      filteredIdx += 1;
    }
  });

  return result;
};

export const removeAsterisks = (text: string): string =>
  text.replace(/\*/g, "");

export const isValidPspName = (pspName: string | undefined): boolean =>
  pipe(
    pspName,
    O.fromNullable,
    O.map(name => name !== "-"),
    O.getOrElse(() => false)
  );

export const mapDownloadReceiptErrorToOutcomeProps = (
  error: NetworkError | ReceiptDownloadFailure | undefined,
  onClose: () => void,
  handleContactSupport: () => void
): OperationResultScreenContentProps => {
  const errorCode = error && "code" in error ? error.code : undefined;

  const supportAction = {
    label: I18n.t("wallet.payment.support.supportTitle"),
    onPress: handleContactSupport,
    testID: "contact-support-button"
  };

  const closeAction = {
    label: I18n.t("global.buttons.close"),
    onPress: onClose
  };

  switch (errorCode) {
    case DownloadReceiptOutcomeErrorEnum.AT_404_001:
    case DownloadReceiptOutcomeErrorEnum.BZ_404_003:
      return {
        title: I18n.t("features.payments.transactions.receipt.error.404.title"),
        subtitle: I18n.t(
          "features.payments.transactions.receipt.error.404.subtitle"
        ),
        pictogram: "searchLens",
        action: closeAction,
        secondaryAction: supportAction
      };
    case DownloadReceiptOutcomeErrorEnum.GN_400_003:
      return {
        title: I18n.t("features.payments.transactions.receipt.error.400.title"),
        subtitle: I18n.t(
          "features.payments.transactions.receipt.error.400.subtitle"
        ),
        pictogram: "attention",
        action: supportAction,
        secondaryAction: closeAction
      };
    case DownloadReceiptOutcomeErrorEnum.FG_000_001:
    case DownloadReceiptOutcomeErrorEnum.GN_500_001:
    case DownloadReceiptOutcomeErrorEnum.GN_500_002:
    case DownloadReceiptOutcomeErrorEnum.GN_500_003:
    case DownloadReceiptOutcomeErrorEnum.GN_500_004:
    case DownloadReceiptOutcomeErrorEnum.UN_500_000:
    default:
      return {
        title: I18n.t("features.payments.transactions.receipt.error.500.title"),
        subtitle: I18n.t(
          "features.payments.transactions.receipt.error.500.subtitle"
        ),
        pictogram: "umbrella",
        action: closeAction
      };
  }
};

export const getReceiptContinuationToken = (
  responseHeaders: ResponseHeaders<"x-continuation-token" | "X-Request-Id">
) =>
  pipe(
    responseHeaders,
    ReceiptsHeaders.decode,
    E.map(headers => headers.map["x-continuation-token"]),
    E.getOrElseW(() => undefined)
  );
