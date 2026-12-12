import { act } from "@testing-library/react-native";
import configureMockStore from "redux-mock-store";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import { ITW_ROUTES } from "../../../../navigation/routes";
import { ItwCieAuthenticationScreen } from "../ItwCieAuthenticationScreen";

jest.mock("react-native-webview", () => {
  const { View } = jest.requireActual("react-native");
  return (props: object) => <View {...props} testID="idp-webview" />;
});

type MockSnapshot = {
  context: {
    authenticationContext?: { authUrl: string };
    identification: { mode: "ciePin"; pin: string };
  };
};

const mockState: { snapshot: MockSnapshot } = {
  snapshot: {
    context: { identification: { mode: "ciePin", pin: "12345678" } }
  }
};
const mockListeners = new Set<() => void>();
const setSnapshot = (snapshot: MockSnapshot) => {
  // eslint-disable-next-line functional/immutable-data
  mockState.snapshot = snapshot;
  mockListeners.forEach(listener => listener());
};

jest.mock("../../../../machine/eid/provider", () => {
  const { useSyncExternalStore } = jest.requireActual("react");
  const subscribe = (listener: () => void) => {
    mockListeners.add(listener);
    return () => mockListeners.delete(listener);
  };
  return {
    ItwEidIssuanceMachineContext: {
      useActorRef: () => ({ send: jest.fn() }),
      useSelector: (select: (snapshot: MockSnapshot) => unknown) =>
        select(useSyncExternalStore(subscribe, () => mockState.snapshot))
    }
  };
});

describe("ItwCieAuthenticationScreen", () => {
  it("keeps the same loader mounted when the authentication url arrives", () => {
    const { getByTestId, getByText } = renderScreenWithNavigationStoreContext(
      ItwCieAuthenticationScreen,
      ITW_ROUTES.IDENTIFICATION.CIE.AUTH_SCREEN,
      {},
      configureMockStore<GlobalState>()(
        appReducer(undefined, applicationChangeState("active"))
      )
    );
    const loader = getByText("Attendi qualche secondo...");

    act(() =>
      setSnapshot({
        context: {
          ...mockState.snapshot.context,
          authenticationContext: { authUrl: "https://idp.example.org" }
        }
      })
    );

    expect(getByTestId("idp-webview")).toBeTruthy();
    expect(loader).toBeOnTheScreen();
  });
});
