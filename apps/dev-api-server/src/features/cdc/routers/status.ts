import type { Response } from "express";

import { CitizenStatus } from "@io-app/api-types/generated/definitions/cdc/CitizenStatus";
import axios from "axios";
import { isLeft } from "fp-ts/lib/Either";

import { ioDevServerConfig } from "../../../config";
import { getProblemJson } from "../../../payloads/error";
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

const sendLocalWalletStatus = async (res: Response) => {
  try {
    const result = await axios.get<unknown>(
      process.env.CDC_LOCAL_PROFILE
        ? "http://127.0.0.1:7072/api/v1/local-wallet-status"
        : "http://127.0.0.1:3001/mock/wallet-status",
      {
        timeout: 3000,
        validateStatus: status => status === 200 || status === 404
      }
    );
    if (result.status === 404) {
      res
        .status(404)
        .json(getProblemJson(404, "Not found", "No assigned card"));
      return;
    }
    const decoded = CitizenStatus.decode(result.data);
    if (isLeft(decoded)) {
      res.status(502).json(getProblemJson(502, "Invalid CdC mock status"));
      return;
    }
    res.json(decoded.right);
  } catch (error) {
    res
      .status(502)
      .json(getProblemJson(502, "CdC mock unavailable", String(error)));
  }
};

addCdcHandler("get", "/status", (_, res) => {
  if (
    process.env.CDC_WEB_TEST === "1" &&
    ioDevServerConfig.features.bonus.cdc.enabled
  ) {
    void sendLocalWalletStatus(res);
    return;
  }
  const statusEither = getCdcStatus();
  if (handleLeftEitherIfNeeded(statusEither, res)) {
    return;
  }
  res.status(200).json(statusEither.right);
});
