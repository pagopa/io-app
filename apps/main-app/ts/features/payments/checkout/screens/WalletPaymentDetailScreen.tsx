import { OrganizationFiscalCode } from "@io-app/api-types/generated/definitions/communication/OrganizationFiscalCode";
import { PaymentRequestsGetResponse } from "@io-app/api-types/generated/definitions/pagopa/ecommerce/PaymentRequestsGetResponse";
import { RptId } from "@io-app/api-types/generated/definitions/pagopa/ecommerce/RptId";
import {
  Divider,
  H3,
  IoDimensionScale,
  IoMarkdown,
  ListItemInfo,
  ListItemInfoCopy,
  VSpacer
} from "@io-app/design-system";
import {
  PaymentNoticeNumberFromString,
  RptIdFromString
} from "@pagopa/io-pagopa-commons/lib/pagopa";
import * as pot from "@pagopa/ts-commons/lib/pot";
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute
} from "@react-navigation/native";
import { pipe } from "fp-ts/lib/function";
import * as O from "fp-ts/lib/Option";
import I18n from "i18next";
import {
  ComponentProps,
  useCallback,
  useEffect,
  useLayoutEffect,
  useState
} from "react";
import { AccessibilityInfo, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { IoScrollView } from "../../../../components/ui/IoScrollView";
import { LoadingIndicator } from "../../../../components/ui/LoadingIndicator";
import { useHeaderSecondLevel } from "../../../../hooks/useHeaderSecondLevel";
import {
  AppParamsList,
  IOStackNavigationProp
} from "../../../../navigation/params/AppParamsList";
import { useIODispatch, useIOSelector } from "../../../../store/hooks";
import { clipboardSetStringWithFeedback } from "../../../../utils/clipboard";
import { useIOBottomSheetModal } from "../../../../utils/hooks/bottomSheet";
import { useOnFirstRender } from "../../../../utils/hooks/useOnFirstRender";
import { cleanTransactionDescription } from "../../../../utils/payment";
import {
  centsToAmount,
  formatNumberAmount
} from "../../../../utils/stringBuilder";
import { formatPaymentNoticeNumber } from "../../common/utils";
import { storeNewPaymentAttemptAction } from "../../history/store/actions";
import { paymentAnalyticsDataSelector } from "../../history/store/selectors";
import * as analytics from "../analytics";
import { WalletPaymentFailureDetail } from "../components/WalletPaymentFailureDetail";
import { PaymentsCheckoutParamsList } from "../navigation/params";
import { PaymentsCheckoutRoutes } from "../navigation/routes";
import {
  paymentsGetPaymentDetailsAction,
  paymentsGetPaymentUserMethodsAction
} from "../store/actions/networking";
import { walletPaymentSetCurrentStep } from "../store/actions/orchestration";
import { walletPaymentDetailsSelector } from "../store/selectors";
import { walletPaymentEnabledUserWalletsSelector } from "../store/selectors/paymentMethods";
import { WalletPaymentStepEnum } from "../types";
import { FaultCodeCategoryEnum as FaultCodeSlowdownCategoryEnum } from "../types/PaymentSlowdownErrorProblemJson";
import { WalletPaymentFailure } from "../types/WalletPaymentFailure";
import { formatAndValidateDueDate } from "../utils";
import { startPaymentLiveActivity } from "../utils/paymentLiveActivity";

type WalletPaymentDetailRouteProps = RouteProp<
  PaymentsCheckoutParamsList,
  "PAYMENT_NOTICE_SUMMARY"
>;

type WalletPaymentDetailScreenNavigationParams = {
  rptId: RptId;
};

const WalletPaymentDetailScreen = () => {
  const { params } = useRoute<WalletPaymentDetailRouteProps>();
  const { rptId } = params;

  const dispatch = useIODispatch();
  const paymentDetailsPot = useIOSelector(walletPaymentDetailsSelector);

  useFocusEffect(
    useCallback(() => {
      dispatch(paymentsGetPaymentDetailsAction.request(rptId));
    }, [dispatch, rptId])
  );

  useOnFirstRender(
    () => {
      AccessibilityInfo.announceForAccessibility(
        I18n.t("wallet.firstTransactionSummary.a11y.announce")
      );
      analytics.trackPaymentSummaryLoading();
    },
    () => pot.isLoading(paymentDetailsPot)
  );

  if (pot.isError(paymentDetailsPot)) {
    const failure = pipe(
      paymentDetailsPot.error,
      WalletPaymentFailure.decode,
      O.fromEither,
      // NetworkError or undecoded error is transformed to PAYMENT_SLOWDOWN_ERROR only for display purposes
      O.getOrElse<WalletPaymentFailure>(() => ({
        faultCodeCategory: FaultCodeSlowdownCategoryEnum.PAYMENT_SLOWDOWN_ERROR,
        faultCodeDetail:
          (paymentDetailsPot.error as WalletPaymentFailure)?.faultCodeDetail ??
          FaultCodeSlowdownCategoryEnum.PAYMENT_SLOWDOWN_ERROR
      }))
    );
    return <WalletPaymentFailureDetail failure={failure} />;
  }

  if (pot.isSome(paymentDetailsPot)) {
    return (
      <WalletPaymentDetailContent
        payment={paymentDetailsPot.value}
        rptId={rptId}
      />
    );
  }

  return (
    /* TODO: We should use a `LoadingScreenContent` component, to avoid
    duplicates of the loading screen throughout the app */
    <SafeAreaView style={styles.loadingContainer}>
      <LoadingIndicator
        size={48}
        testID="wallet-payment-detail-loading-indicator"
      />
      <VSpacer size={24} />
      <H3 style={{ textAlign: "center" }}>
        {I18n.t("wallet.firstTransactionSummary.loading")}
      </H3>
    </SafeAreaView>
  );
};

type WalletPaymentDetailContentProps = {
  payment: PaymentRequestsGetResponse;
  rptId: RptId;
};

const WalletPaymentDetailContent = ({
  rptId,
  payment
}: WalletPaymentDetailContentProps) => {
  const dispatch = useIODispatch();
  const paymentAnalyticsData = useIOSelector(paymentAnalyticsDataSelector);
  const navigation = useNavigation<IOStackNavigationProp<AppParamsList>>();
  const userWalletsPots = useIOSelector(
    walletPaymentEnabledUserWalletsSelector
  );

  const [isAmountInfoVisible, setAmountInfoVisible] = useState(false);

  useOnFirstRender(() => {
    analytics.trackPaymentSummaryInfoScreen({
      amount: paymentAnalyticsData?.formattedAmount,
      expiration_date: paymentAnalyticsData?.verifiedData?.dueDate,
      organization_name: paymentAnalyticsData?.verifiedData?.paName,
      organization_fiscal_code:
        paymentAnalyticsData?.verifiedData?.paFiscalCode,
      saved_payment_method:
        paymentAnalyticsData?.savedPaymentMethods?.length || 0,
      service_name: paymentAnalyticsData?.serviceName,
      data_entry: paymentAnalyticsData?.startOrigin,
      first_time_opening: !paymentAnalyticsData?.attempt ? "yes" : "no"
    });
  });

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true
    });
  }, [navigation]);

  useHeaderSecondLevel({
    title: "",
    supportRequest: true,
    ignoreAccessibilityCheck: isAmountInfoVisible
  });

  const navigateToMakePaymentScreen = () => {
    analytics.trackPaymentStartFlow({
      data_entry: paymentAnalyticsData?.startOrigin,
      attempt: paymentAnalyticsData?.attempt,
      organization_name: payment.paName,
      organization_fiscal_code: payment.paFiscalCode,
      service_name: paymentAnalyticsData?.serviceName,
      saved_payment_method:
        paymentAnalyticsData?.savedPaymentMethods?.length || 0,
      amount,
      expiration_date: dueDate
    });
    dispatch(storeNewPaymentAttemptAction(rptId));
    dispatch(
      paymentsGetPaymentUserMethodsAction.request({
        onResponse: () => {
          dispatch(
            walletPaymentSetCurrentStep(
              WalletPaymentStepEnum.PICK_PAYMENT_METHOD
            )
          );
          navigation.navigate(
            PaymentsCheckoutRoutes.PAYMENT_CHECKOUT_NAVIGATOR,
            {
              screen: PaymentsCheckoutRoutes.PAYMENT_CHECKOUT_MAKE
            }
          );
        }
      })
    );
  };

  const amountInfoBottomSheet = useIOBottomSheetModal({
    title: I18n.t("wallet.firstTransactionSummary.amountInfo.title"),
    component: (
      <>
        <IoMarkdown
          content={I18n.t("wallet.firstTransactionSummary.amountInfo.message")}
        />
        <VSpacer size={16} />
      </>
    ),
    onDismiss: () => setAmountInfoVisible(false)
  });

  const description = pipe(
    payment.description,
    O.fromNullable,
    O.map(cleanTransactionDescription),
    O.toUndefined
  );

  const amount = pipe(payment.amount, centsToAmount, amountValue =>
    formatNumberAmount(amountValue, true, "right")
  );

  useEffect(() => {
    if (__DEV__) {
      startPaymentLiveActivity(
        description ??
          I18n.t("wallet.payment.outcome.liveActivity.defaultDescription"),
        amount
      );
    }
  }, [amount, description]);

  const dueDate = pipe(
    payment.dueDate,
    O.fromNullable,
    O.map(date => formatAndValidateDueDate(date)),
    O.toUndefined
  );

  const formattedPaymentNoticeNumber = pipe(
    rptId,
    RptIdFromString.decode,
    O.fromEither,
    O.map(({ paymentNoticeNumber }) => paymentNoticeNumber),
    O.map(PaymentNoticeNumberFromString.encode),
    O.map(formatPaymentNoticeNumber),
    O.getOrElse(() => "")
  );

  const orgFiscalCode = pipe(
    rptId,
    RptIdFromString.decode,
    O.fromEither,
    O.map(({ organizationFiscalCode }) => organizationFiscalCode),
    O.map(OrganizationFiscalCode.encode),
    O.getOrElse(() => "")
  );

  const amountEndElement: ComponentProps<typeof ListItemInfo>["endElement"] = {
    type: "iconButton",
    componentProps: {
      testID: "amount-info-icon",
      icon: "info",
      accessibilityLabel: "info",
      onPress: () => {
        amountInfoBottomSheet.present();
        setAmountInfoVisible(true);
        analytics.trackPaymentSummaryAmountInfo({
          amount,
          organization_name: payment.paName,
          organization_fiscal_code: payment.paFiscalCode,
          service_name: description
        });
      }
    }
  };

  const handleOnCopy = (text: string) => {
    clipboardSetStringWithFeedback(text);
    analytics.trackPaymentSummaryNoticeCopy({
      code: text,
      organization_name: payment.paName,
      organization_fiscal_code: payment.paFiscalCode,
      service_name: description,
      expiration_date: dueDate
    });
  };

  return (
    <View
      importantForAccessibility={
        isAmountInfoVisible ? "no-hide-descendants" : "auto"
      }
      style={{ flex: 1 }}
    >
      <IoScrollView
        actions={{
          type: "SingleButton",
          primary: {
            label: I18n.t("wallet.continue"),
            onPress: navigateToMakePaymentScreen,
            loading: pot.isLoading(userWalletsPots),
            disabled: pot.isLoading(userWalletsPots),
            testID: "wallet-payment-detail-make-payment-button"
          }
        }}
      >
        <ListItemInfo
          icon={"institution"}
          label={I18n.t("wallet.firstTransactionSummary.recipient")}
          testID="wallet-payment-detail-recipient"
          value={payment.paName}
        />
        <Divider />
        <ListItemInfo
          icon={"notes"}
          label={I18n.t("wallet.firstTransactionSummary.object")}
          numberOfLines={0}
          testID="wallet-payment-detail-object"
          value={description}
        />
        <Divider />
        <ListItemInfo
          endElement={amountEndElement}
          icon={"psp"}
          label={I18n.t("wallet.firstTransactionSummary.amount")}
          testID="wallet-payment-detail-amount"
          value={amount}
        />
        <Divider />
        {dueDate && (
          <>
            <ListItemInfo
              icon="calendar"
              label={I18n.t("wallet.firstTransactionSummary.dueDate")}
              value={dueDate}
            />
            <Divider />
          </>
        )}
        <ListItemInfoCopy
          icon="docCode"
          label={I18n.t("payment.noticeCode")}
          onPress={() => handleOnCopy(formattedPaymentNoticeNumber)}
          testID="payment-notice-copy-button"
          value={formattedPaymentNoticeNumber}
        />
        <Divider />
        <ListItemInfoCopy
          icon="entityCode"
          label={I18n.t("wallet.firstTransactionSummary.entityCode")}
          onPress={() => handleOnCopy(orgFiscalCode)}
          value={orgFiscalCode}
        />
      </IoScrollView>
      {amountInfoBottomSheet.bottomSheet}
    </View>
  );
};

const loadingContainerHorizontalMargin: IoDimensionScale = 48;

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: loadingContainerHorizontalMargin
  }
});

export { WalletPaymentDetailScreen };
export type { WalletPaymentDetailScreenNavigationParams };
