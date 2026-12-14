import { readableReport } from "@pagopa/ts-commons/lib/reporters";
import { isPast } from "date-fns";
import { call, put } from "typed-redux-saga/macro";
import { ActionType } from "typesafe-actions";

import { SagaCallReturnType } from "../../../../../types/utils";
import { getNetworkError } from "../../../../../utils/errors";
import { withRefreshApiCall } from "../../../../authentication/fastLogin/saga/utils";
import { handleRemoveMissingCards } from "../../../../wallet/saga/handleRemoveMissingCards";
import { walletAddCards } from "../../../../wallet/store/actions/cards";
import * as analytics from "../../analytics";
import { CdcClient } from "../../common/api/client";
import { getCdcStatusWallet } from "../store/actions";

export function* handleGetCdcStatusWallet(
  getCdcStatus: CdcClient["getStatus"],
  action: ActionType<(typeof getCdcStatusWallet)["request"]>
) {
  try {
    const cdcStatusRequest = getCdcStatus({});
    const cdcStatusResponse = (yield* call(
      withRefreshApiCall,
      cdcStatusRequest,
      action
    )) as unknown as SagaCallReturnType<typeof getCdcStatus>;
    if ("left" in cdcStatusResponse) {
      yield* put(
        getCdcStatusWallet.failure({
          kind: "generic",
          value: new Error(readableReport(cdcStatusResponse.left))
        })
      );
    } else if (cdcStatusResponse.right.status === 200) {
      const cdcInfo = cdcStatusResponse.right.value;
      if (isPast(cdcInfo.expiration_date)) {
        yield* handleRemoveMissingCards(new Set<string>(), "cdc");
        yield* put(getCdcStatusWallet.cancel());
        return;
      }
      yield* put(
        walletAddCards([
          {
            type: "cdc",
            category: "bonus",
            key: "cdc_card",
            ...cdcInfo
          }
        ])
      );
      yield* put(getCdcStatusWallet.success(cdcInfo));
      yield* call(analytics.trackCdcStatus);
    } else if (cdcStatusResponse.right.status === 404) {
      yield* handleRemoveMissingCards(new Set<string>(), "cdc");
      yield* put(getCdcStatusWallet.cancel());
    } else {
      analytics.trackCdcCardError();
      yield* put(
        getCdcStatusWallet.failure({
          kind: "generic",
          value: new Error(`response status ${cdcStatusResponse.right.status}`)
        })
      );
    }
  } catch (e) {
    analytics.trackCdcCardError();
    yield* put(getCdcStatusWallet.failure(getNetworkError(e)));
  }
}
