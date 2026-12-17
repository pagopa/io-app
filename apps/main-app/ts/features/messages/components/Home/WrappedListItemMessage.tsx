import { TagEnum as PaymentTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPayment";
import { TagEnum as SENDTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPN";
import I18n from "i18next";
import { memo, useCallback, useMemo, useRef } from "react";
import { AccessibilityInfo } from "react-native";

import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import {
  useIODispatch,
  useIOSelector,
  useIOStore
} from "../../../../store/hooks";
import { isScreenReaderEnabledSelector } from "../../../../store/reducers/preferences";
import { isAndroid } from "../../../../utils/platform";
import { logoForService } from "../../../services/home/utils";
import { trackMessageSearchSelection } from "../../analytics";
import { MESSAGES_ROUTES } from "../../navigation/routes";
import { toggleScheduledMessageArchivingAction } from "../../store/actions/archiving";
import {
  scheduledPreconditionStatusAction,
  toScheduledPayload
} from "../../store/actions/preconditions";
import { isPaymentMessageWithPaidNoticeSelector } from "../../store/reducers/allPaginated";
import {
  isArchivingDisabledSelector,
  isArchivingInProcessingModeSelector,
  isArchivingInSchedulingModeSelector,
  isMessageScheduledForArchivingSelector
} from "../../store/reducers/archiving";
import { messageRequiresAppUpdateSelector } from "../../store/reducers/messagePrecondition";
import { UIMessage } from "../../types";
import { MessageListCategory } from "../../types/messageListCategory";
import { convertDateToWordDistance } from "../../utils/convertDateToWordDistance";
import { ListItemMessage, ListItemMessageProps } from "./DS/ListItemMessage";
import {
  accessibilityLabelForMessageItem,
  minDelayBetweenNavigationMilliseconds
} from "./homeUtils";

type LastNavigation = undefined | { date: Date; messageId: string };

type WrappedListItemMessageProps = {
  index: number;
  message: UIMessage;
  source: "SEARCH" | MessageListCategory;
};

/**
 * Keeps list layout/refresh updates out of unchanged rows while observing row
 * state.
 */
export const WrappedListItemMessage = memo(
  ({ index, message, source }: WrappedListItemMessageProps) => {
    const dispatch = useIODispatch();
    const navigation = useIONavigation();
    const store = useIOStore();
    const lastNavigation = useRef<LastNavigation>(undefined);

    const serviceId = message.serviceId;
    const organizationFiscalCode = message.organizationFiscalCode;

    const isProcessing = useIOSelector(isArchivingInProcessingModeSelector);

    const isPaymentMessageWithPaidNotice = useIOSelector(state =>
      isPaymentMessageWithPaidNoticeSelector(state, message.category)
    );

    const isSelected = useIOSelector(state =>
      isMessageScheduledForArchivingSelector(state, message.id)
    );

    const messageCategoryTag = message.category.tag;
    const avatarDouble = messageCategoryTag === PaymentTagEnum.PAYMENT;
    const serviceLogoUriSources = useMemo(
      () => logoForService(serviceId, organizationFiscalCode),
      [serviceId, organizationFiscalCode]
    );
    const organizationName =
      message.organizationName || I18n.t("messages.errorLoading.senderInfo");
    const serviceName =
      message.serviceName || I18n.t("messages.errorLoading.serviceInfo");
    const messageTitle =
      message.title || I18n.t("messages.errorLoading.noTitle");
    const messageDate = convertDateToWordDistance(
      message.createdAt,
      I18n.t("messages.yesterday")
    );

    const isRead = message.isRead;

    const tag: ListItemMessageProps["tag"] =
      messageCategoryTag === SENDTagEnum.PN
        ? {
            variant: "legalMessage",
            text: I18n.t("features.pn.details.badge.legalValue")
          }
        : isPaymentMessageWithPaidNotice
          ? {
              variant: "success",
              text: I18n.t("messages.badge.paid")
            }
          : undefined;

    const accessibilityLabel = useMemo(
      () => accessibilityLabelForMessageItem(message, source, isSelected),
      [isSelected, message, source]
    );

    const toggleScheduledMessageArchivingCallback = useCallback(
      (forceAccessibilityAnnounce: boolean) => {
        const state = store.getState();
        if (
          isInboxOrArchiveSource(source) &&
          !isArchivingInProcessingModeSelector(state)
        ) {
          // When the onLongPress event is triggered, VoiceOver and TalkBack do
          // not announce the accessibilityLabel of the ListItemMessage so we
          // have to force the announcement.
          // Unfortunately, programmatically requesting the announcement
          // disables the automatic announcement on Android
          // if the standard selection gesture (onPress) is used to select /
          // deselect a message for archiving/unarchiving, so on Android we
          // always have to force the announcement.
          if (forceAccessibilityAnnounce) {
            const isScreenReaderEnabled = isScreenReaderEnabledSelector(state);
            if (isScreenReaderEnabled) {
              const announcement = accessibilityLabelForMessageItem(
                message,
                source,
                !isSelected
              );
              AccessibilityInfo.announceForAccessibility(announcement);
            }
          }
          dispatch(
            toggleScheduledMessageArchivingAction({
              messageId: message.id,
              fromInboxToArchive: isInboxSource(source)
            })
          );
        }
      },
      [dispatch, isSelected, message, source, store]
    );

    const onPressCallback = useCallback(() => {
      const state = store.getState();
      if (
        isInboxOrArchiveSource(source) &&
        isArchivingInSchedulingModeSelector(state)
      ) {
        toggleScheduledMessageArchivingCallback(isAndroid);
      } else if (isSearchSource(source) || isArchivingDisabledSelector(state)) {
        if (
          message.hasPrecondition ||
          messageRequiresAppUpdateSelector(state, message.category.tag)
        ) {
          dispatch(
            scheduledPreconditionStatusAction(
              toScheduledPayload(message.id, message.category.tag)
            )
          );
        } else {
          const now = new Date();
          const previous = lastNavigation.current;
          if (
            previous !== undefined &&
            previous.messageId === message.id &&
            previous.date.getTime() + minDelayBetweenNavigationMilliseconds >=
              now.getTime()
          ) {
            // This prevents an unwanted double tap that triggers
            // a dobule navigation towards the message details
            return;
          }
          lastNavigation.current = { messageId: message.id, date: now };

          if (isSearchSource(source)) {
            trackMessageSearchSelection();
          }

          navigation.navigate(MESSAGES_ROUTES.MESSAGES_NAVIGATOR, {
            screen: MESSAGES_ROUTES.MESSAGE_ROUTER,
            params: {
              messageId: message.id,
              fromNotification: false
            }
          });
        }
      }
    }, [
      dispatch,
      message,
      navigation,
      source,
      store,
      toggleScheduledMessageArchivingCallback
    ]);

    return (
      <ListItemMessage
        accessibilityLabel={accessibilityLabel}
        avatarDouble={avatarDouble}
        formattedDate={messageDate}
        isRead={isRead}
        messageTitle={messageTitle}
        // Accessibility label is not announced if the onLongPress
        // event is triggered, so we have to force the announcement
        onLongPress={
          isInboxOrArchiveSource(source) && !isProcessing
            ? () => toggleScheduledMessageArchivingCallback(true)
            : undefined
        }
        onPress={onPressCallback}
        organizationName={organizationName}
        selected={isSelected}
        serviceLogos={serviceLogoUriSources}
        serviceName={serviceName}
        tag={tag}
        testID={`wrapped_message_list_item_${index}`}
      />
    );
  }
);

export const isInboxOrArchiveSource = (
  source: WrappedListItemMessageProps["source"]
) => source === "ARCHIVE" || isInboxSource(source);
export const isInboxSource = (source: WrappedListItemMessageProps["source"]) =>
  source === "INBOX";
export const isSearchSource = (source: WrappedListItemMessageProps["source"]) =>
  source === "SEARCH";
