import { ServiceDetails } from "@io-app/api-types/generated/definitions/services/ServiceDetails";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { OrganizationFiscalCode } from "@pagopa/ts-commons/lib/strings";
import { fireEvent } from "@testing-library/react-native";
import { Share } from "react-native";
import { createStore } from "redux";

import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { CTAS } from "../../../../../types/LocalizedCTAs";
import { renderScreenWithNavigationStoreContext } from "../../../../../utils/testWrapper";
import * as analytics from "../../../common/analytics";
import { ShareServiceButton } from "../ShareServiceButton";

const serviceId = "service-id" as ServiceId;

const mockService = {
  id: serviceId,
  name: "Denuncia",
  organization: {
    fiscal_code: "fiscalCode" as OrganizationFiscalCode,
    name: "name"
  }
} as ServiceDetails;

const fimsCtas: CTAS = {
  cta_1: { text: "Accedi", action: "iosso://https://example.com/oidc" }
};
const webCtas: CTAS = {
  cta_1: { text: "Vai", action: "ioit://services/service-detail" }
};

const renderComponent = (ctas?: CTAS) => {
  const globalState = appReducer(undefined, applicationChangeState("active"));
  return renderScreenWithNavigationStoreContext(
    () => <ShareServiceButton ctas={ctas} service={mockService} />,
    "DUMMY",
    {},
    createStore(appReducer, globalState as any)
  );
};

describe("ShareServiceButton", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  it.each([
    { name: "there are no CTAs", ctas: undefined },
    { name: "the CTAs are not SSO", ctas: webCtas }
  ])("should NOT render when $name", ({ ctas }) => {
    const { queryByTestId } = renderComponent(ctas);
    expect(queryByTestId("share-service-button")).toBeNull();
  });

  it("should share the service link and track the event for SSO services", () => {
    const shareSpy = jest
      .spyOn(Share, "share")
      .mockResolvedValue({ action: "sharedAction" });
    const trackSpy = jest
      .spyOn(analytics, "trackServiceShare")
      .mockImplementation(() => undefined);

    const { getByTestId } = renderComponent(fimsCtas);
    fireEvent.press(getByTestId("share-service-button"));

    expect(trackSpy).toHaveBeenCalledWith(serviceId);
    expect(shareSpy).toHaveBeenCalledTimes(1);
    expect(shareSpy.mock.calls[0][0].message).toContain(
      "/services/service-detail?serviceId=service-id"
    );
  });
});
