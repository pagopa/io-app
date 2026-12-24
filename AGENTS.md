# Repository guidelines

Run any script in `apps/main-app/package.json` as `pnpm nx run main-app:<script>`; run `sync` after cloning or pulling.

## Guardrails

- `libs/api-types/generated/definitions/` is generated: change it only by running `pnpm nx run main-app:generate`.
- Before adding a user-facing string or touching `apps/main-app/locales/`, read `CODING_STANDARDS.md#i18n`: Lokalise owns every locale value, and CI rejects value edits outside Lokalise PRs.
- Before changing authentication or session behaviour (`apps/main-app/ts/features/authentication/`, `apps/main-app/ts/features/lollipop/`), read `docs/authentication/login-flows.md`; if the change alters what it describes (flows, request parameters, session lifecycle, error handling), update the doc in the same PR.
- When adding, removing, or upgrading a native dependency, or changing `AndroidManifest.xml`, `Info.plist`, entitlements, or permission config in `app.json`, review the "What permissions does the app request?" section of `apps/main-app/README.md` and update it in the same PR. On Android, check the merged manifest by running `./gradlew :app:processProductionReleaseManifest` in `apps/main-app/android`; `app/build/outputs/logs/manifest-merger-production-release-report.txt` lists each permission's sources.
- Before any `git commit`, `git push`, or `gh pr create`, read `CODING_STANDARDS.md#commits-and-pull-requests`.
- Naming: design-system and UI components, types and constants use the PascalCase `Io` prefix, never `IO` (e.g. `IoButton`, `IoScrollView`, `IoColors`, `IoColorPalette`). The same applies to the files and folders named after them (`IoScrollView.tsx`, `IoMarkdown/`). Don't rename colors (`IOBlue`, `blueIO`), acronyms in ticket IDs or comments (`IOPLT-123`), native module names (`IOCrypto`), or generated API definitions.
- Renaming a file or folder only by casing: on macOS (case-insensitive, `core.ignorecase=true`) a plain `git mv` or editor rename may not register in git or on disk. Move it through a temporary name (`git mv IOFoo IOFoo.tmp && git mv IOFoo.tmp IoFoo`), then check that `git ls-files` and `ls` show the same casing and that no tracked path still starts with `IO` by mistake.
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
