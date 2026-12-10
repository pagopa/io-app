import { addHandler } from "../../../payloads/response";
import { handleLeftEitherIfNeeded } from "../../../utils/error";
import { CdcScenario, setCdcScenario } from "../persistence";
import { getCdcStatus } from "../services/statusService";
import { addCdcHandler, cdcRouter } from "./router";

addHandler(cdcRouter, "put", "/mock/cdc/scenario/:scenario", (req, res) => {
  const { scenario } = req.params;
  if (!CdcScenario.is(scenario)) {
    res.status(400).json({ allowed: Object.keys(CdcScenario.keys) });
    return;
  }
  setCdcScenario(scenario);
  res.json({ scenario });
});

addCdcHandler("get", "/status", (_, res) => {
  const statusEither = getCdcStatus();
  if (handleLeftEitherIfNeeded(statusEither, res)) {
    return;
  }
  res.status(200).json(statusEither.right);
});
