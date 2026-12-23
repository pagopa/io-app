import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { screen } from "@testing-library/react-native";
import { Store } from "redux";
import configureMockStore from "redux-mock-store";

import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { GlobalState } from "../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import { MESSAGES_ROUTES } from "../../../navigation/routes";
import { MessageDetailsBody } from "../MessageDetailsBody";

jest.mock("@io-app/expo-device-internal", () => ({
  isDisplayZoomed: () => false
}));

jest.mock("expo-application", () => ({
  nativeApplicationVersion: "2.0.0.0",
  nativeBuildVersion: "0"
}));

const serviceId = "01JRAEYE4SKF5BEW41J9H9NWFM" as ServiceId;

describe("MessageDetailsBody line breaks", () => {
  test.each([
    { name: "soft break", input: "One\nTwo", expected: "One Two" },
    { name: "CRLF", input: "One\r\nTwo", expected: "One Two" },
    { name: "hard break", input: "One  \nTwo", expected: "One\nTwo" },
    { name: "legacy HTML", input: "One<br>Two", expected: "One\nTwo" }
  ])("$name", ({ input, expected }) => {
    renderComponent(input);
    expect(screen.getByText(expected, { normalizer: text => text })).toBeTruthy();
  });

  it("keeps paragraphs separate", () => {
    renderComponent("One\n\nTwo");
    expect(screen.getByText("One")).toBeTruthy();
    expect(screen.getByText("Two")).toBeTruthy();
  });
});

const renderComponent = (markdown: string) => {
  const baseState = appReducer(undefined, applicationChangeState("active"));
  const mockStore = configureMockStore<GlobalState>();
  const store: Store<GlobalState> = mockStore(baseState);

  return renderScreenWithNavigationStoreContext<GlobalState>(
    () => (
      <MessageDetailsBody messageMarkdown={markdown} serviceId={serviceId} />
    ),
    MESSAGES_ROUTES.MESSAGE_DETAIL,
    {},
    store
  );
};
