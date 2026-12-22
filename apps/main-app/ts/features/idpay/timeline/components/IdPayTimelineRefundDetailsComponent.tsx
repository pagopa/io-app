import { useBottomSheet } from "@expo/ui/community/bottom-sheet";
import { RefundDetailDTO } from "@io-app/api-types/generated/definitions/idpay/RefundDetailDTO";
import { OperationTypeEnum } from "@io-app/api-types/generated/definitions/idpay/RefundOperationDTO";
import {
  Alert,
  Divider,
  ListItemHeader,
  ListItemInfo,
  ListItemInfoCopy,
  VSpacer
} from "@io-app/design-system";
import { CommonActions } from "@react-navigation/native";
import { format } from "date-fns";
import { pipe } from "fp-ts/lib/function";
import * as O from "fp-ts/lib/Option";
import I18n from "i18next";

import NavigationService from "../../../../navigation/NavigationService";
import { useIOSelector } from "../../../../store/hooks";
import { clipboardSetStringWithFeedback } from "../../../../utils/clipboard";
import { formatNumberCentsToAmount } from "../../../../utils/stringBuilder";
import { IdPayConfigurationRoutes } from "../../configuration/navigation/routes";
import { idpayInitiativeIdSelector } from "../../details/store";
import { getRefundPeriodDateString } from "../utils/strings";

type Props = {
  refund: RefundDetailDTO;
};

const IdPayTimelineRefundDetailsComponent = (props: Props) => {
  const { refund } = props;

  const { close: closeBottomSheet } = useBottomSheet();
  const initiativeId = useIOSelector(idpayInitiativeIdSelector);

  const handleEditIbanPress = () => {
    closeBottomSheet();

    // The utilization of the NavigationService is imperative, as the library employed for presenting bottom sheets
    // utilizes its own NavigationContainer. Consequently, utilizing the "useNavigation" hook in this scenario
    // would result in an error.
    NavigationService.dispatchNavigationAction(
      CommonActions.navigate(
        IdPayConfigurationRoutes.IDPAY_CONFIGURATION_NAVIGATOR,
        {
          screen: IdPayConfigurationRoutes.IDPAY_CONFIGURATION_NAVIGATOR,
          params: {
            initiativeId
          }
        }
      )
    );
  };

  const rejectedAlertComponent = pipe(
    refund.operationType,
    O.of,
    O.filter(type => type === OperationTypeEnum.REJECTED_REFUND),
    O.map(() => (
      <>
        <Alert
          action={I18n.t(
            "idpay.initiative.operationDetails.refund.rejectedAdvice.editIban"
          )}
          content={I18n.t(
            "idpay.initiative.operationDetails.refund.rejectedAdvice.text"
          )}
          onPress={handleEditIbanPress}
          variant="error"
        />
        <VSpacer size={16} />
      </>
    )),
    O.toNullable
  );

  const formattedAmount = pipe(
    refund.amountCents,
    O.fromNullable,
    O.map(amount => formatNumberCentsToAmount(amount, true)),
    O.getOrElse(() => "-")
  );

  return (
    <>
      {rejectedAlertComponent}
      <ListItemInfo
        label={I18n.t("idpay.initiative.operationDetails.refund.iban")}
        value={refund.iban}
      />
      <Divider />
      <ListItemInfo
        label={I18n.t("idpay.initiative.operationDetails.refund.amount")}
        value={formattedAmount}
      />
      <VSpacer size={8} />
      <ListItemHeader
        endElement={{
          type: "badge",
          componentProps: {
            variant:
              refund.operationType === OperationTypeEnum.REJECTED_REFUND
                ? "error"
                : "highlight",
            text:
              refund.operationType === OperationTypeEnum.REJECTED_REFUND
                ? I18n.t(
                    "idpay.initiative.operationDetails.refund.result.REJECTED_REFUND"
                  )
                : I18n.t(
                    "idpay.initiative.operationDetails.refund.result.PAID_REFUND"
                  )
          }
        }}
        label={I18n.t("idpay.initiative.operationDetails.refund.resultLabel")}
      />
      <ListItemInfo
        label={I18n.t("idpay.initiative.operationDetails.refund.period")}
        value={getRefundPeriodDateString(refund)}
      />
      <Divider />
      <ListItemInfo
        label={I18n.t("idpay.initiative.operationDetails.refund.date")}
        value={format(refund.operationDate, "DD MMM YYYY, HH:mm")}
      />
      <Divider />
      <ListItemInfoCopy
        label={I18n.t("idpay.initiative.operationDetails.refund.cro")}
        onPress={() => {
          clipboardSetStringWithFeedback(refund.cro || "");
        }}
        value={refund.cro}
      />
    </>
  );
};

export { IdPayTimelineRefundDetailsComponent };
