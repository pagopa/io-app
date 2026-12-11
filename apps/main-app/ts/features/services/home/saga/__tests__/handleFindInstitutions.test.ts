import { InstitutionsResource } from "@io-app/api-types/generated/definitions/services/InstitutionsResource";
import { OrganizationFiscalCode } from "@io-app/api-types/generated/definitions/services/OrganizationFiscalCode";
import { testSaga } from "redux-saga-test-plan";
import { getType } from "typesafe-actions";

import { servicesClientManager } from "../../../../../api/ServicesClientManager";
import { getGenericError, getNetworkError } from "../../../../../utils/errors";
import { readablePrivacyReport } from "../../../../../utils/reporters";
import { withRefreshApiCall } from "../../../../authentication/fastLogin/saga/utils";
import {
  paginatedInstitutionsGet,
  PaginatedInstitutionsGetPayload
} from "../../store/actions";
import { handleFindInstitutions } from "../handleFindInstitutions";

jest.mock("../../../../../api/ServicesClientManager");

const DEFAULT_REQUEST_PAYLOAD: PaginatedInstitutionsGetPayload = {
  limit: 3,
  offset: 0
};

const MOCK_RESPONSE_PAYLOAD: InstitutionsResource = {
  institutions: [
    {
      fiscal_code: "FRLFNC82A04D969A" as OrganizationFiscalCode,
      id: "1",
      name: "Institution 1"
    },
    {
      fiscal_code: "FRLFNC82A04D969B" as OrganizationFiscalCode,
      id: "2",
      name: "Institution 2"
    },
    {
      fiscal_code: "FRLFNC82A04D969C" as OrganizationFiscalCode,
      id: "3",
      name: "Institution 3"
    }
  ],
  count: 23,
  limit: 3,
  offset: 0
};

describe("handleFindInstitutions", () => {
  const servicesClient = servicesClientManager.getClient("https://base.url", {
    token: "mock-bearer-tokenyj "
  });

  describe("when the response is 401", () => {
    it("should terminate without dispatching actions", () => {
      testSaga(
        handleFindInstitutions,
        servicesClient.findInstitutions,
        paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstitutions(DEFAULT_REQUEST_PAYLOAD),
          paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .next({ _tag: "Right", right: { status: 401 } })
        .isDone();
    });
  });

  describe("when the response is successful", () => {
    it(`should put ${getType(
      paginatedInstitutionsGet.success
    )} with the parsed institutions and pagination data`, () => {
      testSaga(
        handleFindInstitutions,
        servicesClient.findInstitutions,
        paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstitutions(DEFAULT_REQUEST_PAYLOAD),
          paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .next({
          _tag: "Right",
          right: { status: 200, value: MOCK_RESPONSE_PAYLOAD }
        })
        .put(paginatedInstitutionsGet.success(MOCK_RESPONSE_PAYLOAD))
        .next()
        .isDone();
    });
  });

  describe("when the response is an Error", () => {
    const statusCode = 500;

    it(`should put ${getType(
      paginatedInstitutionsGet.failure
    )} with the error`, () => {
      testSaga(
        handleFindInstitutions,
        servicesClient.findInstitutions,
        paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstitutions(DEFAULT_REQUEST_PAYLOAD),
          paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .next({
          _tag: "Right",
          right: {
            status: statusCode,
            value: { code: statusCode, message: "error" }
          }
        })
        .put(
          paginatedInstitutionsGet.failure({
            kind: "generic",
            value: new Error(`response status code ${statusCode}`)
          })
        )
        .next()
        .isDone();
    });
  });

  describe("when the response cannot be decoded", () => {
    it(`should put ${getType(
      paginatedInstitutionsGet.failure
    )} with the decoding error`, () => {
      const response = { _tag: "Left", left: [] };

      testSaga(
        handleFindInstitutions,
        servicesClient.findInstitutions,
        paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstitutions(DEFAULT_REQUEST_PAYLOAD),
          paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .next(response)
        .put(
          paginatedInstitutionsGet.failure({
            ...getGenericError(new Error(readablePrivacyReport(response.left)))
          })
        )
        .next()
        .isDone();
    });
  });

  describe("when an unexpected error occurs", () => {
    it(`should put ${getType(
      paginatedInstitutionsGet.failure
    )} with the error`, () => {
      const error = new Error("Unexpected error");

      testSaga(
        handleFindInstitutions,
        servicesClient.findInstitutions,
        paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
      )
        .next()
        .call(
          withRefreshApiCall,
          servicesClient.findInstitutions(DEFAULT_REQUEST_PAYLOAD),
          paginatedInstitutionsGet.request(DEFAULT_REQUEST_PAYLOAD)
        )
        .throw(error)
        .put(
          paginatedInstitutionsGet.failure({
            ...getNetworkError(error)
          })
        )
        .next()
        .isDone();
    });
  });
});
