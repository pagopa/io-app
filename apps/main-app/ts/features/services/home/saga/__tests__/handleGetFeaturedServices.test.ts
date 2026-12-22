import { FeaturedService } from "@io-app/api-types/generated/definitions/services/FeaturedService";
import { FeaturedServices } from "@io-app/api-types/generated/definitions/services/FeaturedServices";
import { testSaga } from "redux-saga-test-plan";
import { getType } from "typesafe-actions";

import { servicesClientManager } from "../../../../../api/ServicesClientManager";
import { getGenericError, getNetworkError } from "../../../../../utils/errors";
import { readablePrivacyReport } from "../../../../../utils/reporters";
import { withRefreshApiCall } from "../../../../authentication/fastLogin/saga/utils";
import { featuredServicesGet } from "../../store/actions";
import { handleGetFeaturedServices } from "../handleGetFeaturedServices";

jest.mock("../../../../../api/ServicesClientManager");

const MOCK_RESPONSE_PAYLOAD: FeaturedServices = {
  services: [
    {
      id: "aServiceId1",
      name: "Service Name 1",
      version: 1
    } as FeaturedService,
    {
      id: "aServiceId2",
      name: "Service Name 2",
      version: 1
    } as FeaturedService,
    {
      id: "aServiceId3",
      name: "Service Name 3",
      version: 1,
      organization_name: "Organization Name"
    } as FeaturedService
  ]
};

describe("handleGetFeaturedServices", () => {
  const servicesClient = servicesClientManager.getClient("https://base.url", {
    token: "mock-bearer-token"
  });

  describe("when the response is 401", () => {
    it("should terminate without dispatching actions", () => {
      testSaga(
        handleGetFeaturedServices,
        servicesClient.getFeaturedServices,
        featuredServicesGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedServices({}),
          featuredServicesGet.request()
        )
        .next({ _tag: "Right", right: { status: 401 } })
        .isDone();
    });
  });

  describe("when the response is successful", () => {
    it(`should put ${getType(
      featuredServicesGet.success
    )} with the parsed featured services data`, () => {
      testSaga(
        handleGetFeaturedServices,
        servicesClient.getFeaturedServices,
        featuredServicesGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedServices({}),
          featuredServicesGet.request()
        )
        .next({
          _tag: "Right",
          right: { status: 200, value: MOCK_RESPONSE_PAYLOAD }
        })
        .put(featuredServicesGet.success(MOCK_RESPONSE_PAYLOAD))
        .next()
        .isDone();
    });
  });

  describe("when the response is an Error", () => {
    const statusCode = 500;

    it(`should put ${getType(
      featuredServicesGet.failure
    )} with the error`, () => {
      testSaga(
        handleGetFeaturedServices,
        servicesClient.getFeaturedServices,
        featuredServicesGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedServices({}),
          featuredServicesGet.request()
        )
        .next({
          _tag: "Right",
          right: {
            status: statusCode,
            value: { code: statusCode, message: "error" }
          }
        })
        .put(
          featuredServicesGet.failure({
            ...getGenericError(new Error(`response status code ${statusCode}`))
          })
        )
        .next()
        .isDone();
    });
  });

  describe("when the response cannot be decoded", () => {
    it(`should put ${getType(
      featuredServicesGet.failure
    )} with the decoding error`, () => {
      const response = { _tag: "Left", left: [] };

      testSaga(
        handleGetFeaturedServices,
        servicesClient.getFeaturedServices,
        featuredServicesGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedServices({}),
          featuredServicesGet.request()
        )
        .next(response)
        .put(
          featuredServicesGet.failure({
            ...getGenericError(new Error(readablePrivacyReport(response.left)))
          })
        )
        .next()
        .isDone();
    });
  });

  describe("when an unexpected error occurs", () => {
    it(`should put ${getType(
      featuredServicesGet.failure
    )} with the error`, () => {
      const error = new Error("Unexpected error");

      testSaga(
        handleGetFeaturedServices,
        servicesClient.getFeaturedServices,
        featuredServicesGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedServices({}),
          featuredServicesGet.request()
        )
        .throw(error)
        .put(
          featuredServicesGet.failure({
            ...getNetworkError(error)
          })
        )
        .next()
        .isDone();
    });
  });
});
