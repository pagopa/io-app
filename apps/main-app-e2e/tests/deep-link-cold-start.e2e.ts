import { test } from "@e2e-dev/mobile";
import { expect } from "e2e";

import { FIRST_RENDER_TIMEOUT_MS, IOS_BUNDLE_ID } from "../support/constants";

const WALLET_DEEP_LINK = "ioit://main/wallet";

// Logged out, a deep link must not crash the app: it is stored for after login
// and the user lands on the login screen.
test("a deep link on a cold start opens the landing screen when logged out", async ({
  app,
  device,
  screen
}) => {
  await app.clearState();
  await device.closeApp();
  await device.openLink(WALLET_DEEP_LINK, { app: IOS_BUNDLE_ID });

  await expect(screen.getByTestId("LandingScreen")).toBeVisible({
    timeout: FIRST_RENDER_TIMEOUT_MS
  });
  await expect(screen.getByTestId("landing-button-login-spid")).toBeVisible();
});
