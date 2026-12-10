import { CitizenStatus } from "@io-app/api-types/generated/definitions/cdc/CitizenStatus";
import { Either, left, right } from "fp-ts/lib/Either";

import { ioDevServerConfig } from "../../../config";
import { getProblemJson } from "../../../payloads/error";
import { ExpressFailure } from "../../../utils/expressDTO";
import { getCdcFixture } from "../persistence";

export const getCdcStatus = (): Either<ExpressFailure, CitizenStatus> => {
  const status = getCdcFixture();
  if (ioDevServerConfig.features.bonus.cdc.enabled && status) {
    return right(status);
  }
  return left({
    httpStatusCode: 404,
    reason: getProblemJson(
      404,
      "Not found",
      status ? "CDC is not enabled" : "No CDC status for this scenario"
    )
  });
};
