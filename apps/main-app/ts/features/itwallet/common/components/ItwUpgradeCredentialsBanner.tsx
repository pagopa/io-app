import { Banner } from "@io-app/design-system";
import { useFocusEffect } from "@react-navigation/native";
import I18n from "i18next";
import { useCallback, useMemo } from "react";
import { StyleSheet, View } from "react-native";

import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import ROUTES from "../../../../navigation/routes";
import { useIODispatch, useIOStore } from "../../../../store/hooks";
import { MESSAGES_ROUTES } from "../../../messages/navigation/routes";
import { resetMessageArchivingAction } from "../../../messages/store/actions/archiving";
import {
  isArchivingInProcessingModeSelector,
  isArchivingInSchedulingModeSelector
} from "../../../messages/store/reducers/archiving";
import {
  trackItwBannerClosure,
  trackItwBannerTap,
  trackItwBannerVisualized
} from "../../analytics";
import { itwCloseBanner } from "../store/actions/banners";

type Props = {
  onDismiss: () => void;
};

export const ItwUpgradeCredentialsBanner = ({ onDismiss }: Props) => {
  const dispatch = useIODispatch();
  const store = useIOStore();
  const navigation = useIONavigation();
  const title = I18n.t("features.itWallet.issuance.upgrade.banner.title");
  const bannerProperties = useMemo(
    () => ({
      banner_id: "itwUpgradeCredentialsBanner",
      banner_page: MESSAGES_ROUTES.MESSAGES_HOME,
      banner_landing: ROUTES.WALLET_HOME,
      banner_campaign: title
    }),
    [title]
  );

  useFocusEffect(
    useCallback(() => {
      trackItwBannerVisualized(bannerProperties);
    }, [bannerProperties])
  );

  const onPress = () => {
    trackItwBannerTap(bannerProperties);
    const state = store.getState();
    if (isArchivingInProcessingModeSelector(state)) {
      return;
    }
    if (isArchivingInSchedulingModeSelector(state)) {
      dispatch(resetMessageArchivingAction(undefined));
    }

    navigation.navigate(ROUTES.MAIN, {
      screen: bannerProperties.banner_landing,
      params: {}
    });
  };

  const onClose = () => {
    trackItwBannerClosure(bannerProperties);
    dispatch(itwCloseBanner("upgradeCredentials"));
    onDismiss();
  };

  return (
    <View style={styles.container}>
      <Banner
        action={I18n.t("features.itWallet.issuance.upgrade.banner.action")}
        color="turquoise"
        content={I18n.t("features.itWallet.issuance.upgrade.banner.content")}
        labelClose={I18n.t("global.buttons.close")}
        onClose={onClose}
        onPress={onPress}
        pictogramName="credentialUpgrade"
        title={title}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 16
  }
});
