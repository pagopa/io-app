import { ServicePreference } from "@io-app/api-types/generated/definitions/identity/ServicePreference";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import * as pot from "@pagopa/ts-commons/lib/pot";
import { expectSaga, testSaga } from "redux-saga-test-plan";
import * as matchers from "redux-saga-test-plan/matchers";

import { IdentityClient } from "../../../../../api/IdentityClientManager";
import { getGenericError, getNetworkError } from "../../../../../utils/errors";
import { readablePrivacyReport } from "../../../../../utils/reporters";
import { withRefreshApiCall } from "../../../../authentication/fastLogin/saga/utils";
import { trackPNPushSettings } from "../../../../pn/analytics";
import { upsertServicePreference } from "../../store/actions/preference";
import { serviceMetadataInfoSelector } from "../../store/selectors";
import {
  handleUpsertServicePreference,
  trackPNPushNotificationSettings
} from "../handleUpsertServicePreference";

jest.mock("../../../../pn/analytics", () => ({
  trackPNPushSettings: jest.fn()
}));

const mockedServiceId = "A01" as ServiceId;

const requestPayload = {
  id: mockedServiceId,
  inbox: true,
  push: true,
  email: false,
  can_access_message_read_status: true,
  settings_version: 0
};

const responseValue = {
  can_access_message_read_status: true,
  is_email_enabled: false,
  is_inbox_enabled: true,
  is_webhook_enabled: true,
  settings_version: 1
};

const expectedSuccessValue = {
  can_access_message_read_status: true,
  email: false,
  inbox: true,
  push: true,
  settings_version: 1
};

