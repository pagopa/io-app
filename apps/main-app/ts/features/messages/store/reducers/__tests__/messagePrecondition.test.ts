import { TagEnum as BaseTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryBase";
import { TagEnum as SENDTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPN";

import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import * as backendStatus from "../../../../../store/reducers/backendStatus/remoteConfig";
import {
  errorPreconditionStatusAction,
  idlePreconditionStatusAction,
  loadingContentPreconditionStatusAction,
  retrievingDataPreconditionStatusAction,
  scheduledPreconditionStatusAction,
  toErrorPayload,
  toIdlePayload,
  toLoadingContentPayload,
  toRetrievingDataPayload,
  toScheduledPayload,
  toUpdateRequiredPayload,
  updateRequiredPreconditionStatusAction
} from "../../actions/preconditions";
import {
  MessagePreconditionStatus,
  messageRequiresAppUpdateSelector,
  preconditionReducer,
  preconditionsCategoryTagSelector,
  preconditionsContentMarkdownSelector,
  preconditionsContentSelector,
  preconditionsFooterSelector,
  preconditionsMessageIdSelector,
  preconditionsRequireAppUpdateSelector,
  preconditionsTitleContentSelector,
  preconditionsTitleSelector,
  shouldPresentPreconditionsBottomSheetSelector
} from "../messagePrecondition";

const message = {
  messageId: "01J1FJADCJ53SN4A11J3TBSKQE",
  categoryTag: BaseTagEnum.GENERIC
};
const content = { title: "A title", markdown: "A markdown" };
const reason = "An error reason";
const idle = { state: "idle" } as const;
const scheduled = { state: "scheduled", ...message } as const;
const retrievingData = { state: "retrievingData", ...message } as const;
const shown = { state: "shown", ...message, content } as const;
const error = { state: "error", ...message, reason } as const;
const updateRequired = { state: "updateRequired", ...message } as const;

const dismiss = idlePreconditionStatusAction(toIdlePayload());
const scheduleSheet = scheduledPreconditionStatusAction(
  toScheduledPayload(message.messageId, message.categoryTag)
);
const retrieveDisclaimer = retrievingDataPreconditionStatusAction(
  toRetrievingDataPayload()
);
const showDisclaimer = loadingContentPreconditionStatusAction(
  toLoadingContentPayload(content)
);
const showDisclaimerError = errorPreconditionStatusAction(
  toErrorPayload(reason)
);
const showUpdate = updateRequiredPreconditionStatusAction(
  toUpdateRequiredPayload()
);

describe("messagePrecondition reducer", () => {
  test.each([
    {
      name: "schedule the sheet",
      initial: idle,
      action: scheduleSheet,
      expected: scheduled
    },
    {
      name: "load a scheduled disclaimer",
      initial: scheduled,
      action: retrieveDisclaimer,
      expected: retrievingData
    },
    {
      name: "show the disclaimer",
      initial: retrievingData,
      action: showDisclaimer,
      expected: shown
    },
    {
      name: "show a loading error",
      initial: retrievingData,
      action: showDisclaimerError,
      expected: error
    },
    {
      name: "show a rendering error",
      initial: shown,
      action: showDisclaimerError,
      expected: error
    },
    {
      name: "dismiss a loading disclaimer",
      initial: retrievingData,
      action: dismiss,
      expected: idle
    },
    {
      name: "dismiss a visible disclaimer",
      initial: shown,
      action: dismiss,
      expected: idle
    },
    {
      name: "dismiss a disclaimer error",
      initial: error,
      action: dismiss,
      expected: idle
    },
    {
      name: "show the update prompt",
      initial: scheduled,
      action: showUpdate,
      expected: updateRequired
    },
    {
      name: "dismiss an update prompt",
      initial: updateRequired,
      action: dismiss,
      expected: idle
    }
  ])("can $name", ({ initial, action, expected }) => {
    expect(preconditionReducer(initial, action)).toEqual(expected);
  });
});

const initialState = appReducer(undefined, applicationChangeState("active"));
const stateWithPrecondition = (precondition: MessagePreconditionStatus) => ({
  ...initialState,
  entities: {
    ...initialState.entities,
    messages: { ...initialState.entities.messages, precondition }
  }
});

describe("precondition selectors", () => {
  test.each([
    {
      current: idle,
      shouldPresent: false,
      layout: [undefined, undefined, undefined]
    },
    {
      current: scheduled,
      shouldPresent: true,
      layout: [undefined, undefined, undefined]
    },
    {
      current: retrievingData,
      shouldPresent: false,
      layout: ["loading", "loading", "view"]
    },
    {
      current: shown,
      shouldPresent: false,
      layout: ["header", "content", "content"]
    },
    {
      current: error,
      shouldPresent: false,
      layout: ["empty", "error", "view"]
    },
    {
      current: updateRequired,
      shouldPresent: false,
      layout: ["empty", "update", "update"]
    }
  ])(
    "selects the presentation and layout for $current.state",
    ({ current, shouldPresent, layout }) => {
      const state = stateWithPrecondition(current);
      expect(shouldPresentPreconditionsBottomSheetSelector(state)).toBe(
        shouldPresent
      );
      expect([
        preconditionsTitleContentSelector(state),
        preconditionsContentSelector(state),
        preconditionsFooterSelector(state)
      ]).toEqual(layout);
    }
  );

  it("selects the message and content from a visible disclaimer", () => {
    const state = stateWithPrecondition(shown);
    expect(preconditionsCategoryTagSelector(state)).toBe(message.categoryTag);
    expect(preconditionsMessageIdSelector(state)).toBe(message.messageId);
    expect(preconditionsTitleSelector(state)).toBe(content.title);
    expect(preconditionsContentMarkdownSelector(state)).toBe(content.markdown);
  });
});

describe("message update selectors", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test.each([
    {
      name: "a regular message on an older app",
      categoryTag: BaseTagEnum.GENERIC,
      supportsMessageDetails: false,
      requiresUpdate: true
    },
    {
      name: "a regular message on a supported app",
      categoryTag: BaseTagEnum.GENERIC,
      supportsMessageDetails: true,
      requiresUpdate: false
    },
    {
      name: "a SEND message when regular message details are blocked",
      categoryTag: SENDTagEnum.PN,
      supportsMessageDetails: false,
      requiresUpdate: false
    }
  ])(
    "returns $requiresUpdate for the message-details lock on $name",
    ({ categoryTag, supportsMessageDetails, requiresUpdate }) => {
      jest
        .spyOn(backendStatus, "isMessageDetailsAppVersionSupportedSelector")
        .mockReturnValue(supportsMessageDetails);
      expect(messageRequiresAppUpdateSelector(initialState, categoryTag)).toBe(
        requiresUpdate
      );
    }
  );

  test.each([
    {
      name: "SEND requires a newer version than regular message details",
      supportsSend: false,
      supportsMessageDetails: true,
      requiresUpdate: true
    },
    {
      name: "regular message details require a newer version than SEND",
      supportsSend: true,
      supportsMessageDetails: false,
      requiresUpdate: false
    }
  ])(
    "returns $requiresUpdate for a scheduled SEND sheet when $name",
    ({ supportsSend, supportsMessageDetails, requiresUpdate }) => {
      jest
        .spyOn(backendStatus, "isPnAppVersionSupportedSelector")
        .mockReturnValue(supportsSend);
      jest
        .spyOn(backendStatus, "isMessageDetailsAppVersionSupportedSelector")
        .mockReturnValue(supportsMessageDetails);
      const state = stateWithPrecondition({
        ...scheduled,
        categoryTag: SENDTagEnum.PN
      });
      expect(preconditionsRequireAppUpdateSelector(state)).toBe(requiresUpdate);
    }
  );
});
