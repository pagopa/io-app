import { MessageCategory } from "@io-app/api-types/generated/definitions/communication/MessageCategory";
import { TagEnum as BaseTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryBase";
import { TagEnum as PaymentTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPayment";
import { TagEnum as PNTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPN";
import { renderHook } from "@testing-library/react-native";

import PN_ROUTES from "../../../pn/navigation/routes";
import { MESSAGES_ROUTES } from "../../navigation/routes";
import { useOpenMessage } from "../useOpenMessage";

const mockNavigate = jest.fn();
jest.mock("../../../../navigation/params/AppParamsList", () => ({
  ...jest.requireActual("../../../../navigation/params/AppParamsList"),
  useIONavigation: () => ({ navigate: mockNavigate })
}));

const MESSAGE_ID = "01HGRNT85KP8TC5APFQWAA3HJK";

const standardParams = {
  screen: MESSAGES_ROUTES.MESSAGE_DETAIL,
  params: { messageId: MESSAGE_ID, fromNotification: false }
};

type Scenario = {
  categoryTag: MessageCategory["tag"];
  expectedParams: object;
  name: string;
};

const scenarios: ReadonlyArray<Scenario> = [
  {
    name: "a generic message",
    categoryTag: BaseTagEnum.GENERIC,
    expectedParams: standardParams
  },
  {
    name: "a legal message",
    categoryTag: BaseTagEnum.LEGAL_MESSAGE,
    expectedParams: standardParams
  },
  {
    name: "a payment message",
    categoryTag: PaymentTagEnum.PAYMENT,
    expectedParams: standardParams
  },
  {
    name: "a green pass",
    categoryTag: BaseTagEnum.EU_COVID_CERT,
    expectedParams: standardParams
  },
  {
    name: "a SEND message",
    categoryTag: PNTagEnum.PN,
    expectedParams: {
      screen: PN_ROUTES.MESSAGE_DETAILS,
      params: {
        messageId: MESSAGE_ID,
        sendOpeningSource: "message",
        sendUserType: "not_set"
      }
    }
  }
];

describe("useOpenMessage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(scenarios)(
    "should open $name in its screen",
    ({ categoryTag, expectedParams }) => {
      const { result } = renderHook(useOpenMessage);

      result.current(MESSAGE_ID, categoryTag);

      expect(mockNavigate).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith(
        MESSAGES_ROUTES.MESSAGES_NAVIGATOR,
        expectedParams
      );
    }
  );
});
