import { err, ok } from "neverthrow";
import { expectSaga } from "redux-saga-test-plan";
import * as matchers from "redux-saga-test-plan/matchers";

import { PublicSession } from "../../api/types";
import {
  sessionInformationLoadFailure,
  sessionInformationLoadSuccess
} from "../../store/actions";
import { loadSessionInformationSaga } from "../loadSessionInformationSaga";

describe("loadSessionInformationSaga", () => {
  it("should emit the session on valid response from backend", () => {
    const getSession = jest.fn();
    const aPublicSession = { walletToken: "walletToken" } as PublicSession;
    return expectSaga(loadSessionInformationSaga, getSession)
      .provide([[matchers.call.fn(getSession), ok(aPublicSession)]])
      .put(sessionInformationLoadSuccess(aPublicSession))
      .run();
  });

  it("should emit an error on invalid response from backend", () => {
    const getSession = jest.fn();
    return expectSaga(loadSessionInformationSaga, getSession)
      .provide([
        [matchers.call.fn(getSession), err({ reason: "some error occurred" })]
      ])
      .put(sessionInformationLoadFailure(Error("some error occurred")))
      .run();
  });
});
