import { ZendeskCategory } from "@io-app/api-types/generated/definitions/content/ZendeskCategory";
import {
  Body,
  Divider,
  ListItemAction,
  ListItemHeader,
  ListItemInfo,
  ListItemInfoCopy,
  VSpacer,
  VStack
} from "@io-app/design-system";
import { Errors } from "@pagopa/io-react-native-wallet";
import I18n from "i18next";
import { Fragment, JSX } from "react";
import { Linking, View } from "react-native";

import { clipboardSetStringWithFeedback } from "../../../../utils/clipboard";
import { isDefined } from "../../../../utils/guards.ts";
import { useIOBottomSheetModal } from "../../../../utils/hooks/bottomSheet";
import { CredentialIssuanceFailure } from "../../machine/credential/failure";
import { IssuanceFailure } from "../../machine/eid/failure";
import { RemoteFailure } from "../../presentation/remote/machine/failure.ts";
import { ItwFailure } from "../utils/ItwFailureTypes.ts";
import {
  useItwZendeskSupport,
  ZendeskSubcategoryValue
} from "./useItwZendeskSupport";

const { isWalletProviderResponseError, isIssuerResponseError } = Errors;

type SupportContactMethods = Partial<{
  email: string;
  landline: string;
  mobile: string;
  website: string;
}>;

// The subcategory is fixed for now. In the future it can be made dynamic depending on the error type.
const contactMethodsByCredentialType: Record<
  string,
  SupportContactMethods | undefined
> = {
  mDL: {
    mobile: "06.4577.5927",
    landline: "800.232323",
    email: "dg.mot-div4@pec.mit.gov.it"
  },
  EuropeanDisabilityCard: {
    website: "https://www.inps.it"
  },
  EuropeanHealthInsuranceCard: {
    mobile: "800.030.070"
  }
};

const extractErrorCode = (failure: Props["failure"]) => {
  const rawError = failure.reason;
  if (
    isWalletProviderResponseError(rawError) ||
    isIssuerResponseError(rawError)
  ) {
    return rawError.code ?? failure.type;
  }
  if (rawError instanceof Errors.IoWalletError) {
    return rawError.code;
  }
  if (rawError instanceof Error) {
    return rawError.message;
  }
  return failure.type;
};

type Props = {
  credentialType?: string;
  failure:
    | CredentialIssuanceFailure
    | IssuanceFailure
    | ItwFailure
    | RemoteFailure;
  /**
   * When provided, the modal shows only a link to this FAQ article instead of
   * the other support methods.
   */
  faqLink?: string;
  supportChatEnabled: boolean;
  supportLink?: string;
  /** Overrides the Zendesk category derived from the wallet status. */
  zendeskCategory?: ZendeskCategory;
  zendeskSubcategory: ZendeskSubcategoryValue;
};

/**
 * Hook that renders several support methods, with direct integration with
 * Zendesk.
 */
export const useItwFailureSupportModal = ({
  failure,
  credentialType,
  faqLink,
  supportChatEnabled,
  zendeskCategory,
  zendeskSubcategory,
  supportLink
}: Props) => {
  const { startItwZendeskSupport } = useItwZendeskSupport();
  const code = extractErrorCode(failure);

  const handleAskAssistance = () => {
    startItwZendeskSupport({
      category: zendeskCategory,
      subcategory: zendeskSubcategory,
      errorCode: code,
      logData: JSON.stringify(failure)
    });
  };

  const getContactMethods = (): Array<JSX.Element> => {
    if (faqLink) {
      return [
        <ListItemAction
          icon="externalLink"
          key="contact-method-faq"
          label={I18n.t("features.itWallet.support.faq.action")}
          onPress={() => void Linking.openURL(faqLink)}
          testID="contact-method-faq"
          variant="primary"
        />
      ];
    }

    if (supportChatEnabled) {
      return [
        <ListItemAction
          icon="chat"
          key="contact-method-chat"
          label={I18n.t("features.itWallet.support.chat")}
          onPress={() => {
            dismiss();
            handleAskAssistance();
          }}
          testID="contact-method-chat"
          variant="primary"
        />
      ];
    }

    const contactMethods = credentialType
      ? contactMethodsByCredentialType[credentialType]
      : undefined;

    if (!contactMethods) {
      return [];
    }

    return [
      contactMethods.mobile ? (
        <ListItemAction
          icon="phone"
          key="contact-method-mobile"
          label={I18n.t("features.itWallet.support.phone", {
            phoneNumber: contactMethods.mobile
          })}
          onPress={() => void Linking.openURL(`tel:${contactMethods.mobile}`)}
          testID="contact-method-mobile"
          variant="primary"
        />
      ) : null,
      contactMethods.email ? (
        <ListItemAction
          icon="chat"
          key="contact-method-email"
          label={I18n.t("features.itWallet.support.email")}
          onPress={() => void Linking.openURL(`mailto:${contactMethods.email}`)}
          testID="contact-method-email"
          variant="primary"
        />
      ) : null,
      contactMethods.website ? (
        <ListItemAction
          icon="website"
          key="contact-method-website"
          label={I18n.t("features.itWallet.support.website")}
          onPress={() => void Linking.openURL(contactMethods.website as string)}
          testID="contact-method-website"
          variant="primary"
        />
      ) : null,
      contactMethods.landline ? (
        <ListItemInfo
          icon="phone"
          key="contact-method-landline"
          label={I18n.t("features.itWallet.support.landline")}
          testID="contact-method-landline"
          value={contactMethods.landline}
        />
      ) : null
    ]
      .filter(isDefined)
      .map((component, index, list) => (
        <Fragment key={`contact-method-${index}`}>
          {component}
          {index < list.length - 1 && <Divider />}
        </Fragment>
      ));
  };

  const contactMethods = getContactMethods();
  const hasContactMethods = contactMethods.length > 0;

  const { bottomSheet, present, dismiss } = useIOBottomSheetModal({
    title: "",
    component: (
      <VStack space={24}>
        {faqLink && (
          <Body>{I18n.t("features.itWallet.support.faq.description")}</Body>
        )}
        {hasContactMethods && (
          <View>
            <ListItemHeader
              label={I18n.t("features.itWallet.support.supportTitle")}
            />
            {supportLink && (
              <>
                <ListItemAction
                  icon="website"
                  label={I18n.t("features.itWallet.support.visitHelpCenter")}
                  onPress={() => void Linking.openURL(supportLink)}
                  testID="contact-method-help-center"
                  variant="primary"
                />
                <Divider />
              </>
            )}
            {contactMethods}
          </View>
        )}
        {code && (
          <View>
            <ListItemHeader
              label={I18n.t(
                faqLink
                  ? "features.itWallet.support.faq.detailsTitle"
                  : "features.itWallet.support.additionalDataTitle"
              )}
            />
            <ListItemInfoCopy
              accessibilityHint={I18n.t("clipboard.copyIntoClipboard")}
              icon="ladybug"
              label={I18n.t("features.itWallet.support.errorCode")}
              onPress={() => clipboardSetStringWithFeedback(code)}
              value={code}
            />
            <VSpacer size={24} />
          </View>
        )}
      </VStack>
    )
  });

  return { bottomSheet, present, dismiss, hasContactMethods };
};
