import { TransactionBarCodeResponse } from "@io-app/api-types/generated/definitions/idpay/TransactionBarCodeResponse";
import { TransactionErrorDTO } from "@io-app/api-types/generated/definitions/idpay/TransactionErrorDTO";
import { TransactionErrorDTO1 } from "@io-app/api-types/generated/definitions/idpay/TransactionErrorDTO1";
import * as pot from "@pagopa/ts-commons/lib/pot";

import { NetworkError } from "../../../../../utils/errors";

export type IdPayBarcodeState = {
  [initiativeId: string]: pot.Pot<
    TransactionBarCodeResponse,
    NetworkError | TransactionErrorDTO | TransactionErrorDTO1
  >;
};

export type IdPayStaticCodeState = {
  [initiativeId: string]: pot.Pot<
    TransactionBarCodeResponse,
    NetworkError | TransactionErrorDTO
  >;
};
