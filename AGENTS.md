# Repository guidelines

Run any script in `apps/main-app/package.json` as `pnpm nx run main-app:<script>`; run `sync` after cloning or pulling.

## Guardrails

- `libs/api-types/generated/definitions/` is generated: change it only by running `pnpm nx run main-app:generate`.
- Before adding a user-facing string or touching `apps/main-app/locales/`, read `CODING_STANDARDS.md#i18n`: Lokalise owns every locale value, and CI rejects value edits outside Lokalise PRs.
- Before changing authentication or session behaviour (`apps/main-app/ts/features/authentication/`, `apps/main-app/ts/features/lollipop/`), read `docs/authentication/login-flows.md`; if the change alters what it describes (flows, request parameters, session lifecycle, error handling), update the doc in the same PR.
- Before any `git commit`, `git push`, or `gh pr create`, read `CODING_STANDARDS.md#commits-and-pull-requests`.
- A task is complete only when `pnpm nx affected --targets=lint,oxlint,tsc-noemit` and `pnpm format` both finish with zero errors.

## Coding standards

Before writing code, read `CODING_STANDARDS.md#general` and every other section matching your change:

- Creating a feature or placing a new file → `CODING_STANDARDS.md#feature-structure`
- Adding a route or screen → `CODING_STANDARDS.md#navigation`
- Writing actions, reducers, selectors, sagas, or store access → `CODING_STANDARDS.md#redux-and-sagas`
- Writing an XState machine → `CODING_STANDARDS.md#state-machines`
- Building components or screens → `CODING_STANDARDS.md#ui`
- Using or adding colors → `CODING_STANDARDS.md#colors`
- Writing tests or fixing a bug → `CODING_STANDARDS.md#testing`
- Writing or changing an end-to-end test (`apps/main-app-e2e/`) → `apps/main-app-e2e/AGENTS.md`
