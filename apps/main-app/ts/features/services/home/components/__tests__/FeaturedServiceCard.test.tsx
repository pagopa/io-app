import { StyleSheet } from "react-native";
import { createStore } from "redux";

import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { GlobalState } from "../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import { SERVICES_ROUTES } from "../../../common/navigation/routes";
import {
  FeaturedServiceCard,
  FeaturedServiceCardProps
} from "../FeaturedServiceCard";

const testID = "FeaturedServiceCardTestID";

describe("FeaturedServiceCard", () => {
  it(`should match the snapshot`, () => {
    const component = render({
      id: "1",
      name: "### Service ###",
      accessibilityLabel: "### Accessibility Label ###",
      onPress: () => undefined,
      testID
    });
    expect(component).toMatchSnapshot();
  });

  it(`should render card without pressable wrapper`, () => {
    const { queryByTestId } = render({
      id: "1",
      name: "### Service ###",
      accessibilityLabel: "### Accessibility Label ###",
      testID
    });
    expect(queryByTestId(`${testID}-pressable`)).toBeNull();
  });

  it(`should match the snapshot when isNew is true`, () => {
    const component = render({
      id: "1",
      name: "### Service ###",
      accessibilityLabel: "### Accessibility Label ###",
      onPress: () => undefined,
      isNew: true,
      testID
    });
    expect(component).toMatchSnapshot();
  });

  it("renders wide card partner names on one line", () => {
    const { getByText } = render({
      id: "1",
      name: "### Long partner name ###",
      organizationName: "Organization",
      variant: "wide"
    });

    expect(getByText("### Long partner name ###").props.numberOfLines).toBe(1);
  });

  it("renders wide card logos inside the design system avatar frame", () => {
    const { getByTestId } = render({
      id: "1",
      logoUri: { uri: "https://example.com/logo.png" },
      name: "### Service ###",
      variant: "wide"
    });

    expect(
      StyleSheet.flatten(getByTestId("avatar_image").props.style)
    ).toMatchObject({ resizeMode: "contain" });
  });
});

function render(props: FeaturedServiceCardProps) {
  const globalState = appReducer(undefined, applicationChangeState("active"));
  return renderScreenWithNavigationStoreContext<GlobalState>(
    () => <FeaturedServiceCard {...props} />,
    SERVICES_ROUTES.SERVICES_HOME,
    {},
    createStore(appReducer, globalState as any)
  );
}
