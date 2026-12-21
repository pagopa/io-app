/** This router serves fastLogin API */

import { FastLoginResponse } from "@io-app/api-types/generated/definitions/session_manager/FastLoginResponse";
import { Request, Response, Router } from "express";
import * as E from "fp-ts/lib/Either";

import { refreshTokenWithFastLogin } from "../../../features/fastLogin/fastLoginHandler";
import {
  generateNewNonce,
  getNonceInfo
} from "../../../features/fastLogin/nonceHandler";
import { lollipopMiddleware } from "../../../middleware/lollipopMiddleware";
import { addHandler } from "../../../payloads/response";
import { addApiAuthV1Prefix, addApiAuthV2Prefix } from "../../../utils/strings";

export const fastLoginRouter = Router();

const handleGenerateNonce = (_: Request, res: Response) => {
  generateNewNonce();
  const nonce = getNonceInfo().nonce;
  res.status(200).send({ nonce });
};

addHandler(
  fastLoginRouter,
  "post",
  addApiAuthV1Prefix("/fast-login/nonce/generate"),
  handleGenerateNonce
);
addHandler(
  fastLoginRouter,
  "post",
  addApiAuthV2Prefix("/fast-login/nonce/generate"),
  handleGenerateNonce
);

const handleFastLogin = lollipopMiddleware((req, res) => {
  const tokenMaybe = refreshTokenWithFastLogin(req);
  if (!tokenMaybe) {
    res.status(401);
    return;
  }

  const fastLodingResponseEither = FastLoginResponse.decode({
    token: tokenMaybe
  });
  if (E.isLeft(fastLodingResponseEither)) {
    res.status(403);
    return;
  }

  res.status(200).send(fastLodingResponseEither.right);
});

addHandler(
  fastLoginRouter,
  "post",
  addApiAuthV1Prefix("/fast-login"),
  // eslint-disable-next-line @typescript-eslint/no-misused-promises
  handleFastLogin
);
addHandler(
  fastLoginRouter,
  "post",
  addApiAuthV2Prefix("/fast-login"),
  // eslint-disable-next-line @typescript-eslint/no-misused-promises
  handleFastLogin
);
