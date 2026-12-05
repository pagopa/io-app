import { Banner } from "@io-app/design-system";
import { useFocusEffect } from "@react-navigation/native";
import I18n from "i18next";
import { useCallback, useMemo } from "react";
import { StyleSheet, View } from "react-native";

import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import ROUTES from "../../../../navigation/routes";
import { useIODispatch, useIOSelector } from "../../../../store/hooks";
import {
  trackItwBannerClosure,
  trackItwBannerTap,
  trackItwBannerVisualized
} from "../../analytics";
import { itwLifecycleIsITWalletValidSelector } from "../../lifecycle/store/selectors";
import { ITW_ROUTES } from "../../navigation/routes";
import { itwCloseBanner } from "../store/actions/banners";
import {
  itwShouldRenderNewItWalletSelector,
  itwShouldRenderWalletReadyBannerSelector,
  itwWalletReadyBannerIdSelector
} from "../store/selectors";

export const ItwWalletReadyBanner = () => {
  const navigation = useIONavigation();
  const dispatch = useIODispatch();
  const shouldRender = useIOSelector(itwShouldRenderWalletReadyBannerSelector);
  const isItWallet = useIOSelector(itwShouldRenderNewItWalletSelector);
  const isItWalletValid = useIOSelector(itwLifecycleIsITWalletValidSelector);
  const walletBannerId = useIOSelector(itwWalletReadyBannerIdSelector);
  const bannerId = isItWallet ? walletBannerId : "itwAddCredential";
  const isCompleteWalletBanner = isItWallet && bannerId === "itwCompleteWallet";
  const title = I18n.t(
    !isItWallet
      ? "features.itWallet.issuance.emptyWallet.readyBannerL2.title"
      : isCompleteWalletBanner
        ? "features.itWallet.issuance.emptyWallet.completeBanner.title"
        : "features.itWallet.issuance.emptyWallet.readyBanner.title"
  );

  const landingScreen = isItWalletValid
    ? ITW_ROUTES.L3_ONBOARDING
    : ITW_ROUTES.ONBOARDING;

  const trackBannerProperties = useMemo(
    () => ({
      banner_id: bannerId,
      banner_page: ROUTES.WALLET_HOME,
      banner_landing: landingScreen,
      ...(isItWallet ? { banner_campaign: title } : {})
    }),
    [bannerId, landingScreen, isItWallet, title]
  );

  useFocusEffect(
    useCallback(() => {
      if (shouldRender) {
        trackItwBannerVisualized(trackBannerProperties);
      }
    }, [shouldRender, trackBannerProperties])
  );

  if (!shouldRender) {
    return null;
  }

  const handleOnPress = () => {
    trackItwBannerTap(trackBannerProperties);
    navigation.navigate(ITW_ROUTES.MAIN, {
      screen: landingScreen
    });
  };

  return (
    <View style={isItWallet ? styles.containerItw : styles.container}>
      <Banner
        action={I18n.t(
          "features.itWallet.issuance.emptyWallet.readyBanner.action"
        )}
        color="turquoise"
        content={I18n.t(
          !isItWallet
            ? "features.itWallet.issuance.emptyWallet.readyBannerL2.content"
            : isCompleteWalletBanner
              ? "features.itWallet.issuance.emptyWallet.completeBanner.content"
              : "features.itWallet.issuance.emptyWallet.readyBanner.content"
        )}
        labelClose={isItWallet ? I18n.t("global.buttons.close") : undefined}
        onClose={
          isItWallet
            ? () => {
                trackItwBannerClosure(trackBannerProperties);
                dispatch(itwCloseBanner(bannerId));
              }
            : undefined
        }
        onPress={handleOnPress}
        pictogramName="itWallet"
        testID="itwWalletReadyBannerTestID"
        title={title}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 8,
    marginTop: 0
  },
  containerItw: {
    marginHorizontal: 0,
    marginBottom: 16
  }
});