describe("handleUpsertServicePreference", () => {
  const mockedUpsertServicePreferences = jest.fn() as jest.MockedFunction<
    IdentityClient["upsertServicePreferences"]
  >;

  const action = upsertServicePreference.request(requestPayload);

  const defaultBody: ServicePreference = {
    is_inbox_enabled: true,
    is_webhook_enabled: true,
    is_email_enabled: false,
    can_access_message_read_status: true,
    settings_version: 0 as ServicePreference["settings_version"]
  };

  beforeEach(() => {
    mockedUpsertServicePreferences.mockReset();
  });

  it("returns an error if the service ID is invalid", () => {
    const invalidServiceId = "" as ServiceId;
    const invalidAction = upsertServicePreference.request({
      ...requestPayload,
      id: invalidServiceId
    });

    testSaga(
      handleUpsertServicePreference,
      mockedUpsertServicePreferences,
      invalidAction
    )
      .next()
      .call(trackPNPushNotificationSettings, invalidAction)
      .next()
      .next(pot.none)
      .put(
        upsertServicePreference.failure({
          id: invalidServiceId,
          ...getGenericError(
            new Error("Unable to decode ServiceId to ServiceId")
          )
        })
      )
      .next()
      .isDone();

    expect(mockedUpsertServicePreferences).not.toHaveBeenCalled();
  });

  it("terminates without dispatching actions for a 401 response", () => {
    testSaga(
      handleUpsertServicePreference,
      mockedUpsertServicePreferences,
      action
    )
      .next()
      .call(trackPNPushNotificationSettings, action)
      .next()
      .next(pot.none)
      .call(
        withRefreshApiCall,
        mockedUpsertServicePreferences({
          service_id: mockedServiceId,
          body: defaultBody
        }),
        action
      )
      .next({ _tag: "Right", right: { status: 401 } })
      .isDone();
  });

  it("returns mapped service preferences for a 200 response", () => {
    testSaga(
      handleUpsertServicePreference,
      mockedUpsertServicePreferences,
      action
    )
      .next()
      .call(trackPNPushNotificationSettings, action)
      .next()
      .next(pot.none)
      .call(
        withRefreshApiCall,
        mockedUpsertServicePreferences({
          service_id: mockedServiceId,
          body: defaultBody
        }),
        action
      )
      .next({
        _tag: "Right",
        right: { status: 200, value: responseValue }
      })
      .put(
        upsertServicePreference.success({
          id: mockedServiceId,
          kind: "success",
          value: expectedSuccessValue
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
      testSaga(
        handleUpsertServicePreference,
        mockedUpsertServicePreferences,
        action
      )
        .next()
        .call(trackPNPushNotificationSettings, action)
        .next()
        .next(pot.none)
        .call(
          withRefreshApiCall,
          mockedUpsertServicePreferences({
            service_id: mockedServiceId,
            body: defaultBody
          }),
          action
        )
        .next({ _tag: "Right", right: { status } })
        .put(
          upsertServicePreference.success({
            id: mockedServiceId,
            kind
          })
        )
        .next()
        .isDone();
    }
  );

  it("returns a generic error for an unhandled error code", () => {
    testSaga(
      handleUpsertServicePreference,
      mockedUpsertServicePreferences,
      action
    )
      .next()
      .call(trackPNPushNotificationSettings, action)
      .next()
      .next(pot.none)
      .call(
        withRefreshApiCall,
        mockedUpsertServicePreferences({
          service_id: mockedServiceId,
          body: defaultBody
        }),
        action
      )
      .next({
        _tag: "Right",
        right: { status: 500, value: "generic error" }
      })
      .put(
        upsertServicePreference.failure({
          id: mockedServiceId,
          ...getGenericError(new Error("response status code 500"))
        })
      )
      .next()
      .isDone();
  });

  it("returns a generic error when the response cannot be decoded", () => {
    const response = { _tag: "Left", left: [] };

    testSaga(
      handleUpsertServicePreference,
      mockedUpsertServicePreferences,
      action
    )
      .next()
      .call(trackPNPushNotificationSettings, action)
      .next()
      .next(pot.none)
      .call(
        withRefreshApiCall,
        mockedUpsertServicePreferences({
          service_id: mockedServiceId,
          body: defaultBody
        }),
        action
      )
      .next(response)
      .put(
        upsertServicePreference.failure({
          id: mockedServiceId,
          ...getGenericError(new Error(readablePrivacyReport(response.left)))
        })
      )
      .next()
      .isDone();
  });

  it("dispatches a failure when an unexpected error occurs", () => {
    const error = new Error("Unexpected error");

    testSaga(
      handleUpsertServicePreference,
      mockedUpsertServicePreferences,
      action
    )
      .next()
      .call(trackPNPushNotificationSettings, action)
      .next()
      .next(pot.none)
      .call(
        withRefreshApiCall,
        mockedUpsertServicePreferences({
          service_id: mockedServiceId,
          body: defaultBody
        }),
        action
      )
      .throw(error)
      .put(
        upsertServicePreference.failure({
          id: mockedServiceId,
          ...getNetworkError(error)
        })
      )
      .next()
      .isDone();
  });
});

describe("trackPNPushNotificationSettings", () => {
  const action = upsertServicePreference.request(requestPayload);
  const mockedTrackPNPushSettings = trackPNPushSettings as jest.Mock;

  beforeEach(() => {
    mockedTrackPNPushSettings.mockReset();
  });

  it("does not track anything when service metadata is not available", () =>
    expectSaga(trackPNPushNotificationSettings, action)
      .provide([
        [
          matchers.select(serviceMetadataInfoSelector, mockedServiceId),
          undefined
        ]
      ])
      .run()
      .then(() => {
        expect(mockedTrackPNPushSettings).not.toHaveBeenCalled();
      }));

  it("does not track anything when the service kind is not pn", () =>
    expectSaga(trackPNPushNotificationSettings, action)
      .provide([
        [
          matchers.select(serviceMetadataInfoSelector, mockedServiceId),
          { serviceKind: "default" }
        ]
      ])
      .run()
      .then(() => {
        expect(mockedTrackPNPushSettings).not.toHaveBeenCalled();
      }));

  it("tracks the push settings when the service kind is pn", () =>
    expectSaga(trackPNPushNotificationSettings, action)
      .provide([
        [
          matchers.select(serviceMetadataInfoSelector, mockedServiceId),
          { serviceKind: "pn" }
        ]
      ])
      .run()
      .then(() => {
        expect(mockedTrackPNPushSettings).toHaveBeenCalledWith(
          requestPayload.push
        );
      }));
});
