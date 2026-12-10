import { fakerIT as faker } from "@faker-js/faker";
import { CitizenStatus } from "@io-app/api-types/generated/definitions/cdc/CitizenStatus";
import * as t from "io-ts";

const defaultStatus: Readonly<CitizenStatus> = {
  number_of_cards: faker.number.int({ min: 1, max: 3 }),
  expiration_date: faker.date.future({ years: 1 })
};

export const CdcScenario = t.keyof({
  default: null,
  tomorrow: null,
  today: null,
  yesterday: null,
  "not-found": null,
  closed: null
});

type CdcScenario = t.TypeOf<typeof CdcScenario>;
// eslint-disable-next-line functional/no-let
let scenario: CdcScenario = "default";

export const setCdcScenario = (value: CdcScenario) => {
  scenario = value;
};

export const isCdcClosed = () => scenario === "closed";
export const isCdcWorkshopActive = () =>
  process.env.CDC_WORKSHOP === "1" || scenario !== "default";

const dayOffset = { yesterday: -1, today: 0, tomorrow: 1 };

export const getCdcFixture = (): CitizenStatus | undefined => {
  if (scenario === "default") {
    return defaultStatus;
  }
  if (scenario === "closed" || scenario === "not-found") {
    return undefined;
  }
  const now = new Date();
  return {
    number_of_cards: 1,
    expiration_date: new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + dayOffset[scenario],
      12
    )
  };
};
