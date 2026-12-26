import { Body, IoButton } from "@io-app/design-system";
import I18n from "i18next";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { useIODispatch, useIOSelector } from "../../../../store/hooks";
import { WalletCard } from "../../../wallet/types";
import { itwSetDocumentOrder } from "../../common/store/actions/preferences";
import { itwCredentialNameResolverSelector } from "../../credentialsCatalogue/store/selectors";
import { moveDocument } from "../utils/documentOrder";

/** Keep reordering separate from the cards' normal tap and scroll gestures. */
export const ItwDocumentOrder = ({
  cards
}: {
  cards: ReadonlyArray<WalletCard>;
}) => {
  const [editing, setEditing] = useState(false);
  const dispatch = useIODispatch();
  const resolveName = useIOSelector(itwCredentialNameResolverSelector);
  const keys = cards.map(card => card.key);
  const label = editing
    ? I18n.t("features.itWallet.wallet.order.done")
    : I18n.t("features.itWallet.wallet.order.edit");

  return (
    <View style={styles.container}>
      <IoButton
        accessibilityLabel={label}
        label={label}
        onPress={() => setEditing(current => !current)}
        variant="link"
      />
      {editing &&
        cards.map((card, index) => {
          if (card.type !== "itw") {
            return null;
          }
          const name = resolveName(card.credentialType);
          const move = (direction: "up" | "down") =>
            dispatch(itwSetDocumentOrder(moveDocument(keys, index, direction)));
          return (
            <View key={card.key}>
              <Body>{name}</Body>
              <View style={styles.actions}>
                <IoButton
                  accessibilityLabel={I18n.t("features.itWallet.wallet.order.moveUp", {
                    document: name
                  })}
                  disabled={index === 0}
                  label={I18n.t("features.itWallet.wallet.order.up")}
                  onPress={() => move("up")}
                  variant="outline"
                />
                <IoButton
                  accessibilityLabel={I18n.t("features.itWallet.wallet.order.moveDown", {
                    document: name
                  })}
                  disabled={index === keys.length - 1}
                  label={I18n.t("features.itWallet.wallet.order.down")}
                  onPress={() => move("down")}
                  variant="outline"
                />
              </View>
            </View>
          );
        })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 16, marginHorizontal: 8 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 8 }
});
