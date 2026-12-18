import { expect, test } from "e2e";

import { FIRST_RENDER_TIMEOUT_MS } from "../support/constants";

test("SPID login opens the identity provider list", async ({ app, screen }) => {
  await app.clearState();
  await app.open();

  await expect(screen.getByTestId("LandingScreen")).toBeVisible({
    timeout: FIRST_RENDER_TIMEOUT_MS
  });
  await screen.getByTestId("landing-button-login-spid").tap();

  await expect(screen.getByTestId("idps-grid")).toBeVisible();
});
