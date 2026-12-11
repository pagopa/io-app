import { MessageCategory } from "@io-app/api-types/generated/definitions/communication/MessageCategory";
import { TagEnum as SENDTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPN";
import { ThirdPartyMessagePrecondition } from "@io-app/api-types/generated/definitions/communication/ThirdPartyMessagePrecondition";
import { getType } from "typesafe-actions";

import { Action } from "../../../../store/actions/types";
import {
  isMessageDetailsAppVersionSupportedSelector,
  isPnAppVersionSupportedSelector
} from "../../../../store/reducers/backendStatus/remoteConfig";
import { GlobalState } from "../../../../store/reducers/types";
import {
  errorPreconditionStatusAction,
  idlePreconditionStatusAction,
  loadingContentPreconditionStatusAction,
  retrievingDataPreconditionStatusAction,
  scheduledPreconditionStatusAction,
  updateRequiredPreconditionStatusAction
} from "../actions/preconditions";

export type MessagePreconditionStatus =
  | ErrorPreconditionStatus
  | IdlePreconditionStatus
  | RetrievingDataPreconditionStatus
  | ScheduledPreconditionStatus
  | ShownPreconditionStatus
  | UpdateRequiredPreconditionStatus;

type ErrorPreconditionStatus = MessagePreconditionData & {
  reason: string;
  state: "error";
};
type IdlePreconditionStatus = {
  state: "idle";
};
type MessagePreconditionData = {
  categoryTag: MessageCategory["tag"];
  messageId: string;
};
type MessagePreconditionState = MessagePreconditionStatus["state"];
type MessagePreconditionStatusWithData = Exclude<
  MessagePreconditionStatus,
  IdlePreconditionStatus
>;

type PreconditionContent = "content" | "error" | "loading" | "update";

type PreconditionContentLayout = {
  content: PreconditionContent;
  footer: PreconditionFooter;
  title: PreconditionTitleContent;
};
type PreconditionFooter = "content" | "update" | "view";
type PreconditionTitleContent = "empty" | "header" | "loading";
type RetrievingDataPreconditionStatus = MessagePreconditionData & {
  state: "retrievingData";
};
type ScheduledPreconditionStatus = MessagePreconditionData & {
  state: "scheduled";
};
type ShownPreconditionStatus = MessagePreconditionData & {
  content: ThirdPartyMessagePrecondition;
  state: "shown";
};
type UpdateRequiredPreconditionStatus = MessagePreconditionData & {
  state: "updateRequired";
};

const INITIAL_STATE: IdlePreconditionStatus = {
  state: "idle"
};

export const preconditionReducer = (
  state: MessagePreconditionStatus = INITIAL_STATE,
  action: Action
): MessagePreconditionStatus => {
  switch (action.type) {
    case getType(errorPreconditionStatusAction):
      if (state.state === "retrievingData" || state.state === "shown") {
        return {
          state: "error",
          messageId: state.messageId,
          categoryTag: state.categoryTag,
          reason: action.payload.reason
        };
      }
      break;
    case getType(idlePreconditionStatusAction):
      if (state.state !== "scheduled") {
        return { state: "idle" };
      }
      break;

    case getType(loadingContentPreconditionStatusAction):
      if (state.state === "retrievingData") {
        return {
          state: "shown",
          messageId: state.messageId,
          categoryTag: state.categoryTag,
          content: action.payload.content
        };
      }
      break;

    case getType(retrievingDataPreconditionStatusAction):
      if (state.state === "error" || state.state === "scheduled") {
        return {
          state: "retrievingData",
          messageId: state.messageId,
          categoryTag: state.categoryTag
        };
      }
      break;

    case getType(scheduledPreconditionStatusAction):
      if (state.state === "idle") {
        return {
          state: "scheduled",
          messageId: action.payload.messageId,
          categoryTag: action.payload.categoryTag
        };
      }
      break;

    case getType(updateRequiredPreconditionStatusAction):
      if (state.state === "scheduled") {
        return {
          state: "updateRequired",
          messageId: state.messageId,
          categoryTag: state.categoryTag
        };
      }

      break;
  }
  return state;
};

const hasPreconditionContent = (
  precondition: MessagePreconditionStatus
): precondition is ShownPreconditionStatus => precondition.state === "shown";

const hasPreconditionMessage = (
  precondition: MessagePreconditionStatus
): precondition is MessagePreconditionStatusWithData =>
  precondition.state !== "idle";

const getMessagePrecondition = (state: GlobalState) =>
  state.entities.messages.precondition;

export const shouldPresentPreconditionsBottomSheetSelector = (
  state: GlobalState
) => getMessagePrecondition(state).state === "scheduled";

/**
 * SEND messages are locked by their own `pn.min_app_version`, so the message
 * details lock only applies to the other categories.
 */
export const messageRequiresAppUpdateSelector = (
  state: GlobalState,
  categoryTag: MessageCategory["tag"]
) =>
  categoryTag !== SENDTagEnum.PN &&
  !isMessageDetailsAppVersionSupportedSelector(state);

export const preconditionsRequireAppUpdateSelector = (state: GlobalState) => {
  const precondition = getMessagePrecondition(state);

  if (precondition.state === "updateRequired") {
    return true;
  }

  if (precondition.state !== "scheduled") {
    return false;
  }

  const isVersionSupported =
    precondition.categoryTag === SENDTagEnum.PN
      ? isPnAppVersionSupportedSelector(state)
      : isMessageDetailsAppVersionSupportedSelector(state);

  return !isVersionSupported;
};

export const preconditionsTitleSelector = (state: GlobalState) => {
  const precondition = getMessagePrecondition(state);

  return hasPreconditionContent(precondition)
    ? precondition.content.title
    : undefined;
};

export const preconditionsContentMarkdownSelector = (state: GlobalState) => {
  const precondition = getMessagePrecondition(state);

  return hasPreconditionContent(precondition)
    ? precondition.content.markdown
    : undefined;
};

export const preconditionsCategoryTagSelector = (state: GlobalState) => {
  const precondition = getMessagePrecondition(state);

  return hasPreconditionMessage(precondition)
    ? precondition.categoryTag
    : undefined;
};

export const preconditionsMessageIdSelector = (state: GlobalState) => {
  const precondition = getMessagePrecondition(state);

  return hasPreconditionMessage(precondition)
    ? precondition.messageId
    : undefined;
};

const PRECONDITION_CONTENT_LAYOUT_BY_STATE: Record<
  MessagePreconditionState,
  PreconditionContentLayout | undefined
> = {
  error: {
    title: "empty",
    content: "error",
    footer: "view"
  },
  idle: undefined,
  retrievingData: {
    title: "loading",
    content: "loading",
    footer: "view"
  },
  scheduled: undefined,
  shown: {
    title: "header",
    content: "content",
    footer: "content"
  },
  updateRequired: {
    title: "empty",
    content: "update",
    footer: "update"
  }
};

const getPreconditionContentByState = (state: GlobalState) =>
  PRECONDITION_CONTENT_LAYOUT_BY_STATE[getMessagePrecondition(state).state];
export const preconditionsTitleContentSelector = (state: GlobalState) =>
  getPreconditionContentByState(state)?.title;
export const preconditionsContentSelector = (state: GlobalState) =>
  getPreconditionContentByState(state)?.content;
export const preconditionsFooterSelector = (state: GlobalState) =>
  getPreconditionContentByState(state)?.footer;
