import { act, fireEvent, render } from "@testing-library/react-native";
import { Provider } from "react-redux";
import { createStore } from "redux";

import { applicationChangeState } from "../../../../store/actions/application";
import { appReducer } from "../../../../store/reducers";
import * as analytics from "../../analytics";
import { startTourAction } from "../../store/actions";
import { TourProvider } from "../TourProvider";

const GROUP_ID = "testGroup";

describe("TourOverlay", () => {
  it("should complete the tour and track 'close' when tapping outside the tooltip", () => {
    const trackSpy = jest
      .spyOn(analytics, "trackTourGuideAction")
      .mockImplementation(() => undefined);
    const store = createStore(
      appReducer,
      appReducer(undefined, applicationChangeState("active")) as any
    );

    const { getByTestId } = render(
      <Provider store={store}>
        <TourProvider />
      </Provider>
    );

    act(() => {
      store.dispatch(startTourAction({ groupId: GROUP_ID }));
    });
    fireEvent.press(getByTestId("tourOverlayBackdrop"));

    expect(store.getState().features.tour.activeGroupId).toBeUndefined();
    expect(store.getState().features.tour.completed).toContain(GROUP_ID);
    expect(trackSpy).toHaveBeenCalledWith(GROUP_ID, "close");
  });
});
