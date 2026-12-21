import { fakerIT as faker } from "@faker-js/faker";
import { Request, Response, Router } from "express";

import { addHandler } from "../payloads/response";
import {
  getCustomSession,
  shouldAddLollipopAssertionRef
} from "../payloads/session";
import { getAssertionRef } from "../persistence/lollipop";
import { getRandomValue } from "../utils/random";
import {
  addApiAuthV1Prefix,
  addApiAuthV2Prefix,
  addApiV1Prefix
} from "../utils/strings";
export const sessionRouter = Router();

const handleGetSession = ({ query }: Request, res: Response) => {
  const sessionMaybe = getCustomSession(query);
  if (!sessionMaybe) {
    res.sendStatus(401);
    return;
  }
  res.json({
    ...sessionMaybe.payload,
    ...(shouldAddLollipopAssertionRef(query) && {
      lollipopAssertionRef: getAssertionRef()
    })
  });
};

addHandler(
  sessionRouter,
  "get",
  addApiAuthV1Prefix("/session"),
  handleGetSession
);
addHandler(
  sessionRouter,
  "get",
  addApiAuthV2Prefix("/session"),
  handleGetSession
);

addHandler(sessionRouter, "get", addApiV1Prefix("/token/support"), (_, res) =>
  res.json({
    access_token: getRandomValue("supportToken", faker.string.uuid(), "global"),
    expires_in: getRandomValue(180, faker.number.int(), "global")
  })
);
