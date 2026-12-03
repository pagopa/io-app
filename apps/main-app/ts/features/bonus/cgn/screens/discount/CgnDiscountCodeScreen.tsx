import { Otp } from "@io-app/api-types/generated/definitions/cgn/Otp";
import {
  FooterActions,
  H2,
  H4,
  Icon,
  useIOColors,
  VSpacer
} from "@io-app/design-system";
import { Second } from "@pagopa/ts-commons/lib/units";
import I18n from "i18next";
import { useEffect, useLayoutEffect, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import Barcode from "react-native-barcode-builder";

import {
  isError,
  isLoading,
  isReady
} from "../../../../../common/model/RemoteValue";
import { LoadingScreenContent } from "../../../../../components/screens/LoadingScreenContent";
import { OperationResultScreenContent } from "../../../../../components/screens/OperationResultScreenContent";
import { IOScrollView } from "../../../../../components/ui/IOScrollView";
import { useIONavigation } from "../../../../../navigation/params/AppParamsList";
import { useIODispatch, useIOSelector } from "../../../../../store/hooks";
import { clipboardSetStringWithFeedback } from "../../../../../utils/clipboard";
import { CgnDiscountExpireProgressBar } from "../../components/merchants/discount/CgnDiscountExpireProgressBar";
import { resetMerchantDiscountCode } from "../../store/actions/merchants";
import { cgnGenerateOtp } from "../../store/actions/otp";
import { cgnSelectedDiscountCodeSelector } from "../../store/reducers/merchants";
import { cgnOtpDataSelector } from "../../store/reducers/otp";
import CGNDiscountExpiredScreen from "./CGNDiscountExpiredScreen";

const getOtpTTL = (otp: Otp): Second => {
  const now = new Date();
  const expiration = (otp.expires_at.getTime() - now.getTime()) / 1000;
  if (expiration > 0) {
    // take the min between ttl and computed seconds
    return (
      otp.ttl ? Math.min(Math.ceil(expiration), otp.ttl) : expiration
    ) as Second;
  }
  // expires is in the past relative to the dice current time, use ttl as fallback
  return otp.ttl as Second;
};

const getOtpExpirationTotal = (otp: Otp): Second =>
  Math.floor(
    (otp.expires_at.getTime() - new Date().getTime()) / 1000
  ) as Second;

const CgnDiscountCodeScreen = () => {
  const dispatch = useIODispatch();
  const discountCode = useIOSelector(cgnSelectedDiscountCodeSelector);
  const discountOtp = useIOSelector(cgnOtpDataSelector);
  const [expiredOtp, setExpiredOtp] = useState<Otp | undefined>();
  const navigation = useIONavigation();
  const colors = useIOColors();

  const generateNewDiscountCode = () => {
    if (isReady(discountOtp)) {
      setExpiredOtp(discountOtp.value);
    }
    dispatch(
      cgnGenerateOtp.request({
        onSuccess: () => null,
        onError: () => undefined
      })
    );
  };
  const onClose = () => {
    navigation.pop();
  };

  const handleOnPressCopy = () => {
    if (!discountCode) {
      return;
    }
    clipboardSetStringWithFeedback(discountCode);
  };

  const isDiscountCodeExpired = isReady(discountOtp)
    ? getOtpExpirationTotal(discountOtp.value) <= 0 ||
      expiredOtp === discountOtp.value
    : expiredOtp !== undefined;
  const shouldShowHeader =
    Boolean(discountCode) && !isDiscountCodeExpired && !isError(discountOtp);

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: shouldShowHeader });
  }, [navigation, shouldShowHeader]);

  useEffect(() => {
    // reset discount code if expired to avoid showing it again when server is down
    if (isDiscountCodeExpired) {
      dispatch(resetMerchantDiscountCode());
    }
  }, [discountOtp, isDiscountCodeExpired, dispatch]);

  if (isError(discountOtp)) {
    return <CGNDiscountExpiredScreen />;
  }

  if (isDiscountCodeExpired) {
    return (
      <OperationResultScreenContent
        action={{
          label: I18n.t("bonus.cgn.merchantDetail.discount.cta.createNew"),
          onPress: generateNewDiscountCode,
          loading: isLoading(discountOtp),
          disabled: isLoading(discountOtp),
          testID: "generate-button"
        }}
        isHeaderVisible
        pictogram="timing"
        secondaryAction={{
          label: I18n.t("global.buttons.close"),
          onPress: onClose,
          testID: "close-button"
        }}
        testID="expired-screen"
        title={I18n.t("bonus.cgn.merchantDetail.discount.expired")}
      />
    );
  }

  if (isLoading(discountOtp) && !discountCode) {
    return (
      <LoadingScreenContent
        testID="discount-code-loading"
        title={I18n.t("global.genericWaiting")}
      />
    );
  }

  if (discountCode) {
    return (
      <>
        <IOScrollView
          headerConfig={{
            title: I18n.t(`bonus.cgn.merchantDetail.discount.title`),
            ignoreSafeAreaMargin: Platform.OS === "ios",
            type: "singleAction",
            firstAction: {
              icon: "closeLarge",
              accessibilityLabel: I18n.t("global.buttons.close"),
              onPress: onClose,
              testID: "close-button"
            }
          }}
        >
          <H2 accessibilityRole="header" color={colors.text.heading.default}>
            {I18n.t(`bonus.cgn.merchantDetail.discount.title`)}
          </H2>
          <VSpacer size={24} />
          <View
            style={[
              styles.discountCodeContainer,
              { borderColor: colors.stroke.default }
            ]}
          >
            <View style={{ flexDirection: "row", alignSelf: "center" }}>
              <Icon color={colors.icon.decorative} name="tag" />
            </View>
            <VSpacer size={4} />
            <Barcode
              format="CODE128"
              height={70}
              value={discountCode}
              width={1.15}
            />
            <VSpacer size={4} />
            <H4 textStyle={StyleSheet.flatten([styles.labelCode])}>
              {discountCode}
            </H4>
            {isReady(discountOtp) && !isDiscountCodeExpired && (
              <>
                <VSpacer size={16} />
                <CgnDiscountExpireProgressBar
                  secondsExpirationTotal={discountOtp.value.ttl}
                  secondsToExpiration={getOtpTTL(discountOtp.value)}
                  setIsExpired={isExpired => {
                    if (isExpired) {
                      setExpiredOtp(discountOtp.value);
                    }
                  }}
                />
              </>
            )}
          </View>
        </IOScrollView>
        <FooterActions
          actions={{
            type: "SingleButton",
            primary: {
              label: I18n.t(`bonus.cgn.merchantDetail.discount.copyButton`),
              onPress: handleOnPressCopy
            }
          }}
          testID="copy-button"
        />
      </>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  discountCodeContainer: {
    borderWidth: 1,
    padding: 16,
    borderRadius: 8
  },
  labelCode: {
    alignSelf: "center",
    textAlign: "center"
  }
});

export default CgnDiscountCodeScreen;
