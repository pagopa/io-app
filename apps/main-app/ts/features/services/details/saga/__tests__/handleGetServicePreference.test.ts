import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import { expectSaga, testSaga } from "redux-saga-test-plan";
import * as matchers from "redux-saga-test-plan/matchers";

import { IdentityClient } from "../../../../../api/IdentityClientManager";
import { getGenericError, getNetworkError } from "../../../../../utils/errors";
import { readablePrivacyReport } from "../../../../../utils/reporters";
import { withRefreshApiCall } from "../../../../authentication/fastLogin/saga/utils";
import { tryLoadSENDPreferences } from "../../../../pn/store/sagas/watchPnSaga";
import { loadServicePreference } from "../../store/actions/preference";
import {
  fetchServicePreferencesForStartup,
  handleGetServicePreference
} from "../handleGetServicePreference";

const mockedServiceId = "A01" as ServiceId;

const responseValue = {
  can_access_message_read_status: true,
  is_email_enabled: false,
  is_inbox_enabled: true,
  is_webhook_enabled: true,
  settings_version: 0
};

const expectedValue = {
  can_access_message_read_status: true,
  email: false,
  inbox: true,
  push: true,
  settings_version: 0
};

describe("fetchServicePreferencesForStartup", () => {
  it("should call tryLoadSENDPreferences", () =>
    expectSaga(fetchServicePreferencesForStartup)
      .provide([[matchers.call.fn(tryLoadSENDPreferences), undefined]])
      .call(tryLoadSENDPreferences)
      .run());
});

describe("handleGetServicePreference", () => {
  const mockedGetServicePreferences = jest.fn() as jest.MockedFunction<
    IdentityClient["getServicePreferences"]
  >;

  const action = loadServicePreference.request(mockedServiceId);

  beforeEach(() => {
    mockedGetServicePreferences.mockReset();
  });

  it("terminates without dispatching actions for a 401 response", () => {
    testSaga(handleGetServicePreference, mockedGetServicePreferences, action)
      .next()
      .call(
        withRefreshApiCall,
        mockedGetServicePreferences({
          service_id: mockedServiceId
        }),
        action
      )
      .next({ _tag: "Right", right: { status: 401 } })
      .isDone();
  });

  it("returns mapped service preferences for a 200 response", () => {
    testSaga(handleGetServicePreference, mockedGetServicePreferences, action)
      .next()
      .call(
        withRefreshApiCall,
        mockedGetServicePreferences({
          service_id: mockedServiceId
        }),
        action
      )
      .next({
        _tag: "Right",
        right: {
          status: 200,
          value: responseValue
        }
      })
      .put(
        loadServicePreference.success({
          id: mockedServiceId,
          kind: "success",
          value: expectedValue
        })
      )
      .next()
      .isDone();
  });

  it.each([
    [409, "conflictingVersion"],
    [404, "notFound"],
    [429, "tooManyRequests"]
  ] as const)(
    "returns the application outcome for status %s with kind %s",
    (status, kind) => {
      testSaga(handleGetServicePreference, mockedGetServicePreferences, action)
        .next()
        .call(
          withRefreshApiCall,
          mockedGetServicePreferences({
            service_id: mockedServiceId
          }),
          action
        )
        .next({ _tag: "Right", right: { status } })
        .put(
          loadServicePreference.success({
            id: mockedServiceId,
            kind
          })
        )
        .next()
        .isDone();
    }
  );

  it("returns a generic error for an unhandled error code", () => {
    testSaga(handleGetServicePreference, mockedGetServicePreferences, action)
      .next()
      .call(
        withRefreshApiCall,
        mockedGetServicePreferences({
          service_id: mockedServiceId
        }),
        action
      )
      .next({
        _tag: "Right",
        right: {
          status: 500,
          value: "generic error"
        }
      })
      .put(
        loadServicePreference.failure({
          id: mockedServiceId,
          ...getGenericError(new Error("response status code 500"))
        })
      )
      .next()
      .isDone();
  });

  it("returns a generic error when the response cannot be decoded", () => {
    const response = { _tag: "Left", left: [] };

    testSaga(handleGetServicePreference, mockedGetServicePreferences, action)
      .next()
      .call(
        withRefreshApiCall,
        mockedGetServicePreferences({
          service_id: mockedServiceId
        }),
        action
      )
      .next(response)
      .put(
        loadServicePreference.failure({
          id: mockedServiceId,
          ...getGenericError(new Error(readablePrivacyReport(response.left)))
        })
      )
      .next()
      .isDone();
  });

  it("dispatches a failure when an unexpected error occurs", () => {
    const error = new Error("Unexpected error");

    testSaga(handleGetServicePreference, mockedGetServicePreferences, action)
      .next()
      .call(
        withRefreshApiCall,
        mockedGetServicePreferences({
          service_id: mockedServiceId
        }),
        action
      )
      .throw(error)
      .put(
        loadServicePreference.failure({
          id: action.payload,
          ...getNetworkError(error)
        })
      )
      .next()
      .isDone();
  });
});
