import { Body, IOButton, IODimensions, Pictogram } from "@io-app/design-system";
import { useFocusEffect } from "@react-navigation/native";
import I18n from "i18next";
import { useCallback } from "react";
import { StyleSheet, View } from "react-native";

import ItwDeckImage from "../../../../img/features/itWallet/brand/itw_deck_wallet.svg";
import { useCurrentRouteName } from "../../../navigation/NavigationService";
import { useIONavigation } from "../../../navigation/params/AppParamsList";
import { useIOSelector } from "../../../store/hooks";
import {
  trackItwDiscoveryNewUser,
  trackWalletAdd
} from "../../itwallet/analytics";
import { PoweredByItWalletText } from "../../itwallet/common/components/PoweredByItWalletText";
import { itwIsL3EnabledSelector } from "../../itwallet/common/store/selectors";
import { ITW_ROUTES } from "../../itwallet/navigation/routes";

const WalletEmptyScreenContent = () => {
  const navigation = useIONavigation();
  const currentRouteName = useCurrentRouteName();
  const isItWalletEnabled = useIOSelector(itwIsL3EnabledSelector);

  useFocusEffect(
    useCallback(() => {
      if (isItWalletEnabled) {
        trackItwDiscoveryNewUser();
      }
    }, [isItWalletEnabled])
  );

  const handleAddToWalletButtonPress = () => {
    trackWalletAdd("main_cta");
    if (isItWalletEnabled) {
      navigation.navigate(ITW_ROUTES.MAIN, {
        screen: ITW_ROUTES.DISCOVERY.INFO,
        params: { level: "l3" }
      });
      return;
    }
    navigation.navigate(ITW_ROUTES.MAIN, {
      screen: ITW_ROUTES.ONBOARDING,
      params: { entryPoint: currentRouteName }
    });
  };

  // For user with IT-Wallet enabled we show a different empty state with the new
  // brand identity. To be removed once IT-Wallet is generally available.
  if (isItWalletEnabled) {
    return (
      <View
        style={styles.container}
        testID="walletEmptyScreenContentItWalletTestID"
      >
        <ItwDeckImage height={80} width={140} />
        <Body style={styles.text} weight="Regular">
          {I18n.t("features.wallet.home.screen.emptyMessage")}
        </Body>
        <IOButton
          fullWidth
          label={I18n.t("features.wallet.home.screen.cta")}
          onPress={handleAddToWalletButtonPress}
          variant="solid"
        />
        <PoweredByItWalletText />
      </View>
    );
  }

  return (
    <View style={styles.container} testID="walletEmptyScreenContentTestID">
      <Pictogram name="cardAdd" />
      <Body style={styles.text} weight="Regular">
        {I18n.t("features.wallet.home.screen.legacy.emptyMessage")}
      </Body>
      <IOButton
        fullWidth
        icon="addSmall"
        iconPosition="end"
        label={I18n.t("features.wallet.home.screen.legacy.cta")}
        onPress={handleAddToWalletButtonPress}
        variant="solid"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 24,
    paddingHorizontal: IODimensions.padding.screen.default,
    justifyContent: "center",
    alignItems: "center"
  },
  text: { textAlign: "center" }
});

export { WalletEmptyScreenContent };
