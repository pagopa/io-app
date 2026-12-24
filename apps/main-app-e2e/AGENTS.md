# Writing e2e tests (agent guide)

Instructions for an AI agent asked to add or change an end-to-end test in `apps/main-app-e2e/`. Human-oriented setup and run steps are in [README.md](./README.md).

Example prompt: "Add an e2e test for <screen/flow>, following apps/main-app-e2e/AGENTS.md".

## Stack

- [e2e](https://e2e.com) 0.25.0 with `@e2e-dev/mobile` 0.12.9 (versions pinned, do not bump unless asked).
- Tests are deterministic: no model, no `agent.*` steps.
- Local docs ship with the package: `node_modules/e2e/docs` (see `fixtures.mdx`, `mobile.mdx`, `reference/expect.mdx`, `debugging.mdx`).
- Only an iOS target exists (`e2e.config.ts`, bundle id `it.pagopa.app.io`).

## Rules

1. One file per scenario: `tests/<feature>.e2e.ts`. Use the name of the matching folder in `apps/main-app/ts/features/`. Group in subfolders only when a feature has several scenarios.
2. Import from `e2e`: `import { expect, test } from "e2e";`. A test that needs the `device` fixture (deep links, permissions, …) imports `test` from `@e2e-dev/mobile` instead, so `device` is typed.
3. Start each test from a clean state: `await app.clearState(); await app.open();`. Tests must not depend on each other.
4. Locate elements with `screen.getByTestId(...)`, never by visible text: texts change with translations.
5. If the element has no `testID`, add one to the component in `apps/main-app/ts/` (kebab-case for elements, screen name for roots, as in `LandingScreen`, `landing-button-login-cie`) and mention it in your answer.
6. Name every timeout as a constant. The first check after a cold start needs a long timeout because Metro bundles the app (`FIRST_RENDER_TIMEOUT_MS` in `support/constants.ts`).
7. Never weaken an assertion to make a test pass.
8. Avoid real login, SPID, CIE, NFC and biometrics: they cannot run unattended. Test screens reachable without authentication, or against the mock backend.
9. Add only the helpers a second test needs, in `support/` (shared constants are in `support/constants.ts`). Do not create empty `screens/` or `fixtures/` folders in advance.
10. Do not add Maestro flows: `benchmark/maestro/` exists only for the tool comparison.

## Workflow

1. Find the screen under `apps/main-app/ts/features/` and read its `testID`s.
2. Write the test, then run the checks below.
3. Prove stability by running it three times: `pnpm --filter @io-app/main-app-e2e exec e2e run --repeat-each 3 --retries 0`.
4. On failure read `.e2e/results/<test>/trace.md` and `attempt-1/screen-at-failure.txt`; they show the failed step and the accessibility tree. In Debug builds a tap on a bottom button can hit the LogBox warning toast instead.

## Running (iOS simulator, local)

Needs Node >= 22.22.3 and a Debug build installed on a booted simulator.

```bash
pnpm nx run main-app:start             # Metro
pnpm nx run dev-api-server:dev         # mock backend; without it the app shows "no internet connection"
E2E_TELEMETRY_DISABLED=1 pnpm --filter @io-app/main-app-e2e test
```

`e2e doctor` (`pnpm --filter @io-app/main-app-e2e doctor`) checks the environment.

## Done when

- The test passes locally, three times in a row.
- `pnpm nx affected --targets=lint,oxlint,tsc-noemit` and `pnpm format` finish with zero errors.
- `.e2e/results`, `report.json` and `timings.json` are not committed (already in `.gitignore`).
