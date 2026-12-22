import { InstitutionServicesResource } from "@io-app/api-types/generated/definitions/services/InstitutionServicesResource";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { testSaga } from "redux-saga-test-plan";
import { getType } from "typesafe-actions";

import { servicesClientManager } from "../../../../../api/ServicesClientManager";
import { getGenericError, getNetworkError } from "../../../../../utils/errors";
import { readablePrivacyReport } from "../../../../../utils/reporters";
import { withRefreshApiCall } from "../../../../authentication/fastLogin/saga/utils";
import {
  paginatedServicesGet,
  PaginatedServicesGetPayload
} from "../../store/actions";
import { handleFindInstitutionServices } from "../handleFindInstitutionServices";

jest.mock("../../../../../api/ServicesClientManager");

const MOCK_INSTITUTION_ID = "I01";

const DEFAULT_REQUEST_PAYLOAD: PaginatedServicesGetPayload = {
  institutionId: MOCK_INSTITUTION_ID,
  limit: 3,
  offset: 0
};

const MOCK_RESPONSE_PAYLOAD: InstitutionServicesResource = {
  services: [
    {
      id: "1" as ServiceId,
      name: "Service 1",
      version: 1
    },
    {
      id: "2" as ServiceId,
      name: "Service 2",
      version: 1
    },
    {
      id: "3" as ServiceId,
      name: "Service 3",
      version: 1
    }
  ],
  count: 23,
  limit: 3,
  offset: 0
};

describe("handleFindInstitutionServices", () => {
  const servicesClient = servicesClientManager.getClient("https://base.url", {
    token: "mock-bearer-token"
  });

  describe("when the response is 401", () => {
    it("should terminate without dispatching actions", () => {
      testSaga(
        handleFindInstitutionServices,
        servicesClient.findInstutionServices,
        paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstutionServices(DEFAULT_REQUEST_PAYLOAD),
          paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .next({ _tag: "Right", right: { status: 401 } })
        .isDone();
    });
  });

  describe("when the response is successful", () => {
    it(`should put ${getType(
      paginatedServicesGet.success
    )} with the parsed institutions and pagination data`, () => {
      testSaga(
        handleFindInstitutionServices,
        servicesClient.findInstutionServices,
        paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstutionServices(DEFAULT_REQUEST_PAYLOAD),
          paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .next({
          _tag: "Right",
          right: { status: 200, value: MOCK_RESPONSE_PAYLOAD }
        })
        .put(paginatedServicesGet.success(MOCK_RESPONSE_PAYLOAD))
        .next()
        .isDone();
    });
  });

  describe("when the response is an Error", () => {
    const statusCode = 500;

    it(`should put ${getType(
      paginatedServicesGet.failure
    )} with the error`, () => {
      testSaga(
        handleFindInstitutionServices,
        servicesClient.findInstutionServices,
        paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstutionServices(DEFAULT_REQUEST_PAYLOAD),
          paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .next({
          _tag: "Right",
          right: {
            status: statusCode,
            value: { code: statusCode, message: "error" }
          }
        })
        .put(
          paginatedServicesGet.failure({
            id: MOCK_INSTITUTION_ID,
            ...getGenericError(new Error(`response status code ${statusCode}`))
          })
        )
        .next()
        .isDone();
    });
  });

  describe("when the response cannot be decoded", () => {
    it(`should put ${getType(
      paginatedServicesGet.failure
    )} with the decoding error`, () => {
      const response = { _tag: "Left", left: [] };

      testSaga(
        handleFindInstitutionServices,
        servicesClient.findInstutionServices,
        paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstutionServices(DEFAULT_REQUEST_PAYLOAD),
          paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .next(response)
        .put(
          paginatedServicesGet.failure({
            id: MOCK_INSTITUTION_ID,
            ...getGenericError(new Error(readablePrivacyReport(response.left)))
          })
        )
        .next()
        .isDone();
    });
  });

  describe("when an unexpected error occurs", () => {
    it(`should put ${getType(
      paginatedServicesGet.failure
    )} with the error`, () => {
      const error = new Error("Unexpected error");

      testSaga(
        handleFindInstitutionServices,
        servicesClient.findInstutionServices,
        paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstutionServices(DEFAULT_REQUEST_PAYLOAD),
          paginatedServicesGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .throw(error)
        .put(
          paginatedServicesGet.failure({
            id: MOCK_INSTITUTION_ID,
            ...getNetworkError(error)
          })
        )
        .next()
        .isDone();
    });
  });
});
