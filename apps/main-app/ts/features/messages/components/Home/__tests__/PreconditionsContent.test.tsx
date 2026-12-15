import { TagEnum as BaseTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryBase";
import { TagEnum as SENDTagEnum } from "@io-app/api-types/generated/definitions/communication/MessageCategoryPN";
import { fireEvent, screen } from "@testing-library/react-native";
import { constUndefined } from "fp-ts/lib/function";
import I18n from "i18next";
import { createStore } from "redux";

import { applicationChangeState } from "../../../../../store/actions/application";
import { backendStatusLoadSuccess } from "../../../../../store/actions/backendStatus";
import { appReducer } from "../../../../../store/reducers";
import { baseRawBackendStatus } from "../../../../../store/reducers/__mock__/backendStatus";
import { mockAccessibilityInfo } from "../../../../../utils/testAccessibility";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import { MESSAGES_ROUTES } from "../../../navigation/routes";
import {
  scheduledPreconditionStatusAction,
  toScheduledPayload,
  toUpdateRequiredPayload,
  updateRequiredPreconditionStatusAction
} from "../../../store/actions/preconditions";
import * as messagePreconditions from "../../../store/reducers/messagePrecondition";
import { PreconditionsContent } from "../PreconditionsContent";

const mockDispatch = jest.fn();
jest.mock("react-redux", () => ({
  ...jest.requireActual<typeof import("react-redux")>("react-redux"),
  useDispatch: () => mockDispatch
}));

jest.mock("../../../../../components/ui/AnimatedPictogram", () => ({
  AnimatedPictogram: () => null,
  IoAnimatedPictogramsAssets: {}
}));

const sendMinAppVersion = "2.0.0.0";
const messageDetailsMinAppVersion = "3.0.0.0";

describe("PreconditionsContent", () => {
  afterEach(() => {
    jest.resetAllMocks();
    jest.restoreAllMocks();
    mockAccessibilityInfo(false);
  });
  it("should match snapshot when content category is 'content' but markdown is undefined", () => {
    jest
      .spyOn(messagePreconditions, "preconditionsContentSelector")
      .mockImplementation(_ => "content");
    jest
      .spyOn(messagePreconditions, "preconditionsContentMarkdownSelector")
      .mockImplementation(constUndefined);
    const component = renderComponent();
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when content category is 'content' and markdown is defined", () => {
    jest
      .spyOn(messagePreconditions, "preconditionsContentSelector")
      .mockImplementation(_ => "content");
    jest
      .spyOn(messagePreconditions, "preconditionsContentMarkdownSelector")
      .mockImplementation(_ => "A markdown content");
    const component = renderComponent();
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when content category is 'error'", () => {
    jest
      .spyOn(messagePreconditions, "preconditionsContentSelector")
      .mockImplementation(_ => "error");
    const component = renderComponent();
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should match snapshot when content category is 'loading'", () => {
    jest
      .spyOn(messagePreconditions, "preconditionsContentSelector")
      .mockImplementation(_ => "loading");
    const component = renderComponent();
    expect(component.toJSON()).toMatchSnapshot();
  });
  test.each([
    {
      name: "SEND",
      categoryTag: SENDTagEnum.PN,
      minAppVersion: sendMinAppVersion,
      copyKey: "features.messages.updateBottomSheet"
    },
    {
      name: "message details",
      categoryTag: BaseTagEnum.GENERIC,
      minAppVersion: messageDetailsMinAppVersion,
      copyKey: "features.messages.updateBottomSheet.messageDetails"
    }
  ] as const)(
    "shows the $name update copy and its configured minimum version",
    ({ categoryTag, minAppVersion, copyKey }) => {
      renderComponent(undefined, categoryTag);

      const subtitle = I18n.t(`${copyKey}.subtitle`, { value: minAppVersion });
      expect(subtitle).toContain(minAppVersion);
      expect(screen.getByText(I18n.t(`${copyKey}.title`))).toBeOnTheScreen();
      expect(screen.getByText(subtitle)).toBeOnTheScreen();
    }
  );
  it("should match snapshot when content category is undefined", () => {
    jest
      .spyOn(messagePreconditions, "preconditionsContentSelector")
      .mockImplementation(constUndefined);
    const component = renderComponent();
    expect(component.toJSON()).toMatchSnapshot();
  });
  it("should render the markdown and open internal links through the given 'linkTo'", () => {
    jest
      .spyOn(messagePreconditions, "preconditionsContentSelector")
      .mockImplementation(_ => "content");
    jest
      .spyOn(messagePreconditions, "preconditionsContentMarkdownSelector")
      .mockImplementation(_ => "[Open messages](ioit://main/messages)");
    const linkTo = jest.fn();
    renderComponent(linkTo);

    fireEvent.press(screen.getByText("Open messages"));

    expect(linkTo).toHaveBeenCalledTimes(1);
    expect(linkTo).toHaveBeenCalledWith("/main/messages");
  });
});

const renderComponent = (
  linkTo: (path: string) => void = jest.fn(),
  updateCategory?: BaseTagEnum | SENDTagEnum
) => {
  const store = createStore(appReducer);
  store.dispatch(applicationChangeState("active"));
  if (updateCategory !== undefined) {
    store.dispatch(
      backendStatusLoadSuccess({
        ...baseRawBackendStatus,
        config: {
          ...baseRawBackendStatus.config,
          pn: {
            ...baseRawBackendStatus.config.pn,
            min_app_version: {
              ios: sendMinAppVersion,
              android: sendMinAppVersion
            }
          },
          messageDetails: {
            min_app_version: {
              ios: messageDetailsMinAppVersion,
              android: messageDetailsMinAppVersion
            }
          }
        }
      })
    );
    store.dispatch(
      scheduledPreconditionStatusAction(
        toScheduledPayload("01J1PVGMXAZ2SGCQ4H3341MARC", updateCategory)
      )
    );
    store.dispatch(
      updateRequiredPreconditionStatusAction(toUpdateRequiredPayload())
    );
  }

  return renderScreenWithNavigationStoreContext(
    () => <PreconditionsContent footerHeight={84} linkTo={linkTo} />,
    MESSAGES_ROUTES.MESSAGES_HOME,
    {},
    store
  );
};
