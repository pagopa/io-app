import { ScopeTypeEnum } from "@io-app/api-types/generated/definitions/services/ScopeType";
import { ServiceDetails } from "@io-app/api-types/generated/definitions/services/ServiceDetails";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { StandardServiceCategoryEnum } from "@io-app/api-types/generated/definitions/services/StandardServiceCategory";
import {
  NonEmptyString,
  OrganizationFiscalCode
} from "@pagopa/ts-commons/lib/strings";
import { testSaga } from "redux-saga-test-plan";

import { servicesClientManager } from "../../../../../api/ServicesClientManager";
import { convertUnknownToError } from "../../../../../utils/errors";
import { readablePrivacyReport } from "../../../../../utils/reporters";
import { withRefreshApiCall } from "../../../../authentication/fastLogin/saga/utils";
import { loadServiceDetail } from "../../store/actions/details";
import { handleServiceDetails } from "../handleServiceDetails";

jest.mock("../../../../../api/ServicesClientManager");

const mockedServiceId = "A01" as ServiceId;

const mockedService: ServiceDetails = {
  id: mockedServiceId,
  description: "description",
  metadata: {
    category: StandardServiceCategoryEnum.STANDARD,
    scope: ScopeTypeEnum.NATIONAL
  },
  name: "servizio1",
  organization: {
    fiscal_code: "OrgFiscalCode" as OrganizationFiscalCode,
    name: "OrgName" as NonEmptyString
  }
};
const mockedGenericError = new Error(`response status 500`);

describe("handleServiceDetails", () => {
  const mockedServicesClient = servicesClientManager.getClient(
    "https://base.url",
    {
      token: "mock-bearer-token"
    }
  );

  it("returns an error if the service ID is invalid", () => {
    const invalidServiceId = "" as ServiceId;
    const getServiceById = jest.fn();

    testSaga(
      handleServiceDetails,
      getServiceById,
      loadServiceDetail.request(invalidServiceId)
    )
      .next()
      .put(
        loadServiceDetail.failure({
          service_id: invalidServiceId,
          error: new Error("Unable to decode ServiceId to ServiceId")
        })
      )
      .next()
      .isDone();

    expect(getServiceById).not.toHaveBeenCalled();
  });

  it("returns an error if backend response is 500", () => {
    testSaga(
      handleServiceDetails,
      mockedServicesClient.getServiceById,
      loadServiceDetail.request(mockedServiceId)
    )
      .next()
      .call(
        withRefreshApiCall,
        mockedServicesClient.getServiceById({ serviceId: mockedServiceId }),
        loadServiceDetail.request(mockedServiceId)
      )
      .next({ _tag: "Right", right: { status: 500, value: "generic error" } })
      .put(
        loadServiceDetail.failure({
          service_id: mockedServiceId,
          error: mockedGenericError
        })
      )
      .next()
      .isDone();
  });

  it("terminates without dispatching actions if backend response is 401", () => {
    testSaga(
      handleServiceDetails,
      mockedServicesClient.getServiceById,
      loadServiceDetail.request(mockedServiceId)
    )
      .next()
      .call(
        withRefreshApiCall,
        mockedServicesClient.getServiceById({ serviceId: mockedServiceId }),
        loadServiceDetail.request(mockedServiceId)
      )
      .next({ _tag: "Right", right: { status: 401 } })
      .isDone();
  });

  it("returns service detail if the backend response is 200", () => {
    testSaga(
      handleServiceDetails,
      mockedServicesClient.getServiceById,
      loadServiceDetail.request(mockedServiceId)
    )
      .next()
      .call(
        withRefreshApiCall,
        mockedServicesClient.getServiceById({ serviceId: mockedServiceId }),
        loadServiceDetail.request(mockedServiceId)
      )
      .next({ _tag: "Right", right: { status: 200, value: mockedService } })
      .put(loadServiceDetail.success(mockedService))
      .next()
      .isDone();
  });

  it("returns an error if the backend response cannot be decoded", () => {
    const response = { _tag: "Left", left: [] };

    testSaga(
      handleServiceDetails,
      mockedServicesClient.getServiceById,
      loadServiceDetail.request(mockedServiceId)
    )
      .next()
      .call(
        withRefreshApiCall,
        mockedServicesClient.getServiceById({ serviceId: mockedServiceId }),
        loadServiceDetail.request(mockedServiceId)
      )
      .next(response)
      .put(
        loadServiceDetail.failure({
          service_id: mockedServiceId,
          error: new Error(readablePrivacyReport(response.left))
        })
      )
      .next()
      .isDone();
  });

  it("dispatches a failure when an unexpected error occurs", () => {
    const error = new Error("Unexpected error");

    testSaga(
      handleServiceDetails,
      mockedServicesClient.getServiceById,
      loadServiceDetail.request(mockedServiceId)
    )
      .next()
      .call(
        withRefreshApiCall,
        mockedServicesClient.getServiceById({ serviceId: mockedServiceId }),
        loadServiceDetail.request(mockedServiceId)
      )
      .throw(error)
      .put(
        loadServiceDetail.failure({
          service_id: mockedServiceId,
          error: convertUnknownToError(error)
        })
      )
      .next()
      .isDone();
  });
});
