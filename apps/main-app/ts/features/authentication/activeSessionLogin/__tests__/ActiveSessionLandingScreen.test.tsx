import { act, fireEvent } from "@testing-library/react-native";
import { createStore } from "redux";

import { applicationChangeState } from "../../../../store/actions/application";
import { appReducer } from "../../../../store/reducers";
import { renderScreenWithNavigationStoreContext } from "../../../../utils/testWrapper";
import { AUTHENTICATION_ROUTES } from "../../common/navigation/routes";
import { ActiveSessionLandingScreen } from "../screens/ActiveSessionLandingScreen";

const mockNavigateToCieIdLoginScreen = jest.fn();
const mockNavigate = jest.fn();

jest.mock("@react-navigation/native", () => {
  const actualNav = jest.requireActual("@react-navigation/native");
  return {
    ...actualNav,
    useNavigation: () => ({
      ...actualNav.useNavigation(),
      navigate: mockNavigate,
      goBack: jest.fn()
    })
  };
});

jest.mock("../../login/hooks/useNavigateToLoginMethod", () => ({
  __esModule: true,
  default: () => ({
    navigateToCieIdLoginScreen: mockNavigateToCieIdLoginScreen,
    isCieSupported: true
  })
}));

jest.mock("@expo/ui/community/bottom-sheet", () =>
  jest.requireActual("../../../../__mocks__/@expo/ui/community/bottom-sheet")
);
jest.mock("../../common/analytics");

describe("ActiveSessionLandingScreen", () => {
  afterEach(jest.clearAllMocks);

  it("Should be defined", () => {
    const component = renderComponent();
    expect(component).toBeDefined();
  });

  it("Should match the snapshot", () => {
    const component = renderComponent();
    expect(component).toMatchSnapshot();
  });

  it("Should open the bottom sheet on CIE button press", async () => {
    const { getByTestId } = renderComponent();

    await act(async () => {
      const loginWithCie = getByTestId("landing-button-login-cie");
      fireEvent.press(loginWithCie);
    });

    expect(mockNavigateToCieIdLoginScreen).not.toHaveBeenCalled();
  });
});

const renderComponent = () => {
  const globalState = appReducer(undefined, applicationChangeState("active"));
  const store = createStore(appReducer, globalState as any);

  return renderScreenWithNavigationStoreContext(
    ActiveSessionLandingScreen,
    AUTHENTICATION_ROUTES.LANDING,
    {},
    store
  );
};
