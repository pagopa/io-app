# main-app-e2e

End-to-end tests for the IO app, written with [e2e](https://e2e.com) (Callstack) on its `@e2e-dev/mobile` engine. They are deterministic: no model is configured.

## Requirements

- Node.js `^22.22.3` or `>=24.8.0` (the repo `.node-version` is older: use a newer Node to run these tests)
- Xcode with an iOS simulator
- A Debug build of the app installed on a booted simulator (`pnpm nx run main-app:run-ios`)

## Run locally

The Debug build loads JavaScript from Metro and calls the mock backend, so start both first:

```bash
pnpm nx run main-app:start
pnpm nx run dev-api-server:dev
```

The build must point at an address of this machine that the simulator can reach: the app stays on the "no internet connection" screen otherwise.

Then:

```bash
pnpm --filter @io-app/main-app-e2e doctor   # checks the setup
pnpm --filter @io-app/main-app-e2e test
```

The first check of a cold start waits for Metro to bundle the app, see `FIRST_RENDER_TIMEOUT_MS` in `support/constants.ts`.

Tests run on the `iPhone 17 Pro` simulator (`IOS_SIMULATOR` in `e2e.config.ts`), so a connected iPhone is never picked; override it with `--device <name>`.

In Debug builds the LogBox warning toast can cover the bottom buttons and swallow a tap. If a tap seems to do nothing, dismiss the warnings or use a Release build, as the [benchmark](./benchmark/README.md) does.

e2e sends anonymous usage telemetry; set `E2E_TELEMETRY_DISABLED=1` to opt out.

## Add a test

Create `tests/<name>.e2e.ts` and locate elements with `screen.getByTestId`, using the `testID` already set in the app. Shared constants live in `support/`.

## Benchmark

[`benchmark/`](./benchmark/README.md) runs the same scenarios with e2e and Maestro; results are in [`benchmark/RESULTS.md`](./benchmark/RESULTS.md).
