import { expect, test } from "e2e";

import { FIRST_RENDER_TIMEOUT_MS } from "../support/constants";

test("the landing screen shows the login methods", async ({ app, screen }) => {
  await app.clearState();
  await app.open();

  await expect(screen.getByTestId("LandingScreen")).toBeVisible({
    timeout: FIRST_RENDER_TIMEOUT_MS
  });
  await expect(screen.getByTestId("landing-button-login-cie")).toBeVisible();
  await expect(screen.getByTestId("landing-button-login-spid")).toBeVisible();
});
