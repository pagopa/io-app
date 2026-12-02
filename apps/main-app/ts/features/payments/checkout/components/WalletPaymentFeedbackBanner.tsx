import { Banner, VSpacer } from "@io-app/design-system";
import { openAuthSessionAsync } from "expo-web-browser";
import { useRef } from "react";
import { View } from "react-native";

import { mixpanelTrack } from "../../../../mixpanel";
import { useIOSelector } from "../../../../store/hooks";
import {
  isPaymentsFeedbackBannerEnabledSelector,
  paymentsFeedbackBannerConfigSelector
} from "../../../../store/reducers/backendStatus/remoteConfig";
import {
  fallbackForLocalizedMessageKeys,
  getFullLocale
} from "../../../../utils/locale";

const WalletPaymentFeebackBanner = () => {
  const bannerViewRef = useRef<View>(null);
  const isBannerEnabled = useIOSelector(
    isPaymentsFeedbackBannerEnabledSelector
  );
  const feedbackBannerConfig = useIOSelector(
    paymentsFeedbackBannerConfigSelector
  );
  const locale = getFullLocale();
  const localeFallback = fallbackForLocalizedMessageKeys(locale);

  const handleBannerPress = () => {
    if (!feedbackBannerConfig?.action) {
      return;
    }
    mixpanelTrack("VOC_USER_EXIT", {
      screen_name: "PAYMENT_OUTCOMECODE_MESSAGE"
    });
    return openAuthSessionAsync(feedbackBannerConfig.action.url, undefined, {
      preferEphemeralSession: true
    });
  };

  if (!isBannerEnabled || !feedbackBannerConfig) {
    return null;
  }

  return (
    <>
      <VSpacer size={24} />
      <Banner
        // Starting from version 5.1.3 of the Design System, the `action` property,
        // if explicitly configured, cannot have the value `undefined`.
        action={feedbackBannerConfig.action?.label[localeFallback] ?? ""}
        color="neutral"
        content={feedbackBannerConfig.description[localeFallback]}
        onPress={() => void handleBannerPress()}
        pictogramName="feedback"
        ref={bannerViewRef}
        title={feedbackBannerConfig.title?.[localeFallback]}
      />
    </>
  );
};

export { WalletPaymentFeebackBanner };
