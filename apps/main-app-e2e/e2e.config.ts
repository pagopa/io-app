import type { E2EConfig } from "e2e";

import { mobile } from "@e2e-dev/mobile";

import { IOS_BUNDLE_ID } from "./support/constants";

// Pinned so that a connected physical iPhone is never picked by mistake.
const IOS_SIMULATOR = "iPhone 17 Pro";

export default {
  targets: [
    {
      name: "ios",
      engine: mobile({ platform: "ios", device: IOS_SIMULATOR }),
      app: { bundleId: IOS_BUNDLE_ID }
    }
  ],
  workers: 1
} satisfies E2EConfig;
