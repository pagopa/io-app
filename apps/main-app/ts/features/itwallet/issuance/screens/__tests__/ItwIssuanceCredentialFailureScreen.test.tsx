import { IOButton } from "@io-app/design-system";
import I18n from "i18next";
import { createStore } from "redux";
import { createActor } from "xstate";

import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { GlobalState } from "../../../../../store/reducers/types";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import { CredentialType } from "../../../common/utils/itwMocksUtils";
import {
  CredentialIssuanceFailure,
  CredentialIssuanceFailureType
} from "../../../machine/credential/failure";
import { itwCredentialIssuanceMachine } from "../../../machine/credential/machine";
import { ItwCredentialIssuanceMachineContext } from "../../../machine/credential/provider";
import {
  testCredentialIssuanceDeps,
  testMachineStore
} from "../../../machine/utils/testDeps";
import { ITW_ROUTES } from "../../../navigation/routes";
import { InvalidTslCredentialStatus } from "../../../statusList/utils/errors";
import { ItwIssuanceCredentialFailureScreen } from "../ItwIssuanceCredentialFailureScreen";

describe("ItwIssuanceCredentialFailureScreen", () => {
  it("keeps the close action primary for invalid status failures without a custom message", () => {
    const { UNSAFE_getAllByType, getByTestId } = renderComponent(
      {
        type: CredentialIssuanceFailureType.INVALID_STATUS_BY_TSL,
        reason: new InvalidTslCredentialStatus("mock-credential", "0xFF")
      } as CredentialIssuanceFailure,
      // A credential with its own contact methods, which must not be shown
      CredentialType.EUROPEAN_HEALTH_INSURANCE_CARD
    );

    const [primary, secondary] = UNSAFE_getAllByType(IOButton);
    expect(primary.props.label).toBe(
      I18n.t(
        "features.itWallet.issuance.notEntitledCredentialError.primaryAction"
      )
    );
    expect(secondary.props.label).toBe(
      I18n.t("features.itWallet.support.button")
    );
    expect(getByTestId("contact-method-faq")).toBeTruthy();
  });
});

const renderComponent = (
  failure: CredentialIssuanceFailure,
  credentialType: string
) => {
  const initialState = appReducer(undefined, applicationChangeState("active"));
  const initialSnapshot = createActor(itwCredentialIssuanceMachine, {
    input: {
      deps: testCredentialIssuanceDeps({
        store: testMachineStore({ getState: () => initialState })
      })
    }
  }).getSnapshot();
  const snapshot: typeof initialSnapshot = {
    ...initialSnapshot,
    value: "Failure",
    context: {
      ...initialSnapshot.context,
      credentialType,
      failure
    }
  };

  return renderScreenWithNavigationStoreContext<GlobalState>(
    () => (
      <ItwCredentialIssuanceMachineContext.Provider options={{ snapshot }}>
        <ItwIssuanceCredentialFailureScreen />
      </ItwCredentialIssuanceMachineContext.Provider>
    ),
    ITW_ROUTES.ISSUANCE.CREDENTIAL_FAILURE,
    {},
    createStore(appReducer, initialState as any)
  );
};
