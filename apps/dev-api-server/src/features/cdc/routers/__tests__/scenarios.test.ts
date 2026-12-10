import { BackendStatus } from "@io-app/api-types/generated/definitions/content/BackendStatus";
import supertest from "supertest";

import { ioDevServerConfig } from "../../../../config";
import app from "../../../../server";
import { setCdcScenario } from "../../persistence";

const request = supertest(app);
const selectScenario = (name: string) =>
  request.put(`/mock/cdc/scenario/${name}`);
const getStatus = () => request.get("/api/cdc-support/v1/status");
const getMetadata = () => request.get("/static_contents/status/backend.json");

beforeEach(() => {
  jest.replaceProperty(ioDevServerConfig.features.bonus.cdc, "enabled", true);
});

afterEach(() => {
  setCdcScenario("default");
  jest.restoreAllMocks();
});

it.each([
  { name: "tomorrow", offset: 1 },
  { name: "today", offset: 0 },
  { name: "yesterday", offset: -1 }
])("serves one card expiring $name", async ({ name, offset }) => {
  await selectScenario(name).expect(200);
  const date = new Date();
  const expected = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + offset,
    12
  );
  const response = await getStatus().expect(200);
  expect(response.body).toEqual({
    number_of_cards: 1,
    expiration_date: expected.toISOString()
  });
});

it("distinguishes a missing card from closure and restores both responses", async () => {
  const original = await getMetadata().expect(200);
  const initialCard = await getStatus().expect(200);
  await selectScenario("not-found").expect(200);
  await getStatus().expect(404);
  await getMetadata().expect(200, original.body);

  await selectScenario("closed").expect(200);
  await getStatus().expect(404);
  const closed = await getMetadata().expect(200);
  expect(BackendStatus.decode(closed.body)._tag).toBe("Right");
  expect(closed.body.config.cdcV2.min_app_version).toEqual({
    ios: "999.0.0.0",
    android: "999.0.0.0"
  });
  expect(closed.body.config.cdcV2.walletVisibility).toBeUndefined();

  await selectScenario("default").expect(200);
  await getStatus().expect(200, initialCard.body);
  await getMetadata().expect(200, original.body);
});

it("rejects unknown scenarios without changing the selected one", async () => {
  await selectScenario("not-found").expect(200);
  const invalid = await selectScenario("typo").expect(400);
  expect(invalid.body.allowed).toContain("not-found");
  expect((await getStatus()).status).toBe(404);
});

it("respects disabled CdC eligibility even with a date scenario selected", async () => {
  jest.replaceProperty(ioDevServerConfig.features.bonus.cdc, "enabled", false);
  await selectScenario("today").expect(200);
  expect((await getStatus()).status).toBe(404);
});
