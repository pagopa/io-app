import { render } from "@testing-library/react-native";
import I18n from "i18next";
import { JSX } from "react";
import { Provider } from "react-redux";
import configureMockStore from "redux-mock-store";

import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { GlobalState } from "../../../../../store/reducers/types";
import {
  CredentialIssuanceFailure,
  CredentialIssuanceFailureType
} from "../../../machine/credential/failure";
import {
  IssuanceFailure,
  IssuanceFailureType
} from "../../../machine/eid/failure";
import { ItwFailure, ItwFailureType } from "../../utils/ItwFailureTypes.ts";
import { CredentialType } from "../../utils/itwMocksUtils.ts";
import { useItwFailureSupportModal } from "../useItwFailureSupportModal";
import { ZendeskSubcategoryValue } from "../useItwZendeskSupport";

jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual("@react-navigation/native"),
  useRoute: () => ({ name: "MOCK_SCREEN" })
}));

jest.mock("../../../../../utils/hooks/bottomSheet", () => ({
  // Mock the bottom sheet to immediately render the component
  useIOBottomSheetModal: (params: { component: JSX.Element }) => ({
    bottomSheet: params.component
  })
}));

describe("useItwFailureSupportModal", () => {
  it("renders support chat when it is enabled", () => {
    const { queryByTestId } = renderHook({
      supportChatEnabled: true,
      zendeskSubcategory: ZendeskSubcategoryValue.IT_WALLET_AGGIUNTA_DOCUMENTI,
      failure: {
        type: IssuanceFailureType.WALLET_PROVIDER_GENERIC,
        reason: {}
      } as IssuanceFailure
    });
    expect(queryByTestId("contact-method-chat")).toBeTruthy();
    expect(queryByTestId("contact-method-mobile")).toBeNull();
    expect(queryByTestId("contact-method-landline")).toBeNull();
    expect(queryByTestId("contact-method-email")).toBeNull();
    expect(queryByTestId("contact-method-website")).toBeNull();
  });

  it("renders contact methods for MDL", () => {
    const { queryByTestId } = renderHook({
      supportChatEnabled: false,
      credentialType: CredentialType.DRIVING_LICENSE,
      zendeskSubcategory: ZendeskSubcategoryValue.IT_WALLET_AGGIUNTA_DOCUMENTI,
      failure: {
        type: CredentialIssuanceFailureType.ISSUER_GENERIC,
        reason: {}
      } as CredentialIssuanceFailure
    });
    expect(queryByTestId("contact-method-chat")).toBeNull();
    expect(queryByTestId("contact-method-mobile")).toBeTruthy();
    expect(queryByTestId("contact-method-landline")).toBeTruthy();
    expect(queryByTestId("contact-method-email")).toBeTruthy();
    expect(queryByTestId("contact-method-website")).toBeNull();
  });

  it("renders contact methods for EuropeanHealthInsuranceCard", () => {
    const { queryByTestId } = renderHook({
      supportChatEnabled: false,
      credentialType: CredentialType.EUROPEAN_HEALTH_INSURANCE_CARD,
      zendeskSubcategory: ZendeskSubcategoryValue.IT_WALLET_AGGIUNTA_DOCUMENTI,
      failure: {
        type: CredentialIssuanceFailureType.ISSUER_GENERIC,
        reason: {}
      } as CredentialIssuanceFailure
    });
    expect(queryByTestId("contact-method-chat")).toBeNull();
    expect(queryByTestId("contact-method-mobile")).toBeTruthy();
    expect(queryByTestId("contact-method-landline")).toBeNull();
    expect(queryByTestId("contact-method-email")).toBeNull();
    expect(queryByTestId("contact-method-website")).toBeNull();
  });

  it("renders contact methods for EuropeanDisabilityCard", () => {
    const { queryByTestId } = renderHook({
      supportChatEnabled: false,
      credentialType: CredentialType.EUROPEAN_DISABILITY_CARD,
      zendeskSubcategory: ZendeskSubcategoryValue.IT_WALLET_AGGIUNTA_DOCUMENTI,
      failure: {
        type: CredentialIssuanceFailureType.ISSUER_GENERIC,
        reason: {}
      } as CredentialIssuanceFailure
    });
    expect(queryByTestId("contact-method-chat")).toBeNull();
    expect(queryByTestId("contact-method-mobile")).toBeNull();
    expect(queryByTestId("contact-method-landline")).toBeNull();
    expect(queryByTestId("contact-method-email")).toBeNull();
    expect(queryByTestId("contact-method-website")).toBeTruthy();
  });

  it("renders the error code and copy action accessibility hint", () => {
    const errorCode = "RX-123";
    const { getByLabelText, getByA11yHint } = renderHook({
      supportChatEnabled: false,
      zendeskSubcategory: ZendeskSubcategoryValue.IT_WALLET_AGGIUNTA_DOCUMENTI,
      failure: {
        type: ItwFailureType.ITW_REMOTE_PAYLOAD_INVALID,
        reason: new Error(errorCode)
      } as ItwFailure
    });

    const expectedLabel = `${I18n.t(
      "features.itWallet.support.errorCode"
    )}; ${errorCode}`;
    expect(getByLabelText(expectedLabel)).toBeTruthy();
    expect(getByA11yHint(I18n.t("clipboard.copyIntoClipboard"))).toBeTruthy();
  });
  it("renders the help center button when a supportLink is provided", () => {
    const { queryByTestId } = renderHook({
      supportChatEnabled: false,
      credentialType: CredentialType.DRIVING_LICENSE,
      zendeskSubcategory: ZendeskSubcategoryValue.IT_WALLET_AGGIUNTA_DOCUMENTI,
      failure: {
        type: CredentialIssuanceFailureType.ISSUER_GENERIC,
        reason: {}
      } as CredentialIssuanceFailure,
      supportLink: "https://example.com/help"
    });
    expect(queryByTestId("contact-method-help-center")).toBeTruthy();
  });

  it("renders only the FAQ link when a faqLink is provided", () => {
    const { queryByTestId, queryByText } = renderHook({
      supportChatEnabled: false,
      credentialType: CredentialType.EUROPEAN_HEALTH_INSURANCE_CARD,
      zendeskSubcategory: ZendeskSubcategoryValue.IT_WALLET_AGGIUNTA_DOCUMENTI,
      failure: {
        type: CredentialIssuanceFailureType.INVALID_STATUS_BY_TSL,
        reason: new Error("0xFF")
      } as CredentialIssuanceFailure,
      faqLink: "https://example.com/faq"
    });
    expect(
      queryByText(I18n.t("features.itWallet.support.faq.description"))
    ).toBeTruthy();
    expect(queryByTestId("contact-method-faq")).toBeTruthy();
    expect(
      queryByText(I18n.t("features.itWallet.support.faq.detailsTitle"))
    ).toBeTruthy();
    expect(queryByTestId("contact-method-mobile")).toBeNull();
    expect(queryByTestId("contact-method-chat")).toBeNull();
    expect(queryByTestId("contact-method-help-center")).toBeNull();
  });

  it("does not render the help center button when no supportLink is provided", () => {
    const { queryByTestId } = renderHook({
      supportChatEnabled: false,
      credentialType: CredentialType.DRIVING_LICENSE,
      zendeskSubcategory: ZendeskSubcategoryValue.IT_WALLET_AGGIUNTA_DOCUMENTI,
      failure: {
        type: CredentialIssuanceFailureType.ISSUER_GENERIC,
        reason: {}
      } as CredentialIssuanceFailure
    });
    expect(queryByTestId("contact-method-help-center")).toBeNull();
  });
});

type Params = {
  credentialType?: string;
  failure: CredentialIssuanceFailure | IssuanceFailure | ItwFailure;
  faqLink?: string;
  supportChatEnabled: boolean;
  supportLink?: string;
  zendeskSubcategory: ZendeskSubcategoryValue;
};

const renderHook = (params: Params) => {
  const initialState = appReducer(undefined, applicationChangeState("active"));
  const mockStore = configureMockStore<GlobalState>();
  const Component = () => {
    const { bottomSheet } = useItwFailureSupportModal(params);
    return bottomSheet;
  };
  return render(
    <Provider store={mockStore(initialState)}>
      <Component />
    </Provider>
  );
};
