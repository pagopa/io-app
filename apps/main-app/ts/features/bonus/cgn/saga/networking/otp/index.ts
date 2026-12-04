import { call, put, race, take } from "typed-redux-saga/macro";
import { ActionType, getType } from "typesafe-actions";

import { SagaCallReturnType } from "../../../../../../types/utils";
import { getNetworkError } from "../../../../../../utils/errors";
import { readablePrivacyReport } from "../../../../../../utils/reporters";
import { withRefreshApiCall } from "../../../../../authentication/fastLogin/saga/utils";
import { BackendCGN } from "../../../api/backendCgn";
import { setMerchantDiscountCode } from "../../../store/actions/merchants";
import {
  cgnGenerateOtp as cgnGenerateOtpAction,
  resetOtpState
} from "../../../store/actions/otp";

// handle the request for CGN Otp code generation
export function* cgnGenerateOtp(
  generateOtp: ReturnType<typeof BackendCGN>["generateOtp"],
  action: ActionType<(typeof cgnGenerateOtpAction)["request"]>
) {
  try {
    const generateOtpRequest = generateOtp({});
    const generateOtpResult = (yield* call(
      withRefreshApiCall,
      generateOtpRequest,
      action
    )) as unknown as SagaCallReturnType<typeof generateOtp>;
    if ("right" in generateOtpResult) {
      if (generateOtpResult.right.status === 200) {
        yield* put(cgnGenerateOtpAction.success(generateOtpResult.right.value));
        yield* put(setMerchantDiscountCode(generateOtpResult.right.value.code));
        action.payload.onSuccess();
      } else if (generateOtpResult.right.status !== 401) {
        yield* put(
          cgnGenerateOtpAction.failure(
            getNetworkError(
              new Error(`response status ${generateOtpResult.right.status}`)
            )
          )
        );
        action.payload.onError();
      }
    } else {
      yield* put(
        cgnGenerateOtpAction.failure(
          getNetworkError(
            new Error(readablePrivacyReport(generateOtpResult.left))
          )
        )
      );
      action.payload.onError();
    }
  } catch (e) {
    yield* put(cgnGenerateOtpAction.failure(getNetworkError(e)));
    action.payload.onError();
  }
}

export function* cgnGenerateOtpUntilReset(
  ...args: Parameters<typeof cgnGenerateOtp>
) {
  yield* race({
    otp: call(cgnGenerateOtp, ...args),
    reset: take(getType(resetOtpState))
  });
}
