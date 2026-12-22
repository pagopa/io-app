import { ServiceDetails } from "@io-app/api-types/generated/definitions/services/ServiceDetails";
import { ServiceId } from "@io-app/api-types/generated/definitions/services/ServiceId";
import * as pot from "@pagopa/ts-commons/lib/pot";
import { OrganizationFiscalCode } from "@pagopa/ts-commons/lib/strings";
import { Action, createStore } from "redux";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import { reproduceSequence } from "../../../../../../utils/tests";
import {
  logoutSuccess,
  sessionExpired
} from "../../../../../authentication/common/store/actions";
import { loadServiceDetail } from "../../actions/details";

const serviceId = "serviceId" as ServiceId;

const service = {
  id: serviceId,
  name: "name",
  organization: {
    fiscal_code: "FSCLCD" as OrganizationFiscalCode,
    name: "Ċentru tas-Saħħa"
  }
} as ServiceDetails;

describe("dataById reducer", () => {
  it("should have initial state", () => {
    const state = appReducer(undefined, applicationChangeState("active"));

    expect(state.features.services.details.dataById).toStrictEqual({});
  });

  describe("should handle loadServiceDetail action", () => {
    const error = new Error("load failed");

    test.each([
      {
        description:
          "set noneLoading when requesting a service without an existing entry",
        actions: [loadServiceDetail.request(serviceId)],
        expected: pot.noneLoading
      },
      {
        description:
          "set someLoading when requesting an already loaded service",
        actions: [
          loadServiceDetail.success(service),
          loadServiceDetail.request(serviceId)
        ],
        expected: pot.someLoading(service)
      },
      {
        description: "store service details on success",
        actions: [loadServiceDetail.success(service)],
        expected: pot.some(service)
      },
      {
        description:
          "set noneError when loading fails without an existing entry",
        actions: [
          loadServiceDetail.failure({
            error,
            service_id: serviceId
          })
        ],
        expected: pot.noneError(error)
      },
      {
        description:
          "set someError when loading an already loaded service fails",
        actions: [
          loadServiceDetail.success(service),
          loadServiceDetail.failure({
            error,
            service_id: serviceId
          })
        ],
        expected: pot.someError(service, error)
      }
    ])("should $description", ({ actions, expected }) => {
      const state = appReducer(undefined, applicationChangeState("active"));
      const store = createStore(appReducer, state as any);

      actions.forEach(action => {
        store.dispatch(action);
      });

      expect(store.getState().features.services.details.dataById).toStrictEqual(
        {
          [serviceId]: expected
        }
      );
    });
  });

  it("should handle logoutSuccess action", () => {
    const sequenceOfActions: ReadonlyArray<Action> = [
      applicationChangeState("active"),
      loadServiceDetail.success(service),
      logoutSuccess()
    ];

    const state: GlobalState = reproduceSequence(
      {} as GlobalState,
      appReducer,
      sequenceOfActions
    );
    expect(state.features.services.details.dataById).toEqual({});
  });

  it("should handle sessionExpired action", () => {
    const sequenceOfActions: ReadonlyArray<Action> = [
      applicationChangeState("active"),
      loadServiceDetail.success(service),
      sessionExpired()
    ];

    const state: GlobalState = reproduceSequence(
      {} as GlobalState,
      appReducer,
      sequenceOfActions
    );
    expect(state.features.services.details.dataById).toEqual({});
  });
});
