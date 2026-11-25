import { ThirdPartyAttachment } from "@io-app/api-types/generated/definitions/communication/ThirdPartyAttachment";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { useIOToast } from "@io-app/design-system";
import { CommonActions } from "@react-navigation/native";
import { File } from "expo-file-system";
import I18n from "i18next";
import { useCallback, useEffect } from "react";

import NavigationService from "../../../navigation/NavigationService";
import { useIODispatch, useIOSelector, useIOStore } from "../../../store/hooks";
import { isAarAttachmentTtlError } from "../../pn/aar/utils/aarErrorMappings";
import {
  trackPNAttachmentDownloadFailure,
  trackPNAttachmentOpening
} from "../../pn/analytics";
import PN_ROUTES from "../../pn/navigation/routes";
import {
  SendOpeningSource,
  SendUserType
} from "../../pushNotifications/analytics";
import { trackThirdPartyMessageAttachmentShowPreview } from "../analytics";
import { MESSAGES_ROUTES } from "../navigation/routes";
import {
  cancelPreviousAttachmentDownload,
  clearRequestedAttachmentDownload,
  downloadAttachment
} from "../store/actions";
import {
  downloadedMessageAttachmentSelector,
  isDownloadingMessageAttachmentSelector,
  isRequestedAttachmentDownloadSelector,
  requestedDownloadErrorSelector
} from "../store/reducers/downloads";
import { decodeSendFailureReason, WrappedSendError } from "../utils";
import { attachmentDisplayName, toFileUri } from "../utils/attachments";

export const useAttachmentDownload = (
  messageId: string,
  attachment: ThirdPartyAttachment,
  sendOpeningSource: SendOpeningSource,
  sendUserType: SendUserType,
  serviceId: ServiceId,
  onPreNavigate?: () => void
) => {
  const attachmentId = attachment.id;
  const isSendAttachment = sendOpeningSource !== "not_set";

  const dispatch = useIODispatch();
  const store = useIOStore();
  const toast = useIOToast();

  const download = useIOSelector(state =>
    downloadedMessageAttachmentSelector(state, messageId, attachmentId)
  );
  const maybeDownloadError = useIOSelector(state =>
    requestedDownloadErrorSelector(state, messageId, attachmentId)
  );
  const isFetching = useIOSelector(state =>
    isDownloadingMessageAttachmentSelector(state, messageId, attachmentId)
  );

  const attachmentCategory = attachment.category;
  const doNavigate = useCallback(() => {
    dispatch(clearRequestedAttachmentDownload());
    onPreNavigate?.();
    if (isSendAttachment) {
      trackPNAttachmentOpening(
        sendOpeningSource,
        sendUserType,
        attachmentCategory
      );
      // since we are not sure if this hook will be called in a screen with a valid
      // navigation context, it is necessary to instead use the global navigation
      // service. The attachment is opened in the navigator showing the message,
      // as SEND messages are shown both in the messages and in the SEND one
      NavigationService.dispatchNavigationAction(
        CommonActions.navigate(PN_ROUTES.MESSAGE_ATTACHMENT, {
          attachmentId,
          messageId
        })
      );
    } else {
      NavigationService.dispatchNavigationAction(
        CommonActions.navigate(MESSAGES_ROUTES.MESSAGE_DETAIL_ATTACHMENT, {
          messageId,
          serviceId,
          attachmentId
        })
      );
    }
  }, [
    attachmentCategory,
    attachmentId,
    dispatch,
    isSendAttachment,
    messageId,
    onPreNavigate,
    sendOpeningSource,
    sendUserType,
    serviceId
  ]);

  const handleAttachmentDownloadSuccess = useCallback(
    async (downloadPath: string) => {
      if (new File(toFileUri(downloadPath)).exists) {
        doNavigate();
      } else {
        dispatch(clearRequestedAttachmentDownload());
      }
    },
    [dispatch, doNavigate]
  );

  const handleAttachmentDownloadFailure = useCallback(
    (downloadError: Error) => {
      dispatch(clearRequestedAttachmentDownload());
      if (isSendAttachment) {
        const reason =
          downloadError instanceof WrappedSendError
            ? downloadError.reason
            : decodeSendFailureReason({
                kind: "caught",
                error: downloadError
              });
        trackPNAttachmentDownloadFailure(attachmentCategory, reason);
      }
      const isAarTtlError = isAarAttachmentTtlError(downloadError.message);
      if (isAarTtlError) {
        toast.error(I18n.t("messageDetails.attachments.failing.aarTtlError"));
      } else {
        toast.error(I18n.t("messageDetails.attachments.failing.details"));
      }
    },
    [dispatch, isSendAttachment, attachmentCategory, toast]
  );

  const onModuleAttachmentPress = useCallback(async () => {
    if (isFetching) {
      return;
    }

    if (!isSendAttachment) {
      trackThirdPartyMessageAttachmentShowPreview();
    }

    // Make sure to cancel whatever download may already be running
    dispatch(cancelPreviousAttachmentDownload());

    if (download && new File(toFileUri(download.path)).exists) {
      doNavigate();
    } else {
      dispatch(
        downloadAttachment.request({
          attachment,
          messageId,
          skipMixpanelTrackingOnFailure: isSendAttachment,
          serviceId
        })
      );
    }
  }, [
    isFetching,
    isSendAttachment,
    dispatch,
    download,
    doNavigate,
    attachment,
    messageId,
    serviceId
  ]);

  useEffect(() => {
    const state = store.getState();
    const isDownloadRequested = isRequestedAttachmentDownloadSelector(
      state,
      messageId,
      attachmentId
    );
    if (download != null && isDownloadRequested) {
      void handleAttachmentDownloadSuccess(download.path);
    } else if (maybeDownloadError !== undefined) {
      handleAttachmentDownloadFailure(maybeDownloadError);
    }
  }, [
    attachmentId,
    download,
    handleAttachmentDownloadFailure,
    handleAttachmentDownloadSuccess,
    maybeDownloadError,
    messageId,
    store
  ]);

  const displayName = attachmentDisplayName(attachment);
  return { displayName, isFetching, onModuleAttachmentPress };
};
