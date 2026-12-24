# Benchmark: e2e vs Maestro

Runs the same three scenarios with [e2e](https://e2e.dev) and
[Maestro](https://maestro.mobile.dev) on the same iOS simulator and the same
app build, so the two tools can be compared on speed, stability and memory.

| Scenario                    | e2e                                 | Maestro                             |
| --------------------------- | ----------------------------------- | ----------------------------------- |
| Landing shows login methods | `tests/landing.e2e.ts`              | `maestro/landing.yaml`              |
| SPID opens the IdP list     | `tests/spid-idp-selection.e2e.ts`   | `maestro/spid-idp-selection.yaml`   |
| Deep link on a cold start   | `tests/deep-link-cold-start.e2e.ts` | `maestro/deep-link-cold-start.yaml` |

The Maestro flows exist only for this comparison: the e2e suite is the one we
maintain.

## Method

- Same build: a **Release** simulator build, so Metro is not part of the
  measurement and the LogBox toast of Debug builds cannot cover buttons.
- Same device: the `iPhone 17 Pro` simulator, already booted.
- Same steps and checks: each flow clears the app state, uses the same
  `testID`s and has no retries.
- The tools alternate on every round (e2e first on odd rounds, Maestro first
  on even ones) so neither always runs on a warmer simulator.
- Each round runs the whole suite in a single process, as CI would.
  - Suite wall time includes the tool start-up (driver install, JVM, …).
  - Per-test times come from each tool's own report (`report.json`, JUnit).
- Host peak RSS is the largest host process measured by `/usr/bin/time -l`; it
  does not include the driver running inside the simulator.

## Run it

Prerequisites: Maestro installed (`brew install mobile-dev-inc/tap/maestro`), the
`dev-api-server` running, and a Release build pointing at `127.0.0.1`:

```bash
pnpm nx run main-app:cie-ios dev
cd apps/main-app/ios
ENVFILE=.env.local NO_INTERNAL_MODULE=1 xcodebuild -workspace IO.xcworkspace \
  -scheme IO -configuration Release -sdk iphonesimulator \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro' \
  -derivedDataPath DerivedData build
xcrun simctl install booted DerivedData/Build/Products/Release-iphonesimulator/IO.app
```

Then, from `apps/main-app-e2e`:

```bash
pnpm bench:e2e       # one e2e run of the suite
pnpm bench:maestro   # one Maestro run of the same flows
BENCH_ROUNDS=5 pnpm bench   # full comparison, writes RESULTS.md
```

Maestro picks the booted simulator by itself; keep only one booted and no
iPhone connected, or it asks which device to use.

The script prints the results and writes [`RESULTS.md`](./RESULTS.md). Logs and
Maestro JUnit reports go to `.e2e/benchmark/`.

## Caveats

- One local Mac and one simulator: absolute numbers depend on the machine, the
  comparison between the tools is what matters.
- iOS only.
- The Callstack article that motivated the choice is written by the e2e
  authors; this benchmark checks its claims on our app.
