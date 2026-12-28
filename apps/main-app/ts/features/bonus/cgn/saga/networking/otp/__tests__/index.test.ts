import { Otp } from "@io-app/api-types/generated/definitions/cgn/Otp";
import { OtpCode } from "@io-app/api-types/generated/definitions/cgn/OtpCode";
import { readableReport } from "@pagopa/ts-commons/lib/reporters";
import { runSaga, stdChannel } from "redux-saga";
import { testSaga } from "redux-saga-test-plan";

import { cgnGenerateOtp, cgnGenerateOtpUntilReset } from "..";
import { getGenericError } from "../../../../../../../utils/errors";
import { setMerchantDiscountCode } from "../../../../store/actions/merchants";
import {
  cgnGenerateOtp as cgnGenerateOtpAction,
  resetOtpState
} from "../../../../store/actions/otp";

describe("cgnGenerateOtp", () => {
  const otpResult: Otp = {
    code: "123456" as OtpCode,
    expires_at: new Date(),
    ttl: 300
  };
  const requestAction = cgnGenerateOtpAction.request({
    onSuccess: jest.fn(),
    onError: jest.fn()
  });
  const fetchGenerateOtp = jest.fn();

  it.each([
    { name: "success", response: { status: 200, value: otpResult } },
    { name: "failure", response: { status: 500 } }
  ])(
    "ignores a late $name after opening another offer",
    async ({ response }) => {
      const channel = stdChannel();
      const dispatch = jest.fn();
      const callbacks = { onSuccess: jest.fn(), onError: jest.fn() };
      const generateOtp = jest
        .fn()
        .mockResolvedValue({ _tag: "Right", right: response });
      const task = runSaga(
        { channel, dispatch },
        cgnGenerateOtpUntilReset,
        generateOtp,
        cgnGenerateOtpAction.request(callbacks)
      );
      expect(generateOtp).toHaveBeenCalledTimes(1);
      channel.put(resetOtpState());
      await task.toPromise();

      expect(dispatch).not.toHaveBeenCalled();
      expect(callbacks.onSuccess).not.toHaveBeenCalled();
      expect(callbacks.onError).not.toHaveBeenCalled();
    }
  );

  it("should dispatch success action on successful API call", () => {
    testSaga(cgnGenerateOtp, fetchGenerateOtp, requestAction)
      .next()
      .next({ _tag: "Right", right: { status: 200, value: otpResult } })
      .put(cgnGenerateOtpAction.success(otpResult))
      .next()
      .put(setMerchantDiscountCode(otpResult.code))
      .next()
      .isDone();
  });

  it("should dispatch failure action on API error", () => {
    const leftResponse = { _tag: "Left", left: [] };
    const expectedError = new Error(readableReport([]));

    testSaga(cgnGenerateOtp, fetchGenerateOtp, requestAction)
      .next()
      .next(leftResponse)
      .put(cgnGenerateOtpAction.failure(getGenericError(expectedError)))
      .next()
      .isDone();
  });

  it("should not dispatch success or failure on 401 response", () => {
    testSaga(cgnGenerateOtp, fetchGenerateOtp, requestAction)
      .next()
      .next({ _tag: "Right", right: { status: 401 } })
      .next()
      .isDone();
  });

  it("should dispatch failure on non-200 non-401 response", () => {
    const status = 500;
    const expectedError = new Error(`response status ${status}`);

    testSaga(cgnGenerateOtp, fetchGenerateOtp, requestAction)
      .next()
      .next({ _tag: "Right", right: { status } })
      .put(cgnGenerateOtpAction.failure(getGenericError(expectedError)))
      .next()
      .isDone();
  });

  it("should throw an error on network failure", () => {
    const networkError = new Error("Network error");

    testSaga(cgnGenerateOtp, fetchGenerateOtp, requestAction)
      .next()
      .throw(networkError)
      .put(cgnGenerateOtpAction.failure(getGenericError(networkError)))
      .next()
      .isDone();
  });
});
