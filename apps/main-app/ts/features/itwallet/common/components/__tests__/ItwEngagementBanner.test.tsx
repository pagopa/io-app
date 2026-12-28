import { fireEvent, render } from "@testing-library/react-native";
import I18n from "i18next";
import { ReactTestInstance } from "react-test-renderer";

import { withStore } from "../../../../../utils/jest/withStore";
import { ItwEngagementBanner as ItwEngagementBannerComponent } from "../ItwEngagementBanner";

jest.mock("../../../../../hooks/useReduceMotionEnabled", () => ({
  useReduceMotionEnabled: jest.fn(() => false)
}));

const ItwEngagementBanner = withStore(ItwEngagementBannerComponent);

const hasAccessibleAncestor = (element: ReactTestInstance) => {
  // eslint-disable-next-line functional/no-let
  let node = element.parent;
  while (node) {
    if (typeof node.type === "string" && node.props.accessible === true) {
      return true;
    }
    node = node.parent;
  }
  return false;
};

const renderComponent = (dismissable: boolean) => {
  const onPress = jest.fn();
  const onDismiss = jest.fn();
  const component = render(
    <ItwEngagementBanner
      action="Action"
      description="Description"
      dismissable={dismissable}
      onDismiss={onDismiss}
      onPress={onPress}
      testID="itwEngagementBannerTestID"
      title="Title"
    />
  );
  return { ...component, onPress, onDismiss };
};

describe("ItwEngagementBanner", () => {
  it("should expose the close button to screen readers", () => {
    const { getByLabelText, onDismiss } = renderComponent(true);
    const closeButton = getByLabelText(I18n.t("global.buttons.close"));

    expect(hasAccessibleAncestor(closeButton)).toBe(false);

    fireEvent.press(closeButton);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("should expose the action button to screen readers", () => {
    const { getByTestId, onPress } = renderComponent(false);
    const actionButton = getByTestId("itwEngagementBannerActionButtonTestID");

    expect(hasAccessibleAncestor(actionButton)).toBe(false);

    fireEvent.press(actionButton);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("should not render the close button when not dismissable", () => {
    const { queryByTestId } = renderComponent(false);
    expect(queryByTestId("itwEngagementBannerCloseButtonTestID")).toBeNull();
  });
});
