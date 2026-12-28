import { NoticeListItem } from "@io-app/api-types/generated/definitions/pagopa/biz-events/NoticeListItem";
import { IoButton, VSpacer } from "@io-app/design-system";
import { File, Paths } from "expo-file-system";
import { shareAsync } from "expo-sharing";
import I18n from "i18next";
import { useState } from "react";
import { Alert, TextInput } from "react-native";

import { receiptCsv } from "../utils/receiptCsv";

type Props = {
  receipts: ReadonlyArray<NoticeListItem>;
};

export const ReceiptExport = ({ receipts }: Props) => {
  const [year, setYear] = useState("");
  const [busy, setBusy] = useState(false);
  const label = I18n.t("features.payments.transactions.csv.share");
  const hint = I18n.t("features.payments.transactions.csv.year");

  const share = async () => {
    if (busy) {
      return;
    }
    setBusy(true);
    try {
      const csv = receiptCsv(
        receipts,
        [
          I18n.t("features.payments.transactions.csv.date"),
          I18n.t("features.payments.transactions.csv.amount"),
          I18n.t("features.payments.transactions.csv.recipient")
        ],
        year
      );
      if (!csv) {
        Alert.alert(I18n.t("features.payments.transactions.csv.empty"));
        return;
      }
      const file = new File(Paths.cache, `ricevute-${Date.now()}.csv`);
      file.create();
      try {
        file.write(csv);
        await shareAsync(file.uri, {
          mimeType: "text/csv",
          UTI: "public.comma-separated-values-text",
          dialogTitle: label
        });
      } finally {
        // Android recipients may open the URI after the chooser closes.
        setTimeout(() => {
          try {
            if (file.exists) {
              file.delete();
            }
          } catch {
            // The cache may already have been cleared.
          }
        }, 60000);
      }
    } catch {
      Alert.alert(I18n.t("features.payments.transactions.csv.error"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <TextInput
        accessibilityLabel={hint}
        keyboardType="number-pad"
        maxLength={4}
        onChangeText={value => setYear(value.replace(/\D/g, ""))}
        placeholder={hint}
        style={{ minHeight: 48 }}
        value={year}
      />
      <IoButton
        disabled={busy || (year.length > 0 && year.length !== 4)}
        label={label}
        variant="outline"
        onPress={() => void share()}
      />
      <VSpacer size={16} />
    </>
  );
};
