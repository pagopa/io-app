import { fireEvent } from "@testing-library/react-native";
import I18n from "i18next";
import _ from "lodash";
import { Alert, AlertButton } from "react-native";
import { createStore } from "redux";
import { createActor } from "xstate";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../../utils/testWrapper";
import { itwEidIssuanceMachine } from "../../../../machine/eid/machine";
import { ItwEidIssuanceMachineContext } from "../../../../machine/eid/provider";
import { testEidIssuanceDeps } from "../../../../machine/utils/testDeps";
import { ITW_ROUTES } from "../../../../navigation/routes";
import ItwSpidIdpLoginScreen from "../ItwSpidIdpLoginScreen";

jest.mock("react-native-webview", () => {
  const { View } = require("react-native");
  const WebView = (props: object) => <View {...props} />;
  return { WebView, default: WebView, __esModule: true };
});

describe("ItwSpidIdpLoginScreen", () => {
  it("sends the machine back to the IdP selection when the user confirms the dismissal", () => {
    jest
      .spyOn(Alert, "alert")
      .mockImplementation((_title, _body, buttons?: Array<AlertButton>) =>
        buttons?.[1]?.onPress?.()
      );

    const navigateToIdpSelectionScreen = jest.fn();
    const navigateToIdentificationScreen = jest.fn();
    const logic = itwEidIssuanceMachine.provide({
      actions: {
        onInit: jest.fn(),
        navigateToIdpSelectionScreen,
        navigateToIdentificationScreen
      }
    });
    const initialSnapshot = createActor(logic, {
      input: { deps: testEidIssuanceDeps() }
    }).getSnapshot();

    const globalState = appReducer(undefined, applicationChangeState("active"));
    const { getByLabelText } =
      renderScreenWithNavigationStoreContext<GlobalState>(
        () => (
          <ItwEidIssuanceMachineContext.Provider
            logic={logic}
            options={{
              snapshot: _.merge(initialSnapshot, {
                value: {
                  UserIdentification: { Spid: "CompletingSpidAuthFlow" }
                },
                context: {
                  authenticationContext: { authUrl: "https://test.it" }
                }
              })
            }}
          >
            <ItwSpidIdpLoginScreen />
          </ItwEidIssuanceMachineContext.Provider>
        ),
        ITW_ROUTES.IDENTIFICATION.SPID.LOGIN,
        {},
        createStore(appReducer, globalState as any)
      );

    fireEvent.press(getByLabelText(I18n.t("global.buttons.back")));

    expect(navigateToIdpSelectionScreen).toHaveBeenCalledTimes(1);
    expect(navigateToIdentificationScreen).not.toHaveBeenCalled();
  });
});
