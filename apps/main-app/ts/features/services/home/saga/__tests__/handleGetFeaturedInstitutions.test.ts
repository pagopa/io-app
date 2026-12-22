import { Institutions } from "@io-app/api-types/generated/definitions/services/Institutions";
import { OrganizationFiscalCode } from "@io-app/api-types/generated/definitions/services/OrganizationFiscalCode";
import { testSaga } from "redux-saga-test-plan";
import { getType } from "typesafe-actions";

import { servicesClientManager } from "../../../../../api/ServicesClientManager";
import { getGenericError, getNetworkError } from "../../../../../utils/errors";
import { readablePrivacyReport } from "../../../../../utils/reporters";
import { withRefreshApiCall } from "../../../../authentication/fastLogin/saga/utils";
import { featuredInstitutionsGet } from "../../store/actions";
import { handleGetFeaturedInstitutions } from "../handleGetFeaturedInstitutions";

jest.mock("../../../../../api/ServicesClientManager");

const MOCK_RESPONSE_PAYLOAD: Institutions = {
  institutions: [
    {
      id: "anInstitutionId1",
      name: "Institution Name 1",
      fiscal_code: "12345678901" as OrganizationFiscalCode
    },
    {
      id: "anInstitutionId2",
      name: "Institution Name 2",
      fiscal_code: "12345678901" as OrganizationFiscalCode
    },
    {
      id: "anInstitutionId3",
      name: "Institution Name 3",
      fiscal_code: "12345678901" as OrganizationFiscalCode
    }
  ]
};

describe("handleGetFeaturedInstitutions", () => {
  const servicesClient = servicesClientManager.getClient("https://base.url", {
    token: "mock-bearer-token"
  });

  describe("when the response is 401", () => {
    it("should terminate without dispatching actions", () => {
      testSaga(
        handleGetFeaturedInstitutions,
        servicesClient.getFeaturedInstitutions,
        featuredInstitutionsGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedInstitutions({}),
          featuredInstitutionsGet.request()
        )
        .next({ _tag: "Right", right: { status: 401 } })
        .isDone();
    });
  });

  describe("when the response is successful", () => {
    it(`should put ${getType(
      featuredInstitutionsGet.success
    )} with the parsed featured institutions data`, () => {
      testSaga(
        handleGetFeaturedInstitutions,
        servicesClient.getFeaturedInstitutions,
        featuredInstitutionsGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedInstitutions({}),
          featuredInstitutionsGet.request()
        )
        .next({
          _tag: "Right",
          right: { status: 200, value: MOCK_RESPONSE_PAYLOAD }
        })
        .put(featuredInstitutionsGet.success(MOCK_RESPONSE_PAYLOAD))
        .next()
        .isDone();
    });
  });

  describe("when the response is an Error", () => {
    const statusCode = 500;

    it(`should put ${getType(
      featuredInstitutionsGet.failure
    )} with the error`, () => {
      testSaga(
        handleGetFeaturedInstitutions,
        servicesClient.getFeaturedInstitutions,
        featuredInstitutionsGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedInstitutions({}),
          featuredInstitutionsGet.request()
        )
        .next({
          _tag: "Right",
          right: {
            status: statusCode,
            value: { code: statusCode, message: "error" }
          }
        })
        .put(
          featuredInstitutionsGet.failure({
            ...getGenericError(new Error(`response status code ${statusCode}`))
          })
        )
        .next()
        .isDone();
    });
  });

  describe("when the response cannot be decoded", () => {
    it(`should put ${getType(
      featuredInstitutionsGet.failure
    )} with the decoding error`, () => {
      const response = { _tag: "Left", left: [] };

      testSaga(
        handleGetFeaturedInstitutions,
        servicesClient.getFeaturedInstitutions,
        featuredInstitutionsGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedInstitutions({}),
          featuredInstitutionsGet.request()
        )
        .next(response)
        .put(
          featuredInstitutionsGet.failure({
            ...getGenericError(new Error(readablePrivacyReport(response.left)))
          })
        )
        .next()
        .isDone();
    });
  });

  describe("when an unexpected error occurs", () => {
    it(`should put ${getType(
      featuredInstitutionsGet.failure
    )} with the error`, () => {
      const error = new Error("Unexpected error");

      testSaga(
        handleGetFeaturedInstitutions,
        servicesClient.getFeaturedInstitutions,
        featuredInstitutionsGet.request()
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.getFeaturedInstitutions({}),
          featuredInstitutionsGet.request()
        )
        .throw(error)
        .put(
          featuredInstitutionsGet.failure({
            ...getNetworkError(error)
          })
        )
        .next()
        .isDone();
    });
  });
});
