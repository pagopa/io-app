import { NoticeListItem } from "@io-app/api-types/generated/definitions/pagopa/biz-events/NoticeListItem";
import { format } from "date-fns";

const quote = (value: string) => {
  const safe = /^[\s\u0000-\u001f]*[=+@-]/.test(value) ? "'" + value : value;
  return '"' + safe.replace(/"/g, '""') + '"';
};

export const receiptCsv = (
  receipts: ReadonlyArray<NoticeListItem>,
  headers: readonly [string, string, string],
  year: string
): string | undefined => {
  const rows = receipts
    .filter(
      item =>
        !year ||
        (item.noticeDate !== undefined &&
          String(new Date(item.noticeDate).getFullYear()) === year)
    )
    .map(item => {
      const date = item.noticeDate ? new Date(item.noticeDate) : undefined;
      const amount = item.amount ?? "";
      return [
        date && Number.isFinite(date.getTime())
          ? format(date, "DD/MM/YYYY HH:mm")
          : "",
        /^-?\d+(?:[.,]\d+)?$/.test(amount)
          ? amount.replace(".", ",")
          : quote(amount),
        quote(item.payeeName ?? "")
      ].join(";");
    });

  return rows.length
    ? "\uFEFF" + [headers.map(quote).join(";"), ...rows].join("\r\n")
    : undefined;
};
