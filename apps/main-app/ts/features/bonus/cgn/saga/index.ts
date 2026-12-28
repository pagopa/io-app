import { SagaIterator } from "redux-saga";
import { takeLatest } from "typed-redux-saga/macro";
import { getType } from "typesafe-actions";

import { apiUrlPrefix } from "../../../../config";
import { BackendCGN } from "../api/backendCgn";
import { BackendCgnMerchants } from "../api/backendCgnMerchants";
import {
  cgnActivationStart,
  cgnRequestActivation
} from "../store/actions/activation";
import { cgnCodeFromBucket } from "../store/actions/bucket";
import { cgnCategories } from "../store/actions/categories";
import { cgnDetails } from "../store/actions/details";
import {
  cgnEycaActivation,
  cgnEycaActivationStatusRequest
} from "../store/actions/eyca/activation";
import { cgnEycaStatus } from "../store/actions/eyca/details";
import {
  cgnFeaturedOpportunities,
  cgnMerchantsCount,
  cgnOfflineMerchants,
  cgnOnlineMerchants,
  cgnSearchMerchants,
  cgnSelectedMerchant
} from "../store/actions/merchants";
import { cgnGenerateOtp as cgnGenerateOtpAction } from "../store/actions/otp";
import { cgnUnsubscribe } from "../store/actions/unsubscribe";
import { cgnActivationSaga } from "./networking/activation/getBonusActivationSaga";
import { handleCgnStatusPolling } from "./networking/activation/handleCgnStatusPolling";
import { cgnBucketConsuption } from "./networking/bucket";
import { cgnCategoriesSaga } from "./networking/categories/cgnCategoriesSaga";
import { cgnGetInformationSaga } from "./networking/details/getCgnInformationSaga";
import { getEycaActivationStatusSaga } from "./networking/eyca/activation/getEycaActivationStatus";
import { handleGetEycaStatus } from "./networking/eyca/details/getEycaStatus";
import { cgnFeaturedOpportunitiesSaga } from "./networking/merchants/cgnFeaturedOpportunitiesSaga";
import { cgnGetMerchantsCountSaga } from "./networking/merchants/cgnGetMerchantsCountSaga";
import { cgnMerchantDetailUntilCancelled } from "./networking/merchants/cgnMerchantDetailUntilCancelled";
import { cgnOfflineMerchantsSaga } from "./networking/merchants/cgnOfflineMerchantsSaga";
import { cgnOnlineMerchantsSaga } from "./networking/merchants/cgnOnlineMerchantsSaga";
import { cgnSearchMerchantsSaga } from "./networking/merchants/cgnSearchMerchantsSaga";
import { cgnGenerateOtpUntilReset } from "./networking/otp";
import { cgnUnsubscriptionHandler } from "./networking/unsubscribe";
import { handleCgnStartActivationSaga } from "./orchestration/activation/activationSaga";
import { handleCgnActivationSaga } from "./orchestration/activation/handleActivationSaga";
import { eycaActivationSaga } from "./orchestration/eyca/eycaActivationSaga";

export function* watchBonusCgnSaga(bearerToken: string): SagaIterator {
  // create client to exchange data with the APIs
  const backendCGN = BackendCGN(apiUrlPrefix, bearerToken);
  const backendCgnMerchants = BackendCgnMerchants(apiUrlPrefix, bearerToken);

  // CGN Activation request with status polling
  yield* takeLatest(
    getType(cgnRequestActivation),
    handleCgnActivationSaga,
    cgnActivationSaga(
      backendCGN.startCgnActivation,
      handleCgnStatusPolling(backendCGN.getCgnActivation)
    )
  );

  // CGN Activation workflow
  yield* takeLatest(getType(cgnActivationStart), handleCgnStartActivationSaga);

  // CGN Load details
  yield* takeLatest(
    getType(cgnDetails.request),
    cgnGetInformationSaga,
    backendCGN.getCgnStatus
  );

  // Eyca get status
  yield* takeLatest(
    getType(cgnEycaStatus.request),
    handleGetEycaStatus,
    backendCGN.getEycaStatus
  );

  // Eyca Activation
  yield* takeLatest(
    getType(cgnEycaActivation.request),
    eycaActivationSaga,
    backendCGN.getEycaActivation,
    backendCGN.startEycaActivation
  );

  // Eyca Activation Status
  yield* takeLatest(
    getType(cgnEycaActivationStatusRequest),
    getEycaActivationStatusSaga,
    backendCGN.getEycaActivation
  );

  // CGN Otp generation
  yield* takeLatest(
    getType(cgnGenerateOtpAction.request),
    cgnGenerateOtpUntilReset,
    backendCGN.generateOtp
  );

  // CGN Unsubscription
  yield* takeLatest(
    getType(cgnUnsubscribe.request),
    cgnUnsubscriptionHandler,
    backendCGN.startCgnUnsubscription
  );
  // CGN Merchants categories
  yield* takeLatest(
    getType(cgnCategories.request),
    cgnCategoriesSaga,
    backendCgnMerchants.getPublishedCategories
  );

  // CGN Merchants count
  yield* takeLatest(
    getType(cgnMerchantsCount.request),
    cgnGetMerchantsCountSaga,
    backendCgnMerchants.getMerchantsCount
  );

  // CGN Search Merchants
  yield* takeLatest(
    getType(cgnSearchMerchants.request),
    cgnSearchMerchantsSaga,
    backendCgnMerchants.searchMerchants
  );

  // CGN Offline Merchants
  yield* takeLatest(
    getType(cgnOfflineMerchants.request),
    cgnOfflineMerchantsSaga,
    backendCgnMerchants.getOfflineMerchants
  );

  // CGN Online Merchants
  yield* takeLatest(
    getType(cgnOnlineMerchants.request),
    cgnOnlineMerchantsSaga,
    backendCgnMerchants.getOnlineMerchants
  );

  // CGN Featured Opportunities
  yield* takeLatest(
    getType(cgnFeaturedOpportunities.request),
    cgnFeaturedOpportunitiesSaga,
    backendCgnMerchants.getMerchant
  );

  // CGN get selected Merchant detail
  yield* takeLatest(
    getType(cgnSelectedMerchant.request),
    cgnMerchantDetailUntilCancelled,
    backendCgnMerchants.getMerchant
  );

  // CGN Bucket Code consuption
  yield* takeLatest(
    getType(cgnCodeFromBucket.request),
    cgnBucketConsuption,
    backendCgnMerchants.getDiscountBucketCode
  );
}
