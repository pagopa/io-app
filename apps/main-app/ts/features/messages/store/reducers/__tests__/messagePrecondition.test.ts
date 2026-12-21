import { TagEnum as BaseTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryBase";
import { TagEnum as PaymentTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPayment";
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
  const transitions = [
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
      name: "retry loading a disclaimer after an error",
      initial: error,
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
  ];

  test.each(transitions)("can $name", ({ initial, action, expected }) => {
    expect(preconditionReducer(initial, action)).toEqual(expected);
  });

  const actions = [
    dismiss,
    scheduleSheet,
    retrieveDisclaimer,
    showDisclaimer,
    showDisclaimerError,
    showUpdate
  ];
  const unchanged = [
    idle,
    scheduled,
    retrievingData,
    shown,
    error,
    updateRequired
  ].flatMap(initial =>
    actions
      .filter(
        action =>
          !transitions.some(
            transition =>
              transition.initial === initial && transition.action === action
          )
      )
      .map(action => ({
        name: `${initial.state} stays unchanged on ${action.type}`,
        initial,
        action
      }))
  );

  test.each(unchanged)("$name", ({ initial, action }) => {
    expect(preconditionReducer(initial, action)).toEqual(initial);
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

  test.each([
    { current: idle, expectedMessage: undefined, expectedContent: undefined },
    {
      current: scheduled,
      expectedMessage: message,
      expectedContent: undefined
    },
    {
      current: retrievingData,
      expectedMessage: message,
      expectedContent: undefined
    },
    { current: shown, expectedMessage: message, expectedContent: content },
    { current: error, expectedMessage: message, expectedContent: undefined },
    {
      current: updateRequired,
      expectedMessage: message,
      expectedContent: undefined
    }
  ])(
    "selects message metadata and content for $current.state",
    ({ current, expectedMessage, expectedContent }) => {
      const state = stateWithPrecondition(current);
      expect(preconditionsCategoryTagSelector(state)).toBe(
        expectedMessage?.categoryTag
      );
      expect(preconditionsMessageIdSelector(state)).toBe(
        expectedMessage?.messageId
      );
      expect(preconditionsTitleSelector(state)).toBe(expectedContent?.title);
      expect(preconditionsContentMarkdownSelector(state)).toBe(
        expectedContent?.markdown
      );
    }
  );
});

describe("messageRequiresAppUpdateSelector", () => {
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
});

describe("preconditionsRequireAppUpdateSelector", () => {
  const mockVersionSupport = ({
    send,
    details
  }: {
    details: boolean;
    send: boolean;
  }) => {
    jest
      .spyOn(backendStatus, "isPnAppVersionSupportedSelector")
      .mockReturnValue(send);
    jest
      .spyOn(backendStatus, "isMessageDetailsAppVersionSupportedSelector")
      .mockReturnValue(details);
  };

  afterEach(() => {
    jest.restoreAllMocks();
  });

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
      mockVersionSupport({
        send: supportsSend,
        details: supportsMessageDetails
      });
      const state = stateWithPrecondition({
        ...scheduled,
        categoryTag: SENDTagEnum.PN
      });
      expect(preconditionsRequireAppUpdateSelector(state)).toBe(requiresUpdate);
    }
  );

  test.each([
    { name: BaseTagEnum.GENERIC },
    { name: BaseTagEnum.EU_COVID_CERT },
    { name: BaseTagEnum.LEGAL_MESSAGE },
    { name: PaymentTagEnum.PAYMENT }
  ])(
    "uses the message-details version for scheduled $name messages",
    ({ name: categoryTag }) => {
      const state = stateWithPrecondition({ ...scheduled, categoryTag });

      mockVersionSupport({ send: true, details: false });
      expect(preconditionsRequireAppUpdateSelector(state)).toBe(true);

      mockVersionSupport({ send: false, details: true });
      expect(preconditionsRequireAppUpdateSelector(state)).toBe(false);
    }
  );

  test.each([
    { name: "idle", current: idle },
    { name: "retrieving data", current: retrievingData },
    { name: "shown", current: shown },
    { name: "in error", current: error }
  ])(
    "returns false while $name even when both versions are unsupported",
    ({ current }) => {
      mockVersionSupport({ send: false, details: false });
      expect(
        preconditionsRequireAppUpdateSelector(stateWithPrecondition(current))
      ).toBe(false);
    }
  );

  it("keeps an update prompt active even when both versions are supported", () => {
    mockVersionSupport({ send: true, details: true });
    expect(
      preconditionsRequireAppUpdateSelector(
        stateWithPrecondition(updateRequired)
      )
    ).toBe(true);
  });
});
