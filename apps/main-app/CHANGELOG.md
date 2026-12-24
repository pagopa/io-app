## 3.46.0-rc.8 (2026-12-23)

This was a version bump only for @io-app/main-app to align it with other projects, there were no code changes.

## 3.46.0-rc.7 (2026-12-22)

### Features

- **IT-Wallet:** [[SIW-5745](https://pagopa.atlassian.net/browse/SIW-5745)] Retry Wallet Provider calls on 429/503 ([#9032](https://github.com/pagopa/io-app/pull/9032))

### Refactors

- [[IOCOM-3423](https://pagopa.atlassian.net/browse/IOCOM-3423)] remove fp ts from handleFindInstitutions saga in services search ([#9063](https://github.com/pagopa/io-app/pull/9063))
- [[IOCOM-3422](https://pagopa.atlassian.net/browse/IOCOM-3422)] remove fp ts from handleFindInstitutionServices saga ([#9062](https://github.com/pagopa/io-app/pull/9062))
- [[IOCOM-3421](https://pagopa.atlassian.net/browse/IOCOM-3421)] remove fp ts from handleGetFeaturedServices saga ([#9059](https://github.com/pagopa/io-app/pull/9059))
- [[IOCOM-3420](https://pagopa.atlassian.net/browse/IOCOM-3420)] remove fp ts from handleGetFeaturedInstitutions saga ([#9033](https://github.com/pagopa/io-app/pull/9033))

### Chores

- [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Use package name and version for releases ([#9065](https://github.com/pagopa/io-app/pull/9065))

### ❤️ Thank You

- Alessandro Mazzon
- LazyAfternoons @LazyAfternoons
- Simone Bartolini @s-bartolini

## 3.46.0-rc.6 (2026-12-21)

### Features

- [[IOPID-4403](https://pagopa.atlassian.net/browse/IOPID-4403)] add SMpt4 toggle to Login Config ([#9052](https://github.com/pagopa/io-app/pull/9052))

### Bug Fixes

- **IT-Wallet:** [[SIW-5750](https://pagopa.atlassian.net/browse/SIW-5750)] use IO login user agent in CieID webview ([#9031](https://github.com/pagopa/io-app/pull/9031))
- Unformatted app.json after release ([#9055](https://github.com/pagopa/io-app/pull/9055))

### Refactors

- [[IOCOM-3424](https://pagopa.atlassian.net/browse/IOCOM-3424)] remove fp ts from services details' reducers ([#9028](https://github.com/pagopa/io-app/pull/9028))

### ❤️ Thank You

- Alessandra Lerteri @Leerti
- Alessandro Mazzon
- LazyAfternoons @LazyAfternoons
- Simone Bartolini @s-bartolini

## 3.46.0-rc.5 (2026-12-18)

### Features

- [[IOPLT-2208](https://pagopa.atlassian.net/browse/IOPLT-2208)] Enables Expo Continuous Native Generation ([#8842](https://github.com/pagopa/io-app/pull/8842))

### Chores

- **IT-Wallet:** [[SIW-5598](https://pagopa.atlassian.net/browse/SIW-5598)] Add handling for MRTD authentication timeout and related tracking ([#8970](https://github.com/pagopa/io-app/pull/8970))

### ❤️ Thank You

- Cristiano Tofani
- Damiano Plebani
- DavideOnano @DavideOnano

## 3.46.0-rc.4 (2026-12-17)

### Features

- [[IOCOM-3405](https://pagopa.atlassian.net/browse/IOCOM-3405)] minimum version for message details ([#9010](https://github.com/pagopa/io-app/pull/9010))
- [[IOPLT-2288](https://pagopa.atlassian.net/browse/IOPLT-2288)] Handle OTA update of locales through remote enabled namespaces ([#8989](https://github.com/pagopa/io-app/pull/8989))
- [[IOPID-4402](https://pagopa.atlassian.net/browse/IOPID-4402)] default OneIdentity and SMpt4 rollout to 100% when missing ([#9021](https://github.com/pagopa/io-app/pull/9021))

### Bug Fixes

- [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] prevent CIE reading loader from jumping ([#9012](https://github.com/pagopa/io-app/pull/9012))

### Chores

- [[IOPLT-2352](https://pagopa.atlassian.net/browse/IOPLT-2352)] Upgrade Nx to `v24.1.0` ([#9024](https://github.com/pagopa/io-app/pull/9024))
- [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Add naming convention to `AGENTS.MD` ([#9018](https://github.com/pagopa/io-app/pull/9018))

### ❤️ Thank You

- Alessandra Lerteri @Leerti
- Alessandro Dell'Oste @adelloste
- Cristiano Tofani
- Emanuele Dall'Ara @LeleDallas
- Federico Mastrini @mastro993
- Martino Cesari Tomba @forrest57
- Simone Bartolini @s-bartolini

## 3.46.0-rc.3 (2026-12-16)

### Features

- **IT-Wallet:** [[SIW-4420](https://pagopa.atlassian.net/browse/SIW-4420)] Updated icon for credential screen CTA ([#9006](https://github.com/pagopa/io-app/pull/9006))
- **IT-Wallet:** [[SIW-5689](https://pagopa.atlassian.net/browse/SIW-5689)] Rename documents section in the credentials catalogue and remove "Part of IT-Wallet" badge ([#9011](https://github.com/pagopa/io-app/pull/9011))

### Refactors

- [[IOPLT-2155](https://pagopa.atlassian.net/browse/IOPLT-2155)] Migrates to `@io-app/expo-cie` ([#8706](https://github.com/pagopa/io-app/pull/8706))
- [[IOPLT-2156](https://pagopa.atlassian.net/browse/IOPLT-2156)] Migrates to `@io-app/expo-cieid` ([#8714](https://github.com/pagopa/io-app/pull/8714))

### Chores

- [[IOPID-4341](https://pagopa.atlassian.net/browse/IOPID-4341)] Revert "fix: [[IOPID-4341](https://pagopa.atlassian.net/browse/IOPID-4341)] replace removed HTTP signature library" ([#9023](https://github.com/pagopa/io-app/pull/9023))

### ❤️ Thank You

- Alessandro Dell'Oste @adelloste
- Andrea
- Emanuele Dall'Ara @LeleDallas
- Federico Mastrini @mastro993
- MonicaRungi-EY
- Riccardo Sacco @riccardosacco99

## 3.46.0-rc.2 (2026-12-15)

### Bug Fixes

- [[IEL-1068](https://pagopa.atlassian.net/browse/IEL-1068),[IEL-1069](https://pagopa.atlassian.net/browse/IEL-1069)] X-Api-Version header value and navigation issue ([#9020](https://github.com/pagopa/io-app/pull/9020))
- [[IOPLT-2341](https://pagopa.atlassian.net/browse/IOPLT-2341)] Stop header icons crowding at large text sizes ([#9003](https://github.com/pagopa/io-app/pull/9003))
- [[IOPID-4341](https://pagopa.atlassian.net/browse/IOPID-4341)] replace removed HTTP signature library ([#9015](https://github.com/pagopa/io-app/pull/9015))

### Refactors

- [[IOPLT-2348](https://pagopa.atlassian.net/browse/IOPLT-2348)] Rename IO-prefixed components to Io PascalCase ([#9013](https://github.com/pagopa/io-app/pull/9013))
- [[IOPLT-2334](https://pagopa.atlassian.net/browse/IOPLT-2334)] Apply `IoDsProvider` ([#8974](https://github.com/pagopa/io-app/pull/8974))
- [[IOPID-4341](https://pagopa.atlassian.net/browse/IOPID-4341)] Refine OneIdentity login error handling ([#8933](https://github.com/pagopa/io-app/pull/8933))

### ❤️ Thank You

- Alessandra Lerteri @Leerti
- Alessandro Dell'Oste @adelloste
- Alice Di Rico @Ladirico
- Andrea
- Damiano Plebani
- Emanuele Dall'Ara @LeleDallas

## 3.46.0-rc.1 (2026-12-11)

### Features

- **IT-Wallet:** [[SIW-5608](https://pagopa.atlassian.net/browse/SIW-5608)] Update CieID loading screen copy and cancel button ([#9004](https://github.com/pagopa/io-app/pull/9004))

### Bug Fixes

- **IT-Wallet:** [[SIW-3656](https://pagopa.atlassian.net/browse/SIW-3656)] Add confirm button to CIE PIN screen ([#8836](https://github.com/pagopa/io-app/pull/8836))

### Refactors

- [[IOCOM-3417](https://pagopa.atlassian.net/browse/IOCOM-3417)] remove fp ts from handleUpsertServicePreference saga ([#9008](https://github.com/pagopa/io-app/pull/9008))
- [[IOCOM-3419](https://pagopa.atlassian.net/browse/IOCOM-3419)] remove fp ts from handleFindInstitutions saga in services home ([#9009](https://github.com/pagopa/io-app/pull/9009))

### ❤️ Thank You

- MonicaRungi-EY
- Simone Bartolini @s-bartolini

## 3.46.0-rc.0 (2026-12-11)

This was a version bump only for @io-app/main-app to align it with other projects, there were no code changes.

## 3.45.0-rc.8 (2026-12-10)

### Refactors

- [[IOCOM-3416](https://pagopa.atlassian.net/browse/IOCOM-3416)] remove fp ts from handleGetServicePreference saga ([#8967](https://github.com/pagopa/io-app/pull/8967))
- [[IOCOM-3418](https://pagopa.atlassian.net/browse/IOCOM-3418)] remove fp ts from handleServiceDetails saga ([#9001](https://github.com/pagopa/io-app/pull/9001))

### ❤️ Thank You

- Simone Bartolini @s-bartolini

## 3.45.0-rc.7 (2026-12-09)

### Features

- **IT-Wallet:** [[SIW-5607](https://pagopa.atlassian.net/browse/SIW-5607)] Track credential selection in credentials catalogue ([#8977](https://github.com/pagopa/io-app/pull/8977))
- **IT-Wallet:** [[SIW-5595](https://pagopa.atlassian.net/browse/SIW-5595)] Keep banner to add documents ([#8965](https://github.com/pagopa/io-app/pull/8965))
- **IT-Wallet:** [[SIW-5594](https://pagopa.atlassian.net/browse/SIW-5594)] Restore added documents in credentials catalogue ([#8975](https://github.com/pagopa/io-app/pull/8975))

### Bug Fixes

- **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] remove incognito mode from CieID webview ([#9002](https://github.com/pagopa/io-app/pull/9002))
- **IT-Wallet:** [[SIW-5684](https://pagopa.atlassian.net/browse/SIW-5684)] Show activation survey banner after standard activation ([#9000](https://github.com/pagopa/io-app/pull/9000))

### Chores

- [[IOPLT-2339](https://pagopa.atlassian.net/browse/IOPLT-2339)] Common Nx release setup, add `@pagopa/expo-crypto` ([#8809](https://github.com/pagopa/io-app/pull/8809))
- Update translations from Lokalise ([#8999](https://github.com/pagopa/io-app/pull/8999))
- **IT-Wallet:** [[SIW-5596](https://pagopa.atlassian.net/browse/SIW-5596)] Upgrade credential banner reposition ([#8984](https://github.com/pagopa/io-app/pull/8984))
- **IT-Wallet:** [[SIW-5526](https://pagopa.atlassian.net/browse/SIW-5526)] Remove Documenti su IO renewal surveys ([#8898](https://github.com/pagopa/io-app/pull/8898))

### ❤️ Thank You

- Alessandro Mazzon
- DavideOnano @DavideOnano
- Emanuele Dall'Ara @LeleDallas
- LazyAfternoons @LazyAfternoons
- MonicaRungi-EY
- Riccardo Sacco @riccardosacco99

## 3.45.0-rc.6 (2026-12-07)

### Features

- **IT-Wallet:** [[SIW-5606](https://pagopa.atlassian.net/browse/SIW-5606)] Add PID reissuing flow credentials tracking ([#8987](https://github.com/pagopa/io-app/pull/8987))

### Bug Fixes

- **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Unblock activation after leaving SPID login ([#8991](https://github.com/pagopa/io-app/pull/8991))

### Refactors

- [[IOPLT-2343](https://pagopa.atlassian.net/browse/IOPLT-2343)] Move `expo-switch-access` into DS side ([#8992](https://github.com/pagopa/io-app/pull/8992))

### Chores

- Update translations from Lokalise ([#8988](https://github.com/pagopa/io-app/pull/8988))

### ❤️ Thank You

- Alessandro Mazzon
- DavideOnano @DavideOnano
- Emanuele Dall'Ara @LeleDallas
- Federico Mastrini @mastro993

## 3.45.0-rc.5 (2026-12-04)

### Features

- **IT-Wallet:** [[SIW-5600](https://pagopa.atlassian.net/browse/SIW-5600)] Add FAQ link to invalid status failure ([#8979](https://github.com/pagopa/io-app/pull/8979))
- **IT-Wallet:** [[SIW-5187](https://pagopa.atlassian.net/browse/SIW-5187)] Consent management screen disalignment ([#8925](https://github.com/pagopa/io-app/pull/8925))

### Chores

- [[IOPLT-2336](https://pagopa.atlassian.net/browse/IOPLT-2336)] Upgrade `eslint-plugin-react-native` to `5.x` ([#8982](https://github.com/pagopa/io-app/pull/8982))
- [[IOPLT-2331](https://pagopa.atlassian.net/browse/IOPLT-2331)] Replace `@pagopa/eslint-config` with `@pagopa/oxlint-config` ([#8973](https://github.com/pagopa/io-app/pull/8973))

### ❤️ Thank You

- Damiano Plebani
- MonicaRungi-EY
- Riccardo Sacco @riccardosacco99

## 3.45.0-rc.4 (2026-12-03)

### Features

- **IT-Wallet:** [[SIW-5588](https://pagopa.atlassian.net/browse/SIW-5588)] Retry CIE reading when the card is lost ([#8968](https://github.com/pagopa/io-app/pull/8968))
- **IT-Wallet:** [[SIW-5587](https://pagopa.atlassian.net/browse/SIW-5587)] guide CIE detection and retry after timeout ([#8954](https://github.com/pagopa/io-app/pull/8954))
- **IT-Wallet:** [[SIW-5586](https://pagopa.atlassian.net/browse/SIW-5586)] Guide CIE NFC reading by antenna position ([#8952](https://github.com/pagopa/io-app/pull/8952))
- **IT-Wallet:** [[SIW-5555](https://pagopa.atlassian.net/browse/SIW-5555)] determine NFC antenna position and confidence ([#8893](https://github.com/pagopa/io-app/pull/8893))
- **IT-Wallet:** [[SIW-5593](https://pagopa.atlassian.net/browse/SIW-5593)] Edit thank you page ([#8971](https://github.com/pagopa/io-app/pull/8971))
- [[IOCOM-3413](https://pagopa.atlassian.net/browse/IOCOM-3413)] Specific i18n key for continue CTA in SEND preconditions bottomsheet ([#8966](https://github.com/pagopa/io-app/pull/8966))
- [[SIW-5591](https://pagopa.atlassian.net/browse/SIW-5591)] show add document first in tour guide ([#8964](https://github.com/pagopa/io-app/pull/8964))

### Bug Fixes

- **IT-Wallet:** [[SIW-5592](https://pagopa.atlassian.net/browse/SIW-5592)] edge case allowing IT-Wallet upgrade without creating a new Wallet Instance ([#8961](https://github.com/pagopa/io-app/pull/8961))
- **IT-Wallet:** [[SIW-5585](https://pagopa.atlassian.net/browse/SIW-5585)] Validate the URL returned by CieID before loading it ([#8963](https://github.com/pagopa/io-app/pull/8963))
- **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Track add-to-wallet entry points in Mixpanel ([#8962](https://github.com/pagopa/io-app/pull/8962))

### Chores

- [[IOPLT-2214](https://pagopa.atlassian.net/browse/IOPLT-2214)] Archive message `Switch Access/Control` support ([#8801](https://github.com/pagopa/io-app/pull/8801))
- [[IOPLT-2221](https://pagopa.atlassian.net/browse/IOPLT-2221)] Adjust fiscal code `a11y`, refine profile labels ([#8818](https://github.com/pagopa/io-app/pull/8818))
- [[IOPLT-2218](https://pagopa.atlassian.net/browse/IOPLT-2218)] Edit email `a11y` switch access remediation ([#8815](https://github.com/pagopa/io-app/pull/8815))
- [[IOPLT-2332](https://pagopa.atlassian.net/browse/IOPLT-2332)]  Refine Nx release generated changelog ([#8976](https://github.com/pagopa/io-app/pull/8976))
- **IT-Wallet:** [[SIW-5599](https://pagopa.atlassian.net/browse/SIW-5599)] Update mDL assistance contact email ([#8972](https://github.com/pagopa/io-app/pull/8972))

### ❤️ Thank You

- Alessandro Mazzon
- Emanuele Dall'Ara @LeleDallas
- Federico Mastrini @mastro993
- Gianluca Spada
- LazyAfternoons @LazyAfternoons
- MonicaRungi-EY
- Riccardo Sacco @riccardosacco99
- Simone Bartolini @s-bartolini

## 3.45.0-rc.3 (2026-12-02)

### Features

- **IT-Wallet:** [[SIW-5601](https://pagopa.atlassian.net/browse/SIW-5601)] Add expiration date info tooltip and tracking for PID credentials ([#8959](https://github.com/pagopa/io-app/pull/8959))

### Bug Fixes

- [[IOPLT-2329](https://pagopa.atlassian.net/browse/IOPLT-2329)] Publish the Design System after the version bump ([#8958](https://github.com/pagopa/io-app/pull/8958))
- [[IOPLT-2328](https://pagopa.atlassian.net/browse/IOPLT-2328)] Pass `GITHUB_TOKEN` to` bump-ds-version` workflow ([#8957](https://github.com/pagopa/io-app/pull/8957))

### Chores

- [[IOPLT-2327](https://pagopa.atlassian.net/browse/IOPLT-2327)] Restores Ephemeral session behaviour on expo-web-browser usage ([#8955](https://github.com/pagopa/io-app/pull/8955))

### ❤️ Thank You

- Cristiano Tofani
- Damiano Plebani
- DavideOnano @DavideOnano

## 3.45.0-rc.2 (2026-12-01)

### Features

- [[IOCOM-3396](https://pagopa.atlassian.net/browse/IOCOM-3396)] Messages' CSAT survey evolution ([#8914](https://github.com/pagopa/io-app/pull/8914))

### ❤️ Thank You

- Simone Bartolini @s-bartolini

## 3.45.0-rc.1 (2026-11-30)

### Bug Fixes

- **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Bump `io-react-native-integrity` to 1.1.0 to fix invalid StrongBox attestation chain ([#8945](https://github.com/pagopa/io-app/pull/8945))

### Chores

- **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] start CieID WebView in incognito mode ([#8947](https://github.com/pagopa/io-app/pull/8947))

### ❤️ Thank You

- Alessandro Mazzon
- Gianluca Spada

## 3.45.0-rc.0 (2026-11-30)

This was a version bump only for @io-app/main-app to align it with other projects, there were no code changes.

## 3.44.0-rc.11 (2026-11-27)

### Features

- [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] track credential upgrade banner ([#8944](https://github.com/pagopa/io-app/pull/8944))

### Bug Fixes

- [[IOPLT-2322](https://pagopa.atlassian.net/browse/IOPLT-2322)] Android calendar permission visibility ([#8946](https://github.com/pagopa/io-app/pull/8946))

### ❤️ Thank You

- Emanuele Dall'Ara @LeleDallas
- Federico Mastrini @mastro993

## 3.44.0-rc.10 (2026-11-27)

### Features

- [[IEG-3404](https://pagopa.atlassian.net/browse/IEG-3404)] Add inline searchbar to CGN discovery ([#8904](https://github.com/pagopa/io-app/pull/8904))

### ❤️ Thank You

- Angelo Sanfilippo

## 3.44.0-rc.9 (2026-11-26)

### Features

- **IT-Wallet:** [[SIW-5563](https://pagopa.atlassian.net/browse/SIW-5563)] Move add document banner to top of wallet ([#8927](https://github.com/pagopa/io-app/pull/8927))
- **IT-Wallet:** [[SIW-5565](https://pagopa.atlassian.net/browse/SIW-5565)] Add "Aggiungi" CTA to wallet documents header ([#8934](https://github.com/pagopa/io-app/pull/8934))
- **IT-Wallet:** [[SIW-5566](https://pagopa.atlassian.net/browse/SIW-5566)] guide users to upgrade their documents ([#8936](https://github.com/pagopa/io-app/pull/8936))
- **IT-Wallet:** [[SIW-5562](https://pagopa.atlassian.net/browse/SIW-5562)] Add tooltip for PID expiration date ([#8929](https://github.com/pagopa/io-app/pull/8929))
- **IT-WalleT:** [[SIW-5559](https://pagopa.atlassian.net/browse/SIW-5559)] track CieID native error message in Mixpanel ([#8931](https://github.com/pagopa/io-app/pull/8931))
- [[IOPLT-2316](https://pagopa.atlassian.net/browse/IOPLT-2316)] Keep guided tour tooltip in light mode ([#8932](https://github.com/pagopa/io-app/pull/8932))

### Bug Fixes

- [[IOCOM-3415](https://pagopa.atlassian.net/browse/IOCOM-3415)] messages list fastLogin softlock ([#8938](https://github.com/pagopa/io-app/pull/8938))
- **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Open L3 onboarding from wallet ready banner ([#8926](https://github.com/pagopa/io-app/pull/8926))

### Chores

- Update translations from Lokalise ([#8939](https://github.com/pagopa/io-app/pull/8939))
- **IT-Wallet:** [[SIW-5556](https://pagopa.atlassian.net/browse/SIW-5556)] Track new user discovery screen on empty state ([#8923](https://github.com/pagopa/io-app/pull/8923))

### ❤️ Thank You

- Alessandro Mazzon
- Damiano Plebani
- DavideOnano @DavideOnano
- Federico Mastrini @mastro993
- Martino Cesari Tomba @forrest57
- MonicaRungi-EY

## 3.44.0-rc.8 (2026-11-25)

### Features

- [[IOPLT-2315](https://pagopa.atlassian.net/browse/IOPLT-2315)] Increase guided tour overlay contrast ([#8928](https://github.com/pagopa/io-app/pull/8928))
- **IT-Wallet:** [[SIW-2557](https://pagopa.atlassian.net/browse/SIW-2557)] Add XState inspector support ([#8558](https://github.com/pagopa/io-app/pull/8558))

### Bug Fixes

- **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] display all EuropeanDisabilityCard claims in skeuomorphic card ([#8922](https://github.com/pagopa/io-app/pull/8922))
- **IT-Wallet:** [[SIW-5557](https://pagopa.atlassian.net/browse/SIW-5557)] Fix "Scopri di più" link in proximity verification banner ([#8920](https://github.com/pagopa/io-app/pull/8920))

### Chores

- release 3.43.1-rc.0 ([83f4d60b7](https://github.com/pagopa/io-app/commit/83f4d60b7))
- Update translations from Lokalise ([#8918](https://github.com/pagopa/io-app/pull/8918))

### ❤️ Thank You

- Alessandro Mazzon
- Damiano Plebani
- Emanuele Dall'Ara @LeleDallas
- Federico Mastrini @mastro993
- Gianluca Spada
- MonicaRungi-EY

## 3.43.1-rc.0 (2026-11-25)

### Bug Fixes

- **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] display all EuropeanDisabilityCard claims in skeuomorphic card ([#8922](https://github.com/pagopa/io-app/pull/8922))
- **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] serialize CieID WebView errors in ITW_ID_REQUEST_FAILURE ([#8913](https://github.com/pagopa/io-app/pull/8913))
- [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Show IT-Wallet upgrade banner in inbox ([#8909](https://github.com/pagopa/io-app/pull/8909))

### Chores

- align Android versionCode for hotfix ([9392f8f6e](https://github.com/pagopa/io-app/commit/9392f8f6e))
- Update translations from Lokalise ([#8918](https://github.com/pagopa/io-app/pull/8918))

### ❤️ Thank You

- Alessandro Mazzon
- Emanuele Dall'Ara @LeleDallas
- Federico Mastrini @mastro993
- Gianluca Spada

## 3.44.0-rc.7 (2026-11-24)

### Features

- **IT-Wallet:** [[SIW-4415](https://pagopa.atlassian.net/browse/SIW-4415)] Reversed field and label Trust RP ([#8899](https://github.com/pagopa/io-app/pull/8899))

### Bug Fixes

- **IT-Wallet:** [[SIW-4909](https://pagopa.atlassian.net/browse/SIW-4909)] Show IT-Wallet copy after PID reissuance ([#8911](https://github.com/pagopa/io-app/pull/8911))
- **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] serialize CieID WebView errors in ITW_ID_REQUEST_FAILURE ([#8913](https://github.com/pagopa/io-app/pull/8913))
- [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Show IT-Wallet upgrade banner in inbox ([#8909](https://github.com/pagopa/io-app/pull/8909))

### Chores

- [[IOPLT-2309](https://pagopa.atlassian.net/browse/IOPLT-2309)] Bump `knip` to `6.48.0` ([#8917](https://github.com/pagopa/io-app/pull/8917))

### ❤️ Thank You

- Alessandro Mazzon
- Damiano Plebani
- Federico Mastrini @mastro993
- MonicaRungi-EY
- Riccardo Sacco @riccardosacco99

## 3.44.0-rc.6 (2026-11-23)

### Bug Fixes

- **IT-Wallet:** [[SIW-5474](https://pagopa.atlassian.net/browse/SIW-5474)] Track intro events in credential offer ([#8891](https://github.com/pagopa/io-app/pull/8891))

### Chores

- [[IOCOM-3410](https://pagopa.atlassian.net/browse/IOCOM-3410)] removal of SEND feature flag ([#8912](https://github.com/pagopa/io-app/pull/8912))

### ❤️ Thank You

- Martino Cesari Tomba @forrest57
- MonicaRungi-EY

## 3.44.0-rc.5 (2026-11-20)

### Chores

- release 3.43.0-rc.13 ([353589e67](https://github.com/pagopa/io-app/commit/353589e67))

### ❤️ Thank You

- Alessandro Mazzon

## 3.43.0-rc.13 (2026-11-20)

### Bug Fixes

- [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] `react-native-screens` patch ([#8905](https://github.com/pagopa/io-app/pull/8905))

### Chores

- bump versionCode to 100155333 for hotfix release ([a0b1e332e](https://github.com/pagopa/io-app/commit/a0b1e332e))

### ❤️ Thank You

- Alessandro Mazzon
- Emanuele Dall'Ara @LeleDallas

## 3.44.0-rc.4 (2026-11-19)

### Bug Fixes

- [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] `react-native-screens` patch ([#8905](https://github.com/pagopa/io-app/pull/8905))

### Chores

- release 3.42.3-rc.0 ([#8906](https://github.com/pagopa/io-app/pull/8906))

### ❤️ Thank You

- Alessandro Mazzon
- Emanuele Dall'Ara @LeleDallas

## 3.42.3-rc.0 (2026-11-19)

### Bug Fixes

- update versionCode to 100155331 for release 3.42.2.0 ([c42396e56](https://github.com/pagopa/io-app/commit/c42396e56))
- [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] `react-native-screens` patch ([#8905](https://github.com/pagopa/io-app/pull/8905))

### ❤️ Thank You

- Alessandro Mazzon
- Emanuele Dall'Ara @LeleDallas

## 3.44.0-rc.3 (2026-11-18)

### Chores

- [[IOPLT-2300](https://pagopa.atlassian.net/browse/IOPLT-2300)] Enforce the `no-hardcoded-colors` lint rule ([#8894](https://github.com/pagopa/io-app/pull/8894))

### ❤️ Thank You

- Damiano Plebani

## 3.44.0-rc.2 (2026-11-17)

### Features

- [[IOCOM-3154](https://pagopa.atlassian.net/browse/IOCOM-3154)] messages section tab navigation de-anchor ([#8629](https://github.com/pagopa/io-app/pull/8629))

### Bug Fixes

- **IT-Wallet:** [[SIW-5422](https://pagopa.atlassian.net/browse/SIW-5422)] Close proximity flow on Android back ([#8869](https://github.com/pagopa/io-app/pull/8869))
- [[IOPLT-2283](https://pagopa.atlassian.net/browse/IOPLT-2283)] Universal link redirect ([#8884](https://github.com/pagopa/io-app/pull/8884))

### Chores

- **release:** 3.43.0-rc.12 ([b65a21a06](https://github.com/pagopa/io-app/commit/b65a21a06))

### ❤️ Thank You

- Alessandro Dell'Oste @adelloste
- Alessandro Mazzon
- Emanuele Dall'Ara @LeleDallas
- Martino Cesari Tomba @forrest57
- MonicaRungi-EY

## 3.44.0-rc.1 (2026-11-16)

### Chores

- [[IOPLT-2196](https://pagopa.atlassian.net/browse/IOPLT-2196)] Add missing `a11y` to `NumberPad` component ([#8764](https://github.com/pagopa/io-app/pull/8764))
- [[IOPID-4272](https://pagopa.atlassian.net/browse/IOPID-4272)] Upgrade `react-native-webview` to `14.0.1` ([#8773](https://github.com/pagopa/io-app/pull/8773))
- [[IOPLT-2153](https://pagopa.atlassian.net/browse/IOPLT-2153)] Reintroduce migration of `@pagopa/io-react-native-http-client` to `@io-app/expo-http-client` ([#8880](https://github.com/pagopa/io-app/pull/8880))

### ❤️ Thank You

- Alessandro Dell'Oste @adelloste
- Andrea
- Emanuele Dall'Ara @LeleDallas
- Martino Cesari Tomba @forrest57

## 3.44.0-rc.0 (2026-11-13)

This was a version bump only for @io-app/main-app to align it with other projects, there were no code changes.

## 3.43.0-rc.12 (2026-11-17)

### Bug Fixes

- [[IOPLT-2283](https://pagopa.atlassian.net/browse/IOPLT-2283)] Universal link redirect ([#8884](https://github.com/pagopa/io-app/pull/8884))

### Chores

- align Android versionCode for hotfix ([d51f0808f](https://github.com/pagopa/io-app/commit/d51f0808f))

### ❤️ Thank You

- Alessandro Mazzon
- Emanuele Dall'Ara @LeleDallas

## 3.43.0-rc.11 (2026-11-13)

### Features

- [[IEG-3311](https://pagopa.atlassian.net/browse/IEG-3311)] Add CGN featured opportunities ([#8866](https://github.com/pagopa/io-app/pull/8866))
- **IT-Wallet:** [[SIW-5404](https://pagopa.atlassian.net/browse/SIW-5404)] Add verified image handling and logo integration for credentials AS ([#8806](https://github.com/pagopa/io-app/pull/8806))
- **IT-Wallet:** [[SIW-5498](https://pagopa.atlassian.net/browse/SIW-5498)] Track IT-Wallet activation engagement ([#8871](https://github.com/pagopa/io-app/pull/8871))

### Bug Fixes

- **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] correct IT-Wallet credential colors ([#8881](https://github.com/pagopa/io-app/pull/8881))
- **IT-Wallet:** [[SIW-5469](https://pagopa.atlassian.net/browse/SIW-5469)] resolve Android BLE error code 2 ([#8878](https://github.com/pagopa/io-app/pull/8878))

### Chores

- [[IEL-912](https://pagopa.atlassian.net/browse/IEL-912)] Added FCI_SIGN_ALL_BOTTOMSHEET event tracking ([#8851](https://github.com/pagopa/io-app/pull/8851))
- [[IEL-972](https://pagopa.atlassian.net/browse/IEL-972)] Added no-cache and no-store on FCI polling request ([#8846](https://github.com/pagopa/io-app/pull/8846))
- Update translations from Lokalise ([#8882](https://github.com/pagopa/io-app/pull/8882))
- [[IEL-927](https://pagopa.atlassian.net/browse/IEL-927)] Added CTA label to IDPay onboarding "beforeContinue" notice ([#8865](https://github.com/pagopa/io-app/pull/8865))
- [[IOPLT-2153](https://pagopa.atlassian.net/browse/IOPLT-2153)] Migrate `@pagopa/io-react-native-http-client` to `@io-app/expo-http-client` ([#8849](https://github.com/pagopa/io-app/pull/8849))

### ❤️ Thank You

- Alessandro Dell'Oste @adelloste
- Angelo Sanfilippo
- Cristiano Tofani
- DavideOnano @DavideOnano
- Fabio Bombardi @shadowsheep1
- Federico Mastrini @mastro993
- Pawel @soixdev91
- Riccardo Sacco @riccardosacco99

## 3.43.0-rc.10 (2026-11-12)

### Features

- [[SIW-5483](https://pagopa.atlassian.net/browse/SIW-5483)] Add IT-Wallet What's New login engagement screen ([#8867](https://github.com/pagopa/io-app/pull/8867))

### Bug Fixes

- [[IOAS-163](https://pagopa.atlassian.net/browse/IOAS-163)] message calendar reminder fix ([#8747](https://github.com/pagopa/io-app/pull/8747))
- [[IOCOM-3384](https://pagopa.atlassian.net/browse/IOCOM-3384)] expo-notifications missing sound ([#8835](https://github.com/pagopa/io-app/pull/8835))
- [[IOPLT-2246](https://pagopa.atlassian.net/browse/IOPLT-2246)] Android haptic feedback status checker ([#8823](https://github.com/pagopa/io-app/pull/8823))
- **IT-Wallet:** [[SIW-5435](https://pagopa.atlassian.net/browse/SIW-5435)] Discovery banner and eID lifecycle alert visibility and copy ([#8837](https://github.com/pagopa/io-app/pull/8837))
- **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] keep proximity transport open for termination ([#8870](https://github.com/pagopa/io-app/pull/8870))

### Chores

- [[IOPLT-2193](https://pagopa.atlassian.net/browse/IOPLT-2193)] Adjust switch access order for `ListItem` component ([#8757](https://github.com/pagopa/io-app/pull/8757))
- [[IOPLT-2213](https://pagopa.atlassian.net/browse/IOPLT-2213)] Improve `Banner` component a11y ([#8800](https://github.com/pagopa/io-app/pull/8800))
- **IT-Wallet:** [[SIW-5384](https://pagopa.atlassian.net/browse/SIW-5384)] Use SDK flag for credential offer support ([#8857](https://github.com/pagopa/io-app/pull/8857))
- **IT-Wallet:** [[SIW-5366](https://pagopa.atlassian.net/browse/SIW-5366)] Track credential status update failures for analytics purposes ([#8873](https://github.com/pagopa/io-app/pull/8873))

### ❤️ Thank You

- Alessandro Dell'Oste @adelloste
- DavideOnano @DavideOnano
- Emanuele Dall'Ara @LeleDallas
- Federico Mastrini @mastro993
- Gianluca Spada
- Martino Cesari Tomba @forrest57
- MonicaRungi-EY

## 3.43.0-rc.9 (2026-11-11)

### Bug Fixes

- [[IOPLT-2268](https://pagopa.atlassian.net/browse/IOPLT-2268)] Fix components with missing dark mode support ([#8856](https://github.com/pagopa/io-app/pull/8856))
- **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Keep tour guide state after logout ([#8862](https://github.com/pagopa/io-app/pull/8862))

### Chores

- **IT-Wallet:** [[SIW-5349](https://pagopa.atlassian.net/browse/SIW-5349)] Enhance Privacy web component accessibility ([#8855](https://github.com/pagopa/io-app/pull/8855))

### ❤️ Thank You

- Damiano Plebani
- DavideOnano @DavideOnano
- Federico Mastrini @mastro993

## 3.43.0-rc.8 (2026-11-10)

### Features

- **IT-Wallet:** [[SIW-5464](https://pagopa.atlassian.net/browse/SIW-5464)] Remote FF for CED opportunities ([#8838](https://github.com/pagopa/io-app/pull/8838))

### Bug Fixes

- **IT-Wallet:** [[SIW-3834](https://pagopa.atlassian.net/browse/SIW-3834),[SIW-3818](https://pagopa.atlassian.net/browse/SIW-3818)] Enhance keyboard accessibility for privacy link in credential trust issuer screen ([#8847](https://github.com/pagopa/io-app/pull/8847))
- [[IEL-740](https://pagopa.atlassian.net/browse/IEL-740)] Correct iOS bottom sheet keyboard focus order ([#8824](https://github.com/pagopa/io-app/pull/8824))

### ❤️ Thank You

- DavideOnano @DavideOnano
- Emanuele Dall'Ara @LeleDallas
- Fabio Bombardi @shadowsheep1
- Martino Cesari Tomba @forrest57
- Riccardo Sacco @riccardosacco99

## 3.43.0-rc.7 (2026-11-09)

### Bug Fixes

- **IT-Wallet:** [[SIW-5353](https://pagopa.atlassian.net/browse/SIW-5353)] Announce wallet headers before cards ([#8843](https://github.com/pagopa/io-app/pull/8843))

### Chores

- **release:** 3.42.2-rc.0 ([#8858](https://github.com/pagopa/io-app/pull/8858))

### ❤️ Thank You

- Alessandro Dell'Oste @adelloste
- MonicaRungi-EY

## 3.42.2-rc.0 (2026-11-09)

### Chores

- [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Avoid startup crash when device ID lookup fails ([#8854](https://github.com/pagopa/io-app/pull/8854))

### ❤️ Thank You

- Alessandro Dell'Oste @adelloste

## 3.43.0-rc.6 (2026-11-06)

### Bug Fixes

- **IT-Wallet:** [[SIW-5304](https://pagopa.atlassian.net/browse/SIW-5304)] Remove "expiring" label from non IT-Wallet documents ([#8783](https://github.com/pagopa/io-app/pull/8783))
- [[IEG-3321](https://pagopa.atlassian.net/browse/IEG-3321)] Omit CGN banner calls based on FF ([#8848](https://github.com/pagopa/io-app/pull/8848))
- **IT-Wallet:** [[SIW-5186](https://pagopa.atlassian.net/browse/SIW-5186)] Back from DocIO fallback landing to mode selection ([#8709](https://github.com/pagopa/io-app/pull/8709))

### Chores

- **release:** 3.42.1-rc.0 ([#8850](https://github.com/pagopa/io-app/pull/8850))
- [[IOPLT-2266](https://pagopa.atlassian.net/browse/IOPLT-2266)] Bump `oxfmt` to `0.76` ([#8845](https://github.com/pagopa/io-app/pull/8845))
- [[IOPLT-2109](https://pagopa.atlassian.net/browse/IOPLT-2109)] Update dev server `supertest` dependency ([#8641](https://github.com/pagopa/io-app/pull/8641))

### ❤️ Thank You

- Damiano Plebani
- Emanuele Dall'Ara @LeleDallas
- Federico Mastrini @mastro993
- MonicaRungi-EY
- Riccardo Sacco @riccardosacco99

## 3.42.1-rc.0 (2026-11-06)

### Bug Fixes

- [[IEG-3321](https://pagopa.atlassian.net/browse/IEG-3321)] Omit CGN banner calls based on FF ([#8848](https://github.com/pagopa/io-app/pull/8848))

### ❤️ Thank You

- Emanuele Dall'Ara @LeleDallas

## 3.43.0-rc.5 (2026-11-05)

### Bug Fixes

- **IT-Wallet:** [[SIW-5130](https://pagopa.atlassian.net/browse/SIW-5130)] Fix intro credentials empty values ([#8688](https://github.com/pagopa/io-app/pull/8688))
- [[IOPLT-2060](https://pagopa.atlassian.net/browse/IOPLT-2060)] Restore `topic` value based on guards in store review context ([#8560](https://github.com/pagopa/io-app/pull/8560))
- **IT-Wallet:** [[SIW-5431](https://pagopa.atlassian.net/browse/SIW-5431),[SIW-5225](https://pagopa.atlassian.net/browse/SIW-5225)] fix mdoc remote presentation, proximity ios termination and bump deps ([#8834](https://github.com/pagopa/io-app/pull/8834))

### ❤️ Thank You

- Alessandro Mazzon
- Cristiano Tofani
- DavideOnano @DavideOnano
- Emanuele Dall'Ara @LeleDallas

## 3.43.0-rc.4 (2026-11-04)

### Bug Fixes

- [[IOPLT-2222](https://pagopa.atlassian.net/browse/IOPLT-2222)] Avoid `IT-Wallet` text break across lines ([#8820](https://github.com/pagopa/io-app/pull/8820))

### Chores

- [[IOPLT-2256](https://pagopa.atlassian.net/browse/IOPLT-2256)] Bump `@faker-js/faker` to `10.x` ([#8832](https://github.com/pagopa/io-app/pull/8832))

### ❤️ Thank You

- Damiano Plebani

## 3.43.0-rc.3 (2026-11-03)

### Bug Fixes

- **IT-Wallet:** [[SIW-5430](https://pagopa.atlassian.net/browse/SIW-5430)] Show detail title in nested claims sheet ([#8831](https://github.com/pagopa/io-app/pull/8831))
- [[IOPLT-2250](https://pagopa.atlassian.net/browse/IOPLT-2250)] Add dark mode support to ITW issuance intro card ([#8830](https://github.com/pagopa/io-app/pull/8830))

### ❤️ Thank You

- Damiano Plebani
- Federico Mastrini @mastro993

## 3.43.0-rc.2 (2026-11-02)

### Features

- [[IOPLT-1655](https://pagopa.atlassian.net/browse/IOPLT-1655)] Add native bottom sheet components via `react-native-screens` ([#7902](https://github.com/pagopa/io-app/pull/7902))
- **IT-Wallet:** [[SIW-5383](https://pagopa.atlassian.net/browse/SIW-5383)] Add tracking to wallet ready banner ([#8814](https://github.com/pagopa/io-app/pull/8814))

### Bug Fixes

- [[IOPLT-2115](https://pagopa.atlassian.net/browse/IOPLT-2115)] Skip PR title checks for Renovate PRs ([#8654](https://github.com/pagopa/io-app/pull/8654))

### Chores

- [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Remove unused postinstall scripts ([#8450](https://github.com/pagopa/io-app/pull/8450))

### ❤️ Thank You

- Damiano Plebani
- Emanuele Dall'Ara @LeleDallas
- LazyAfternoons @LazyAfternoons
- Riccardo Sacco @riccardosacco99

## 3.43.0-rc.1 (2026-10-30)

### Chores

- [[IEL-880](https://pagopa.atlassian.net/browse/IEL-880)] EMAIL_EDITING MP event now tracks FCI flow ([#8771](https://github.com/pagopa/io-app/pull/8771))

### ❤️ Thank You

- Pawel @soixdev91

## 3.43.0-rc.0 (2026-10-28)

This was a version bump only for @io-app/main-app to align it with other projects, there were no code changes.

## 3.42.0-rc.11 (2026-10-28)

### Features

- **IT-Wallet:** [[SIW-5207](https://pagopa.atlassian.net/browse/SIW-5207)] CED opportunities ([#8707](https://github.com/pagopa/io-app/pull/8707))

### ❤️ Thank You

- Emilio Di Mari
- Riccardo Sacco

## 3.42.0-rc.10 (2026-10-28)

### Bug Fixes

- [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Solves configuration to install cie SDK on prod environment ([#8807](https://github.com/pagopa/io-app/pull/8807))

### Chores

- Update translations from Lokalise ([#8811](https://github.com/pagopa/io-app/pull/8811))
- **IT-Wallet:** [[SIW-5438](https://pagopa.atlassian.net/browse/SIW-5438)] Bump `io-react-native-wallet` to 3.8.4 ([#8808](https://github.com/pagopa/io-app/pull/8808))

### ❤️ Thank You

- Cristiano Tofani
- Gianluca Spada

## 3.42.0-rc.9 (2026-10-27)

### Features

- [[SIW-5434](https://pagopa.atlassian.net/browse/SIW-5434)] Add local feature flag for proximity NFC ([#8799](https://github.com/pagopa/io-app/pull/8799))

### Bug Fixes

- **IT-Wallet:** [[SIW-2632](https://pagopa.atlassian.net/browse/SIW-2632)] remove link rule from ITW settings ([#8803](https://github.com/pagopa/io-app/pull/8803))
- **IT-Wallet:** [[SIW-5381](https://pagopa.atlassian.net/browse/SIW-5381)] recreate wallet instance after abandoned Documenti su IO ([#8770](https://github.com/pagopa/io-app/pull/8770))
- **IT-Wallet:** [[SIW-5387](https://pagopa.atlassian.net/browse/SIW-5387)] Apply cached status lists validity offline ([#8755](https://github.com/pagopa/io-app/pull/8755))

### Chores

- **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Replace discovery screen pictograms ([#8804](https://github.com/pagopa/io-app/pull/8804))

### ❤️ Thank You

- Federico Mastrini @mastro993

## 3.42.0-rc.8 (2026-10-26)

### Features

- **IT-Wallet:** [[SIW-5293](https://pagopa.atlassian.net/browse/SIW-5293)] Implement PID invalid status UI ([#8754](https://github.com/pagopa/io-app/pull/8754))

### Bug Fixes

- [[IOCOM-3383](https://pagopa.atlassian.net/browse/IOCOM-3383)] app crash while showing SEND preconditions bottomSheet ([#8796](https://github.com/pagopa/io-app/pull/8796))

### Chores

- [[IEL-908](https://pagopa.atlassian.net/browse/IEL-908)] added FCI flow value to APP_UPDATE_REQUESTED MP event ([#8772](https://github.com/pagopa/io-app/pull/8772))

### ❤️ Thank You

- Federico Mastrini @mastro993
- Martino Cesari Tomba @forrest57
- Pawel @soixdev91

# Changelog

All notable changes to this project will be documented in this file. This changelog is generated with Nx Release from Conventional Commits.

## [3.42.0-rc.7](https://github.com/pagopa/io-app/compare/3.42.0-rc.6...3.42.0-rc.7) (2026-10-23)

### Features

* [[IOPID-4283](https://pagopa.atlassian.net/browse/IOPID-4283)] Put OI CIE cookies cleanup on Android behind a flag ([#8793](https://github.com/pagopa/io-app/issues/8793)) ([6c5986d](https://github.com/pagopa/io-app/commit/6c5986daa48d77b2ceb8fba89c778916713bdfc6)), references [#8787](https://github.com/pagopa/io-app/issues/8787) [#8787](https://github.com/pagopa/io-app/issues/8787)
* [[IOPLT-2207](https://pagopa.atlassian.net/browse/IOPLT-2207)] Make Expo CLI default tool to build and run the app ([#8782](https://github.com/pagopa/io-app/issues/8782)) ([4349e2b](https://github.com/pagopa/io-app/commit/4349e2b516407d5d6898a22ffefb07f0f9ce668f))

### Bug Fixes

* [[IOPID-4270](https://pagopa.atlassian.net/browse/IOPID-4270)] Open One Identity SPID/CieID login in incognito ([#8790](https://github.com/pagopa/io-app/issues/8790)) ([57316f6](https://github.com/pagopa/io-app/commit/57316f61937633748073e7e8f72057dbd6095eef))
* [[IOPID-4281](https://pagopa.atlassian.net/browse/IOPID-4281)] Return acr_values from dev server /reserve ([#8791](https://github.com/pagopa/io-app/issues/8791)) ([1bdacb3](https://github.com/pagopa/io-app/commit/1bdacb358d57214e2113f12b14fd869786d65a32)), references [#8729](https://github.com/pagopa/io-app/issues/8729)
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Expo `Android` script ([#8794](https://github.com/pagopa/io-app/issues/8794)) ([b862671](https://github.com/pagopa/io-app/commit/b86267152410f4659c76c5373e333f14d7a014af))
* [[IOPLT-2209](https://pagopa.atlassian.net/browse/IOPLT-2209)] Adjust `Animated.View` interaction behavior ([#8786](https://github.com/pagopa/io-app/issues/8786)) ([b25d50e](https://github.com/pagopa/io-app/commit/b25d50ef1cd8cc489f4870271673b7dff094a34d))

### Chores

* [[IOPLT-2194](https://pagopa.atlassian.net/browse/IOPLT-2194)] Add missing `a11y` role for pin components ([#8758](https://github.com/pagopa/io-app/issues/8758)) ([13902de](https://github.com/pagopa/io-app/commit/13902de9ed8592a971868e876b5e57c4042b7853))
* [[SIW-3784](https://pagopa.atlassian.net/browse/SIW-3784)] Improve accessibility for BottomSheet component ([#8549](https://github.com/pagopa/io-app/issues/8549)) ([7ac27d8](https://github.com/pagopa/io-app/commit/7ac27d8be3ec99e0737b72bda2fe2468bc29b003))
## [3.42.0-rc.6](https://github.com/pagopa/io-app/compare/3.42.0-rc.5...3.42.0-rc.6) (2026-10-22)

### Bug Fixes

* [[ENGQATM-1004](https://pagopa.atlassian.net/browse/ENGQATM-1004)] Update error message in `OneIdentityCieAuthenticationWebView` ([#8779](https://github.com/pagopa/io-app/issues/8779)) ([24fc974](https://github.com/pagopa/io-app/commit/24fc9745bdf45e1784c29e381c8b5f3c02a0abed))
* [[IOPID-4277](https://pagopa.atlassian.net/browse/IOPID-4277)] Allow another user to log in after logout ([#8776](https://github.com/pagopa/io-app/issues/8776)) ([929d70f](https://github.com/pagopa/io-app/commit/929d70f35ee544d9b12a5ccba92e75cc83009c8f))
* [[IOPID-4279](https://pagopa.atlassian.net/browse/IOPID-4279)] Clear session cookies at OI CIE login on Android ([#8787](https://github.com/pagopa/io-app/issues/8787)) ([70b4fec](https://github.com/pagopa/io-app/commit/70b4fec98eb40fcd93b703496980dd1d6a3f025b)), references [#4755](https://github.com/pagopa/io-app/issues/4755)
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Missing generate script in ` update lokalise` workflow ([#8778](https://github.com/pagopa/io-app/issues/8778)) ([2e055ac](https://github.com/pagopa/io-app/commit/2e055ace6c500480004901e17dacf07e6c4e3d1f))

### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Add `synchronize` to `update-lokalise-snapshots` ([#8780](https://github.com/pagopa/io-app/issues/8780)) ([977da4e](https://github.com/pagopa/io-app/commit/977da4e0d6ab1cb32647cef8f83789c04dfa8ae0))
* [[IOPLT-2197](https://pagopa.atlassian.net/browse/IOPLT-2197)] Add missing `a11y` for `ListItem` with security label ([#8765](https://github.com/pagopa/io-app/issues/8765)) ([67765d2](https://github.com/pagopa/io-app/commit/67765d241be43024ed5cefd330a46c90707bbe40))
* **IT-Wallet:** [[SIW-5367](https://pagopa.atlassian.net/browse/SIW-5367)] Enhance accessibility controls and improve playback overlay for GIFs ([#8775](https://github.com/pagopa/io-app/issues/8775)) ([4ba62cb](https://github.com/pagopa/io-app/commit/4ba62cb3bef80ef2c76b1bbcbd800b7c096fe5b0))
* Update translations from Lokalise ([#8785](https://github.com/pagopa/io-app/issues/8785)) ([e4ae7a7](https://github.com/pagopa/io-app/commit/e4ae7a7eec09ccca6966f341d14b437927644a1b))
## [3.42.0-rc.5](https://github.com/pagopa/io-app/compare/3.42.0-rc.4...3.42.0-rc.5) (2026-10-21)

### Features

* **IT-Wallet:** [[SIW-5295](https://pagopa.atlassian.net/browse/SIW-5295)] Remove digital version releaser field ([#8737](https://github.com/pagopa/io-app/issues/8737)) ([60b1f7d](https://github.com/pagopa/io-app/commit/60b1f7d2bc957371c34ea14c8a714c710ff81d0c))
* **IT-Wallet:** [[SIW-5296](https://pagopa.atlassian.net/browse/SIW-5296)] Use the dynamic credentials catalogue ([#8734](https://github.com/pagopa/io-app/issues/8734)) ([e63c5cd](https://github.com/pagopa/io-app/commit/e63c5cd75b55aac0548f63bf5ae416f1fc2db54f))
* **IT-Wallet:** [[SIW-5363](https://pagopa.atlassian.net/browse/SIW-5363)] Differentiate NFC+BLE and NFC+NFC in proximity_flow ([#8763](https://github.com/pagopa/io-app/issues/8763)) ([b15d628](https://github.com/pagopa/io-app/commit/b15d628f6dbc45946b3676d222065fa8ae07d699))

### Bug Fixes

* **IT-Wallet:** [[SIW-5180](https://pagopa.atlassian.net/browse/SIW-5180)] Driver licence flip axis ([#8730](https://github.com/pagopa/io-app/issues/8730)) ([4a37f70](https://github.com/pagopa/io-app/commit/4a37f7061f6191f499bd1f7726450299b7d8a2da))
* **IT-Wallet:** [[SIW-5182](https://pagopa.atlassian.net/browse/SIW-5182)] Copy date, fiscal code and list claims ([#8724](https://github.com/pagopa/io-app/issues/8724)) ([383a3db](https://github.com/pagopa/io-app/commit/383a3db743c52d5d53d9ed50f4ec4725645a7950))

### Chores

* **IT-Wallet:** [[SIW-4995](https://pagopa.atlassian.net/browse/SIW-4995)] Handle issuer dynamic error for specific credential types ([#8648](https://github.com/pagopa/io-app/issues/8648)) ([3e5e831](https://github.com/pagopa/io-app/commit/3e5e831a5ed55583861f0dbaa7ff1735ee579e52))
* **IT-Wallet:** [[SIW-5208](https://pagopa.atlassian.net/browse/SIW-5208)] Add skeuomorphic category A on CED ([#8719](https://github.com/pagopa/io-app/issues/8719)) ([5dd8d21](https://github.com/pagopa/io-app/commit/5dd8d2126175b5be99700d141fd960b4c228810d))
## [3.42.0-rc.4](https://github.com/pagopa/io-app/compare/3.42.0-rc.3...3.42.0-rc.4) (2026-10-20)

### Bug Fixes

* [[IEL-858](https://pagopa.atlassian.net/browse/IEL-858)] reset pagoPa session token on email change ([#8752](https://github.com/pagopa/io-app/issues/8752)) ([31a1e0f](https://github.com/pagopa/io-app/commit/31a1e0f63a338e9019691ecf59dca5fe5813051b))
* [[SIW-5305](https://pagopa.atlassian.net/browse/SIW-5305)] Match credential detail header color with its card ([#8767](https://github.com/pagopa/io-app/issues/8767)) ([b682481](https://github.com/pagopa/io-app/commit/b6824811934e23316925bc30e4476455dcd95e79))
* **IT-Wallet:** [[SIW-5204](https://pagopa.atlassian.net/browse/SIW-5204)] Resume credential offer after activation ([#8682](https://github.com/pagopa/io-app/issues/8682)) ([2ede8b2](https://github.com/pagopa/io-app/commit/2ede8b2604b2c01bb396c7ac9f4a2ba2d8b1adc2)), references [#8511](https://github.com/pagopa/io-app/issues/8511) [#8511](https://github.com/pagopa/io-app/issues/8511)
* **IT-Wallet:** [[SIW-5278](https://pagopa.atlassian.net/browse/SIW-5278)] open iOS Settings home to enable Bluetooth ([#8762](https://github.com/pagopa/io-app/issues/8762)) ([24608a9](https://github.com/pagopa/io-app/commit/24608a975563f8e9bdfdd67fac498c87d1805fba))

### Chores

* [[IOPLT-1967](https://pagopa.atlassian.net/browse/IOPLT-1967)] Solves accessibility issues on common components ([#8373](https://github.com/pagopa/io-app/issues/8373)) ([d9c2e95](https://github.com/pagopa/io-app/commit/d9c2e953dff4086387d53f6443c707fef6b6610b))
* [[IOPLT-2200](https://pagopa.atlassian.net/browse/IOPLT-2200)] Adjust `accessibilityState` prop for `TabItem`  ([#8768](https://github.com/pagopa/io-app/issues/8768)) ([e35b611](https://github.com/pagopa/io-app/commit/e35b6113350221fc58ef255ad8896b889255c641))
## [3.42.0-rc.3](https://github.com/pagopa/io-app/compare/3.42.0-rc.2...3.42.0-rc.3) (2026-10-19)

### Features

* **wallet:** [[IEG-3229](https://pagopa.atlassian.net/browse/IEG-3229)] wallet status retry banner ([#8732](https://github.com/pagopa/io-app/issues/8732)) ([8ed8fa7](https://github.com/pagopa/io-app/commit/8ed8fa75e2225f99994580c89fd54ab789a9a9f4))

### Chores

* [[IOPLT-1579](https://pagopa.atlassian.net/browse/IOPLT-1579)] Migrate react-native-device-info ([#8733](https://github.com/pagopa/io-app/issues/8733)) ([b6b527b](https://github.com/pagopa/io-app/commit/b6b527baac8ff608dbe742257868d00a39ac7526))
## [3.42.0-rc.2](https://github.com/pagopa/io-app/compare/3.42.0-rc.1...3.42.0-rc.2) (2026-10-17)
## [3.42.0-rc.1](https://github.com/pagopa/io-app/compare/3.42.0-rc.0...3.42.0-rc.1) (2026-10-16)

### Chores

* [[SIW-5365](https://pagopa.atlassian.net/browse/SIW-5365)] remove `handleAuthLevelSanitizationSaga` ([#8756](https://github.com/pagopa/io-app/issues/8756)) ([58e92f4](https://github.com/pagopa/io-app/commit/58e92f481482aa270f04970c60adea54d23e2c79))
## [3.42.0-rc.0](https://github.com/pagopa/io-app/compare/3.41.0-rc.7...3.42.0-rc.0) (2026-10-16)
## [3.41.0-rc.7](https://github.com/pagopa/io-app/compare/3.41.0-rc.6...3.41.0-rc.7) (2026-10-16)

### Features

* [[IOPID-4235](https://pagopa.atlassian.net/browse/IOPID-4235)] Show debug info on CieID error screens ([#8662](https://github.com/pagopa/io-app/issues/8662)) ([bda9da7](https://github.com/pagopa/io-app/commit/bda9da7af50359eb598675f4f6571036e90d5ad2))
* [[IOPID-4265](https://pagopa.atlassian.net/browse/IOPID-4265)] Add `LOGIN_FLOW_IS_OI` super property ([#8753](https://github.com/pagopa/io-app/issues/8753)) ([798c838](https://github.com/pagopa/io-app/commit/798c838abb549ccdf3acc2092f7c6862c238a76e))
* [[SIW-5294](https://pagopa.atlassian.net/browse/SIW-5294)] Add Token Status List check for the PID ([#8745](https://github.com/pagopa/io-app/issues/8745)) ([52d82ae](https://github.com/pagopa/io-app/commit/52d82ae9ac399815f13694230fb84a9ffd716510))

### Bug Fixes

* [[IOPLT-2097](https://pagopa.atlassian.net/browse/IOPLT-2097)] Android `OverScroller` crash ([#8627](https://github.com/pagopa/io-app/issues/8627)) ([f04456b](https://github.com/pagopa/io-app/commit/f04456b4da8383710cab2e804f7563d5588f477c))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Include Authentic Source's `credential_background` to card configuration ([#8742](https://github.com/pagopa/io-app/issues/8742)) ([8e65486](https://github.com/pagopa/io-app/commit/8e65486936ae7d45777b8e387aab2a1dcd4a9872))

### Chores

* **IT-Wallet:** [[SIW-5251](https://pagopa.atlassian.net/browse/SIW-5251)] Enhance proximity start tracking logic ([#8700](https://github.com/pagopa/io-app/issues/8700)) ([c83fb43](https://github.com/pagopa/io-app/commit/c83fb438e223ac6d9aebfd43522f041d7dd988b9))
## [3.41.0-rc.6](https://github.com/pagopa/io-app/compare/3.41.0-rc.5...3.41.0-rc.6) (2026-10-15)

### Features

* [[IOPID-4246](https://pagopa.atlassian.net/browse/IOPID-4246)] Add Mixpanel event for OneIdentity configuration errors ([#8715](https://github.com/pagopa/io-app/issues/8715)) ([5dbcc10](https://github.com/pagopa/io-app/commit/5dbcc10787cdba62f812638936de886d8f4516de))
* [[IOPID-4250](https://pagopa.atlassian.net/browse/IOPID-4250)] Add OneIdentity routes to the dev server ([#8721](https://github.com/pagopa/io-app/issues/8721)) ([a492f6f](https://github.com/pagopa/io-app/commit/a492f6f586792538273a15cef4751012d75ec9b8))
* [[IOPID-4261](https://pagopa.atlassian.net/browse/IOPID-4261)] Preserve developer login config across logout ([#8744](https://github.com/pagopa/io-app/issues/8744)) ([f04a574](https://github.com/pagopa/io-app/commit/f04a574ecd0f691b810f7412dc0feaaec5b9fe56))
* [[IOPID-4262](https://pagopa.atlassian.net/browse/IOPID-4262)] Add session section in Authentication playground ([#8746](https://github.com/pagopa/io-app/issues/8746)) ([a85fc95](https://github.com/pagopa/io-app/commit/a85fc952eb079c10c125c799a993d38a7832b7f6))
* **IT-Wallet:** [[SIW-5229](https://pagopa.atlassian.net/browse/SIW-5229)] Track mandatory L3 upgrade flow for adding credentials ([#8740](https://github.com/pagopa/io-app/issues/8740)) ([f28e1e5](https://github.com/pagopa/io-app/commit/f28e1e5918e6af99c8d96443d760d2659796a322))
* **IT-Wallet:** [[SIW-5299](https://pagopa.atlassian.net/browse/SIW-5299)] Show wallet status in Zendesk consents ([#8748](https://github.com/pagopa/io-app/issues/8748)) ([6e97934](https://github.com/pagopa/io-app/commit/6e97934007255bbe4736611b1cd92406563006c0))

### Bug Fixes

* [[IOPID-4264](https://pagopa.atlassian.net/browse/IOPID-4264)] Ignore aborted reserve request in OneIdentity login ([#8751](https://github.com/pagopa/io-app/issues/8751)) ([bd48147](https://github.com/pagopa/io-app/commit/bd4814717082b0b38a1dd6f9126a7bc2f34041bc))
* [[IOPLT-2187](https://pagopa.atlassian.net/browse/IOPLT-2187)] `IOButton` border radius when `link` type ([#8743](https://github.com/pagopa/io-app/issues/8743)) ([f4a032c](https://github.com/pagopa/io-app/commit/f4a032ce2e32d41cd0d07c1260d01ee1e9507150))
* **IT-Wallet:** [[SIW-5260](https://pagopa.atlassian.net/browse/SIW-5260)] Show credential names from the catalogue ([#8738](https://github.com/pagopa/io-app/issues/8738)) ([c9b0d67](https://github.com/pagopa/io-app/commit/c9b0d67c76dff8fdfc50ebac65c9d7af3285e818))

### Chores

* [[IEL-855](https://pagopa.atlassian.net/browse/IEL-855),[IEL-873](https://pagopa.atlassian.net/browse/IEL-873)] IDPay initiative bottomsheet update ([#8722](https://github.com/pagopa/io-app/issues/8722)) ([6eb0d55](https://github.com/pagopa/io-app/commit/6eb0d551cd436784f64e19b4ccaff558ac07992f))
* [[IEL-874](https://pagopa.atlassian.net/browse/IEL-874)] added IDPAY_DETAIL_TIMELINE_ERROR event tracking ([#8713](https://github.com/pagopa/io-app/issues/8713)) ([26b03f8](https://github.com/pagopa/io-app/commit/26b03f82d7ec92e1527cda8b0dce170acb9c7ad3))
* **deps:** [[IOPLT-2111](https://pagopa.atlassian.net/browse/IOPLT-2111)] Update dev server `uuid` dependency ([#8644](https://github.com/pagopa/io-app/issues/8644)) ([22b9530](https://github.com/pagopa/io-app/commit/22b95305080660c59ef21032a6adc52caa8ba75f))
## [3.41.0-rc.5](https://github.com/pagopa/io-app/compare/3.41.0-rc.4...3.41.0-rc.5) (2026-10-14)

### Features

* [[IEL-589](https://pagopa.atlassian.net/browse/IEL-589)] Adaptation to the new PARI APIs ([#8595](https://github.com/pagopa/io-app/issues/8595)) ([ae9acab](https://github.com/pagopa/io-app/commit/ae9acab9a29dbe58dfbb87712788c95e47f11742))
* **IT-Wallet:** [[SIW-4906](https://pagopa.atlassian.net/browse/SIW-4906)] ITW banner CAC link ([#8711](https://github.com/pagopa/io-app/issues/8711)) ([6bdc722](https://github.com/pagopa/io-app/commit/6bdc7227216d63f940e89dbad46f483db5112b07))

### Bug Fixes

* [[IOPID-4253](https://pagopa.atlassian.net/browse/IOPID-4253)] Forward livello3 to CieID only on iOS ([#8735](https://github.com/pagopa/io-app/issues/8735)) ([93c7aec](https://github.com/pagopa/io-app/commit/93c7aec8d45ab482c079d5130f8d40c212edcc70))
* [[IOPID-4258](https://pagopa.atlassian.net/browse/IOPID-4258)] Prevent redirect to Landing during OneId Active Session Login ([#8736](https://github.com/pagopa/io-app/issues/8736)) ([97f1985](https://github.com/pagopa/io-app/commit/97f1985abc889e9426989d0655d85a8a49f6390b))

### Chores

* [[IOCOM-3367](https://pagopa.atlassian.net/browse/IOCOM-3367)] addition of s-bartolini to CODEOWNERS ([#8739](https://github.com/pagopa/io-app/issues/8739)) ([019fe75](https://github.com/pagopa/io-app/commit/019fe75f5784da70217b540907769e3d0d6c0b5a))
## [3.41.0-rc.4](https://github.com/pagopa/io-app/compare/3.41.0-rc.3...3.41.0-rc.4) (2026-10-13)

### Features

* [[IOPID-4240](https://pagopa.atlassian.net/browse/IOPID-4240)] Use `acr_values` from reserve for OneIdentity authorize ([#8729](https://github.com/pagopa/io-app/issues/8729)) ([22d855f](https://github.com/pagopa/io-app/commit/22d855fdee912cf1b310483ed50999b42f2f3cf6))

### Bug Fixes

* [[IOPID-4251](https://pagopa.atlassian.net/browse/IOPID-4251)] Add custom user agent to fix PosteID rapid access ([#8726](https://github.com/pagopa/io-app/issues/8726)) ([ec00a46](https://github.com/pagopa/io-app/commit/ec00a46a54f96d514bc6200c75a69d9114d5f0d8))
* [[IOPLT-2181](https://pagopa.atlassian.net/browse/IOPLT-2181)] Add dark mode support to missing elements ([#8727](https://github.com/pagopa/io-app/issues/8727)) ([19f24f8](https://github.com/pagopa/io-app/commit/19f24f867d25e2a1e72897cc850c7b37478bbee9))

### Chores

* [[IOPLT-2166](https://pagopa.atlassian.net/browse/IOPLT-2166)] Adjust tab bar a11y announce ([#8712](https://github.com/pagopa/io-app/issues/8712)) ([705cf7f](https://github.com/pagopa/io-app/commit/705cf7fd630cf0a32bb42ffcb57802bc8970080b))
* [[IOPLT-2182](https://pagopa.atlassian.net/browse/IOPLT-2182)] Add Device Hub support from CLI ([#8728](https://github.com/pagopa/io-app/issues/8728)) ([9ed16f4](https://github.com/pagopa/io-app/commit/9ed16f402ac901a6ed91428b4dea455fb73a3837))
## [3.41.0-rc.3](https://github.com/pagopa/io-app/compare/3.41.0-rc.2...3.41.0-rc.3) (2026-10-12)

### Bug Fixes

* **IT-Wallet:** [[SIW-5205](https://pagopa.atlassian.net/browse/SIW-5205)] Track failed upgrade credentials as invalid ([#8683](https://github.com/pagopa/io-app/issues/8683)) ([55feda5](https://github.com/pagopa/io-app/commit/55feda5fb9e2a967d9b7cc4a100d2d456fc030c0))
## [3.41.0-rc.2](https://github.com/pagopa/io-app/compare/3.41.0-rc.1...3.41.0-rc.2) (2026-10-09)

### Features

* [[IOCOM-3347](https://pagopa.atlassian.net/browse/IOCOM-3347)] more possible entries in messages' detail contacts bottomSheet  ([#8657](https://github.com/pagopa/io-app/issues/8657)) ([38a9bf0](https://github.com/pagopa/io-app/commit/38a9bf0e774bc9543cc05b57768be75bdd37bb9a))

### Bug Fixes

* [[IOPID-4120](https://pagopa.atlassian.net/browse/IOPID-4120)] Make status and active fields optional in IDP schema ([#8718](https://github.com/pagopa/io-app/issues/8718)) ([11f7b0a](https://github.com/pagopa/io-app/commit/11f7b0a399ef07a88281784b27e3bbe628149ec7))
* **IT-Wallet:** [[SIW-5277](https://pagopa.atlassian.net/browse/SIW-5277)] Restore link for same-device remote presentation ([#8704](https://github.com/pagopa/io-app/issues/8704)) ([8d20640](https://github.com/pagopa/io-app/commit/8d2064025c79ac431d38946d7d88db4d961a8a95))
## [3.41.0-rc.1](https://github.com/pagopa/io-app/compare/3.41.0-rc.0...3.41.0-rc.1) (2026-10-08)

### Bug Fixes

* [[IOPLT-2165](https://pagopa.atlassian.net/browse/IOPLT-2165)] Use default heading color for `Banner` title ([#8710](https://github.com/pagopa/io-app/issues/8710)) ([7a7b061](https://github.com/pagopa/io-app/commit/7a7b0619a6847faece52df4ec4a376f976ebf42b))
## [3.41.0-rc.0](https://github.com/pagopa/io-app/compare/3.40.0-rc.14...3.41.0-rc.0) (2026-10-07)
## [3.40.0-rc.14](https://github.com/pagopa/io-app/compare/3.40.0-rc.13...3.40.0-rc.14) (2026-10-07)

### Features

* **IT-Wallet:** [[SIW-5185](https://pagopa.atlassian.net/browse/SIW-5185)] Improve the L2 fallback wallet experience ([#8675](https://github.com/pagopa/io-app/issues/8675)) ([3d06a61](https://github.com/pagopa/io-app/commit/3d06a6178fcf2fbcaaed2f0f165b4c7879750777))

### Bug Fixes

* **IT-Wallet:** [[SIW-5206](https://pagopa.atlassian.net/browse/SIW-5206)] Display proximity CTA for expired credentials, refine some of the status messages ([#8696](https://github.com/pagopa/io-app/issues/8696)) ([ed47449](https://github.com/pagopa/io-app/commit/ed47449048c0da64bc80c5c4d474f93491c55b3c))

### Chores

* Update translations from Lokalise ([#8702](https://github.com/pagopa/io-app/issues/8702)) ([bca6333](https://github.com/pagopa/io-app/commit/bca633335089ea56744bbdf7b1ac6c4b2e0b18c1))
## [3.40.0-rc.13](https://github.com/pagopa/io-app/compare/3.40.0-rc.12...3.40.0-rc.13) (2026-10-06)

### Features

* [[SIW-5226](https://pagopa.atlassian.net/browse/SIW-5226)] Gate proximity NFC with remote config ([#8689](https://github.com/pagopa/io-app/issues/8689)) ([9195220](https://github.com/pagopa/io-app/commit/91952201eb8a4a457f86b11a19235da1e087a2ba))
* **IT-Wallet:** [[SIW-5132](https://pagopa.atlassian.net/browse/SIW-5132)] Enabled FAQs in multiple pages ([#8691](https://github.com/pagopa/io-app/issues/8691)) ([5945edc](https://github.com/pagopa/io-app/commit/5945edc4b046006d64a21f683fb9b895d1d8b5e2))
* **IT-Wallet:** [[SIW-5228](https://pagopa.atlassian.net/browse/SIW-5228)] Add proximity_flow to proximity KO events ([#8698](https://github.com/pagopa/io-app/issues/8698)) ([a9a34d0](https://github.com/pagopa/io-app/commit/a9a34d0fdfe6278fe78a16a57b7b5abd0d02cb02)), references [#8409](https://github.com/pagopa/io-app/issues/8409)

### Bug Fixes

* [[IEL-893](https://pagopa.atlassian.net/browse/IEL-893)] toFileUri helper used for clearAllFciFiles ([#8690](https://github.com/pagopa/io-app/issues/8690)) ([1feb5b2](https://github.com/pagopa/io-app/commit/1feb5b2a02598aa4e2b3fbf28ae030e1b6033d04))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Adjust wallet ready banner ([#8695](https://github.com/pagopa/io-app/issues/8695)) ([f396750](https://github.com/pagopa/io-app/commit/f396750ce605c2a60c3940ea68990e383ff45a40)), references [/#diff-8d807167839f4d59fd78156571bb8d6bbc425ddf398a23140a5ebda7ff785eddL166](https://github.com/pagopa/io-app/issues/diff-8d807167839f4d59fd78156571bb8d6bbc425ddf398a23140a5ebda7ff785eddL166) [/#diff-8d807167839f4d59fd78156571bb8d6bbc425ddf398a23140a5ebda7ff785eddR183-R184](https://github.com/pagopa/io-app/issues/diff-8d807167839f4d59fd78156571bb8d6bbc425ddf398a23140a5ebda7ff785eddR183-R184)
* **IT-Wallet:** [[SIW-5203](https://pagopa.atlassian.net/browse/SIW-5203)] Track unknown origin as wallet list ([#8680](https://github.com/pagopa/io-app/issues/8680)) ([eacc5c9](https://github.com/pagopa/io-app/commit/eacc5c93e13d2e14ddfd353c23ba6999ff5576e7))
* **IT-Wallet:** [[SIW-5250](https://pagopa.atlassian.net/browse/SIW-5250)] Remove credential property from consent events ([#8699](https://github.com/pagopa/io-app/issues/8699)) ([da50a14](https://github.com/pagopa/io-app/commit/da50a144c9865dd9fc392393dc06650a1c25c285))

### Chores

* [[SIW-5230](https://pagopa.atlassian.net/browse/SIW-5230)] Update io-react-native-iso18013 ([#8692](https://github.com/pagopa/io-app/issues/8692)) ([17dc18f](https://github.com/pagopa/io-app/commit/17dc18f6f50dcc77e305ecba79f65d91dcbae34a))
## [3.40.0-rc.12](https://github.com/pagopa/io-app/compare/3.40.0-rc.11...3.40.0-rc.12) (2026-10-05)

### Features

* [[IOPID-4234](https://pagopa.atlassian.net/browse/IOPID-4234)] Follow OneIdentity CIE redirects natively ([#8658](https://github.com/pagopa/io-app/issues/8658)) ([a8ab9ed](https://github.com/pagopa/io-app/commit/a8ab9eddd0e86f9fad3660bffa1d1e4402a68c32)), references [pagopa/io-services-metadata#1244](https://github.com/pagopa/io-app/issues/1244)

### Bug Fixes

* [[SIW-5210](https://pagopa.atlassian.net/browse/SIW-5210)] Hide proximity CTA in wallet when no presentable credentials are available ([#8687](https://github.com/pagopa/io-app/issues/8687)) ([e794875](https://github.com/pagopa/io-app/commit/e794875c64f9c9c9283f219c0edce0c13d8bcf6b))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Update IPZS privacy and terms handling in credential auth flow ([#8681](https://github.com/pagopa/io-app/issues/8681)) ([0375306](https://github.com/pagopa/io-app/commit/037530633b0957a2cc503ae3a913044df8f9119b))
* **IT-Wallet:** [[SIW-5161](https://pagopa.atlassian.net/browse/SIW-5161)] Block proximity when Bluetooth is disabled ([#8661](https://github.com/pagopa/io-app/issues/8661)) ([7c6e3c6](https://github.com/pagopa/io-app/commit/7c6e3c676860f7f6401ee9a588d44139e5cee231))
* **IT-Wallet:** [[SIW-5188](https://pagopa.atlassian.net/browse/SIW-5188)] Handle denied NFC permissions in contactless proximity verification ([#8673](https://github.com/pagopa/io-app/issues/8673)) ([101ff14](https://github.com/pagopa/io-app/commit/101ff148fbce70953a35e7f54d6dc6f9e97091e8))
* **IT-Wallet:** [[SIW-5202](https://pagopa.atlassian.net/browse/SIW-5202)] Keep credential origin on reissuance ([#8679](https://github.com/pagopa/io-app/issues/8679)) ([a14fb76](https://github.com/pagopa/io-app/commit/a14fb76e8048aea46ddec4079d144f8830c92023))

### Chores

* **IT-Wallet:** [[SIW-5094](https://pagopa.atlassian.net/browse/SIW-5094)] Add credential upgrade modal and alert ([#8649](https://github.com/pagopa/io-app/issues/8649)) ([edb54d7](https://github.com/pagopa/io-app/commit/edb54d779207a5ae41483313dd77d33650e009b7)), references [/#diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R1-R9](https://github.com/pagopa/io-app/issues/diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R1-R9) [/#diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R49-R102](https://github.com/pagopa/io-app/issues/diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R49-R102) [/#diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R114](https://github.com/pagopa/io-app/issues/diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R114) [/#diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R126-R127](https://github.com/pagopa/io-app/issues/diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R126-R127) [/#diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557R238-R253](https://github.com/pagopa/io-app/issues/diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557R238-R253) [/#diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557L268-R304](https://github.com/pagopa/io-app/issues/diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557L268-R304) [/#diff-6d2b997916200f2c70bf7e4c0745e5f2ff3a903735eaa2e00f103d82d1da5178L80-R80](https://github.com/pagopa/io-app/issues/diff-6d2b997916200f2c70bf7e4c0745e5f2ff3a903735eaa2e00f103d82d1da5178L80-R80) [/#diff-6d2b997916200f2c70bf7e4c0745e5f2ff3a903735eaa2e00f103d82d1da5178L185-R185](https://github.com/pagopa/io-app/issues/diff-6d2b997916200f2c70bf7e4c0745e5f2ff3a903735eaa2e00f103d82d1da5178L185-R185) [/#diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557L436-R473](https://github.com/pagopa/io-app/issues/diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557L436-R473) [/#diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557L479-R516](https://github.com/pagopa/io-app/issues/diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557L479-R516) [/#diff-ebdc1555b7ca13b5e574836eb8a029aeb4b78b55cd55cce34ad47a1bd9a0c11fR991-R998](https://github.com/pagopa/io-app/issues/diff-ebdc1555b7ca13b5e574836eb8a029aeb4b78b55cd55cce34ad47a1bd9a0c11fR991-R998) [/#diff-ebdc1555b7ca13b5e574836eb8a029aeb4b78b55cd55cce34ad47a1bd9a0c11fR1846-R1849](https://github.com/pagopa/io-app/issues/diff-ebdc1555b7ca13b5e574836eb8a029aeb4b78b55cd55cce34ad47a1bd9a0c11fR1846-R1849) [/#diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557L1-R13](https://github.com/pagopa/io-app/issues/diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557L1-R13) [/#diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557R23](https://github.com/pagopa/io-app/issues/diff-057ed25b49914a8a87752659a00f864d06852255c155f0aa7f91ca903a59b557R23) [/#diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R1-R9](https://github.com/pagopa/io-app/issues/diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001R1-R9) [/#diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001L35-L41](https://github.com/pagopa/io-app/issues/diff-52edd152bde984cf3fa54ae782e79f50208b30707a1efbb3be864d1ed4ada001L35-L41)
* **IT-Wallet:** [[SIW-5110](https://pagopa.atlassian.net/browse/SIW-5110)] Support legacy config to display the issuer localized messages ([#8676](https://github.com/pagopa/io-app/issues/8676)) ([8c1d35c](https://github.com/pagopa/io-app/commit/8c1d35ca31e73429e61e3b8e8b90c73815065b1d))
## [3.40.0-rc.11](https://github.com/pagopa/io-app/compare/3.40.0-rc.10...3.40.0-rc.11) (2026-10-05)

### Bug Fixes

* [[SIW-4891](https://pagopa.atlassian.net/browse/SIW-4891)] Update IT-Wallet privacy and terms links and flow ([#8634](https://github.com/pagopa/io-app/issues/8634)) ([4a47b59](https://github.com/pagopa/io-app/commit/4a47b59a17d6e36a95f1b0cd2ecebb1b2557342f))

### Chores

* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] Notify publishing workflow failure on Slack ([#8677](https://github.com/pagopa/io-app/issues/8677)) ([e4db3fc](https://github.com/pagopa/io-app/commit/e4db3fc66116b59c7e377de4ba180f7780b58198))
* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] Update permissions for release workflows ([#8678](https://github.com/pagopa/io-app/issues/8678)) ([a57cf97](https://github.com/pagopa/io-app/commit/a57cf976e9272af17567b6fa802d9dfd5585a0b1))
## [3.40.0-rc.10](https://github.com/pagopa/io-app/compare/3.40.0-rc.9...3.40.0-rc.10) (2026-10-02)

### Features

* [[IOPID-4224](https://pagopa.atlassian.net/browse/IOPID-4224)] Show PosteID bottom sheet on OneIdentity login ([#8647](https://github.com/pagopa/io-app/issues/8647)) ([9c08533](https://github.com/pagopa/io-app/commit/9c085334d85eca2741a116c90f06e904eaa29876))
* **IT-Wallet:** [[SIW-5093](https://pagopa.atlassian.net/browse/SIW-5093)] Split Zendesk wallet tickets into IT-Wallet and Documenti su IO ([#8651](https://github.com/pagopa/io-app/issues/8651)) ([c146aad](https://github.com/pagopa/io-app/commit/c146aad098553ae78201a1b14e0cf53f752852b1))

### Bug Fixes

* [[IOPLT-2125](https://pagopa.atlassian.net/browse/IOPLT-2125)] Add missing `a11y` role to Zendesk link ([#8667](https://github.com/pagopa/io-app/issues/8667)) ([760dd6e](https://github.com/pagopa/io-app/commit/760dd6e9898349cc705c8d09cb0a17de0b7d641e))
* **IT-Wallet:** [[SIW-5177](https://pagopa.atlassian.net/browse/SIW-5177)] Hide credential update disclaimer on PID reissuance ([#8672](https://github.com/pagopa/io-app/issues/8672)) ([6b72dad](https://github.com/pagopa/io-app/commit/6b72dadd45f11c500a2c7daab3b1d91599d8acd9))
* **IT-Wallet:** [[SIW-5190](https://pagopa.atlassian.net/browse/SIW-5190)] Hide proximity CTA for the health insurance card ([#8674](https://github.com/pagopa/io-app/issues/8674)) ([9360896](https://github.com/pagopa/io-app/commit/9360896cd09f62dfcd0a47a575427aa3e8b3a241))

### Chores

* **IT-Wallet:** [[SIW-5179](https://pagopa.atlassian.net/browse/SIW-5179)] add wallet ready banner for ITW ([#8671](https://github.com/pagopa/io-app/issues/8671)) ([282d7ef](https://github.com/pagopa/io-app/commit/282d7ef22b918e3cb3be9ca5fca512d9a86dbe79)), references [/#diff-960caea753308e282a940be941517173c1af0256f85313bd6dd926c29f6e0a14L16-R16](https://github.com/pagopa/io-app/issues/diff-960caea753308e282a940be941517173c1af0256f85313bd6dd926c29f6e0a14L16-R16) [/#diff-960caea753308e282a940be941517173c1af0256f85313bd6dd926c29f6e0a14L29-R62](https://github.com/pagopa/io-app/issues/diff-960caea753308e282a940be941517173c1af0256f85313bd6dd926c29f6e0a14L29-R62) [/#diff-601b7eed4651e8495062a4586349efd5cb64b56fce6897c5924325d05e2fe26dL97-R96](https://github.com/pagopa/io-app/issues/diff-601b7eed4651e8495062a4586349efd5cb64b56fce6897c5924325d05e2fe26dL97-R96) [/#diff-601b7eed4651e8495062a4586349efd5cb64b56fce6897c5924325d05e2fe26dL86](https://github.com/pagopa/io-app/issues/diff-601b7eed4651e8495062a4586349efd5cb64b56fce6897c5924325d05e2fe26dL86)
## [3.40.0-rc.9](https://github.com/pagopa/io-app/compare/3.40.0-rc.8...3.40.0-rc.9) (2026-10-01)

### Bug Fixes

* [[IOPID-4216](https://pagopa.atlassian.net/browse/IOPID-4216)] preserve login history navigating from AuthErrorScreen ([#8639](https://github.com/pagopa/io-app/issues/8639)) ([e035e6d](https://github.com/pagopa/io-app/commit/e035e6dfef004b36a3ff0ba5a14bb8767dedaba0))
* [[IOPID-4236](https://pagopa.atlassian.net/browse/IOPID-4236)] Remove gap between header and CIE consent webview ([#8666](https://github.com/pagopa/io-app/issues/8666)) ([6fcac3c](https://github.com/pagopa/io-app/commit/6fcac3c8135cd8c46aee34e9cbd40ca900ea98af))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Add dismissal dialog for wallet activation flow and handle navigation on focus/blur ([#8511](https://github.com/pagopa/io-app/issues/8511)) ([ad5cf76](https://github.com/pagopa/io-app/commit/ad5cf76cb3edfc26a8e46808d372f27a8e9f1f65))

### Chores

* Update translations from Lokalise ([#8669](https://github.com/pagopa/io-app/issues/8669)) ([84182ed](https://github.com/pagopa/io-app/commit/84182ed4f704cd0d6560aa47212dce45fb896dd6))
## [3.40.0-rc.8](https://github.com/pagopa/io-app/compare/3.40.0-rc.7...3.40.0-rc.8) (2026-09-30)

### Chores

* [[IOPLT-2086](https://pagopa.atlassian.net/browse/IOPLT-2086)] Enforce static `i18n` keys and `I18n` import name ([#8615](https://github.com/pagopa/io-app/issues/8615)) ([7e5bf50](https://github.com/pagopa/io-app/commit/7e5bf504e260ef09ea98edee248c4543ef4dfef4)), references [#8611](https://github.com/pagopa/io-app/issues/8611) [#8609](https://github.com/pagopa/io-app/issues/8609) [#8614](https://github.com/pagopa/io-app/issues/8614) [#8610](https://github.com/pagopa/io-app/issues/8610) [#8613](https://github.com/pagopa/io-app/issues/8613) [#8607](https://github.com/pagopa/io-app/issues/8607) [#8598](https://github.com/pagopa/io-app/issues/8598)
* [[IOPLT-2091](https://pagopa.atlassian.net/browse/IOPLT-2091)] Remove unused locales and enforce no unused keys ([#8616](https://github.com/pagopa/io-app/issues/8616)) ([498f003](https://github.com/pagopa/io-app/commit/498f003f5279e64472985e51db25186811f4737e))
* [[IOPLT-2093](https://pagopa.atlassian.net/browse/IOPLT-2093)] Xcode 27 compatibility ([#8617](https://github.com/pagopa/io-app/issues/8617)) ([8c71f2d](https://github.com/pagopa/io-app/commit/8c71f2d50cc881de024f6979c87aa7431683c952))
## [3.40.0-rc.7](https://github.com/pagopa/io-app/compare/3.40.0-rc.6...3.40.0-rc.7) (2026-09-28)

### Bug Fixes

* [[IOPID-4233](https://pagopa.atlassian.net/browse/IOPID-4233)] Ignore unknown CIE events to prevent state errors ([#8655](https://github.com/pagopa/io-app/issues/8655)) ([fcd16b5](https://github.com/pagopa/io-app/commit/fcd16b5bdd430af97b1f053d561b1f24ad57e8e3))
* **IT-Wallet:** [[SIW-5133](https://pagopa.atlassian.net/browse/SIW-5133)] Remove scope from credential offer flow ([#8656](https://github.com/pagopa/io-app/issues/8656)) ([54e7250](https://github.com/pagopa/io-app/commit/54e7250dc08b09c7bc070541fd18a4f8e0c675b9))
## [3.40.0-rc.6](https://github.com/pagopa/io-app/compare/3.40.0-rc.5...3.40.0-rc.6) (2026-09-25)

### Features

* [[IOPID-4127](https://pagopa.atlassian.net/browse/IOPID-4127)] Add user authentication step for OneIdentity flow ([#8642](https://github.com/pagopa/io-app/issues/8642)) ([66d9354](https://github.com/pagopa/io-app/commit/66d93548f43f3aa6b7e4c441c218dc19d06dac40))

### Bug Fixes

* **IT-Wallet:** [[SIW-5129](https://pagopa.atlassian.net/browse/SIW-5129),[SIW-4993](https://pagopa.atlassian.net/browse/SIW-4993)] Show reissuance surveys only for L2 ([#8652](https://github.com/pagopa/io-app/issues/8652)) ([15f5c81](https://github.com/pagopa/io-app/commit/15f5c8156af4c14cef32a2917330203cb517ec28)), references [#8619](https://github.com/pagopa/io-app/issues/8619)

### Chores

* **release:** 3.39.0-rc.12 ([#8653](https://github.com/pagopa/io-app/issues/8653)) ([b889abc](https://github.com/pagopa/io-app/commit/b889abcd662822a8321fad218ac3a37732cf531f))
## [3.39.0-rc.12](https://github.com/pagopa/io-app/compare/3.39.0-rc.11...3.39.0-rc.12) (2026-09-25)

### Bug Fixes

* **IT-Wallet:** [[SIW-5129](https://pagopa.atlassian.net/browse/SIW-5129)] show reissuance surveys only for Documenti su IO ([3cf7e7a](https://github.com/pagopa/io-app/commit/3cf7e7a7d9a900e5cd03492a9b01a5fbe8095192))

## [3.40.0-rc.5](https://github.com/pagopa/io-app/compare/3.40.0-rc.4...3.40.0-rc.5) (2026-09-24)

### Features

* [[IOPID-4126](https://pagopa.atlassian.net/browse/IOPID-4126)] Add CIE card reading step for OneIdentity flow ([#8635](https://github.com/pagopa/io-app/issues/8635)) ([31e073c](https://github.com/pagopa/io-app/commit/31e073cd6b9b690a17928100ca1645f51f2e8d08))

### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Generate Key Attestation keys sequentially ([#8646](https://github.com/pagopa/io-app/issues/8646)) ([df3031b](https://github.com/pagopa/io-app/commit/df3031bbaf4162d1bee21ca64b49ecebd1e7b273))

### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Omit wrong deprecated todo ([#8640](https://github.com/pagopa/io-app/issues/8640)) ([ed43dc3](https://github.com/pagopa/io-app/commit/ed43dc3924b087fd39a0a4c3b93dbbe4c117ec40))
* [[IOPLT-2068](https://pagopa.atlassian.net/browse/IOPLT-2068)] Enable `jsdoc` formatting in `oxfmt` ([#8583](https://github.com/pagopa/io-app/issues/8583)) ([f689f4f](https://github.com/pagopa/io-app/commit/f689f4fd26ab2427f793da358c1bc6cdfe4d530d)), references [#7972](https://github.com/pagopa/io-app/issues/7972)
## [3.40.0-rc.4](https://github.com/pagopa/io-app/compare/3.40.0-rc.3...3.40.0-rc.4) (2026-09-23)

### Features

* [[IOPID-4225](https://pagopa.atlassian.net/browse/IOPID-4225)] add oneIdentity.allowedCieOrigins to dev-api-serve… ([#8637](https://github.com/pagopa/io-app/issues/8637)) ([9218416](https://github.com/pagopa/io-app/commit/9218416ef854f1fc3622df976fc70781b6fb8956))
* **IT-Wallet:** [[SIW-4908](https://pagopa.atlassian.net/browse/SIW-4908)] ITW discovery link ([#8556](https://github.com/pagopa/io-app/issues/8556)) ([273e79b](https://github.com/pagopa/io-app/commit/273e79b5544d14997d99ae85daad6240e838ed39))

### Bug Fixes

* [[SIW-5012](https://pagopa.atlassian.net/browse/SIW-5012)] Prevent truncated link on L3 identification screen ([#8636](https://github.com/pagopa/io-app/issues/8636)) ([746326f](https://github.com/pagopa/io-app/commit/746326f35e6e7487f73e5627855d4aab5ddb3e64))

### Chores

* [[IOPLT-1738](https://pagopa.atlassian.net/browse/IOPLT-1738)] Add `oxlint` alongside `eslint` ([#7989](https://github.com/pagopa/io-app/issues/7989)) ([801241b](https://github.com/pagopa/io-app/commit/801241bb80328986c87122817df6b3db4af9e31e))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Apply filters to both dynamic and static catalogue ([#8638](https://github.com/pagopa/io-app/issues/8638)) ([df4451f](https://github.com/pagopa/io-app/commit/df4451f953516e7e221440e8920f4dde39231dcb))
* **IT-Wallet:** [[SIW-4978](https://pagopa.atlassian.net/browse/SIW-4978)] Add tracking for "Discover more" button in proximity failure screen ([#8628](https://github.com/pagopa/io-app/issues/8628)) ([8365650](https://github.com/pagopa/io-app/commit/8365650bcc7ce66783f8e749729201b87eff5099))
* **IT-Wallet:** [[SIW-4996](https://pagopa.atlassian.net/browse/SIW-4996)] Implement L2 fallback for CIE identification without credentials ([#8612](https://github.com/pagopa/io-app/issues/8612)) ([ac77045](https://github.com/pagopa/io-app/commit/ac77045196695466a308fb8dbe997da6a7da8562))
## [3.40.0-rc.3](https://github.com/pagopa/io-app/compare/3.40.0-rc.2...3.40.0-rc.3) (2026-09-22)

### Features

* **IT-Wallet:** [[SIW-4724](https://pagopa.atlassian.net/browse/SIW-4724)] Track NFC consent management events ([#8579](https://github.com/pagopa/io-app/issues/8579)) ([d83536b](https://github.com/pagopa/io-app/commit/d83536b0877a4cbdf56558fa66deb672f6cf351c))

### Chores

* [[IEL-238](https://pagopa.atlassian.net/browse/IEL-238),[IEL-239](https://pagopa.atlassian.net/browse/IEL-239),[IEL-240](https://pagopa.atlassian.net/browse/IEL-240)] Added reason to PN_ATTACHMENT_DOWNLOAD_FAILURE, PN_DISCLAIMER_LOAD_ERROR and SEND_ACTIVATION_FAILURE MP events. ([#8547](https://github.com/pagopa/io-app/issues/8547)) ([c0c6464](https://github.com/pagopa/io-app/commit/c0c646495d352f58dcfcbf8491f81de600475782))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Align Podfile ([#8633](https://github.com/pagopa/io-app/issues/8633)) ([ae8cded](https://github.com/pagopa/io-app/commit/ae8cded5f6d2d8bc5f42dc10701886d14de5163c))
* [[IOPLT-1737](https://pagopa.atlassian.net/browse/IOPLT-1737)] Replace `prettier` with `oxfmt` ([#7972](https://github.com/pagopa/io-app/issues/7972)) ([96d8524](https://github.com/pagopa/io-app/commit/96d8524416d0091d7277c381ce91aef66aae4b9c))
* [[IOPLT-2069](https://pagopa.atlassian.net/browse/IOPLT-2069)] Upgrade `Nx` to `23.2.1` ([#8586](https://github.com/pagopa/io-app/issues/8586)) ([2077881](https://github.com/pagopa/io-app/commit/20778818b150b5eabb4dcc5c6e3294455c6728e7))
## [3.40.0-rc.2](https://github.com/pagopa/io-app/compare/3.40.0-rc.1...3.40.0-rc.2) (2026-09-21)

### Features

* [[SIW-5013](https://pagopa.atlassian.net/browse/SIW-5013)] add info bottom sheet for CIE NFC reading ([#8625](https://github.com/pagopa/io-app/issues/8625)) ([c543b8f](https://github.com/pagopa/io-app/commit/c543b8f3a2c8932ada7f26dd7385ba8f97d4caed))

### Bug Fixes

* [[IOPLT-2096](https://pagopa.atlassian.net/browse/IOPLT-2096)] Fix missing `i18n` strings + Enforce relative `eslint` rule ([#8626](https://github.com/pagopa/io-app/issues/8626)) ([03ebeba](https://github.com/pagopa/io-app/commit/03ebeba13fd2a9ba2157227291cb034f51ba1bf0))

### Chores

* [[IOPLT-2075](https://pagopa.atlassian.net/browse/IOPLT-2075)] Remove unused locales ([#8597](https://github.com/pagopa/io-app/issues/8597)) ([0684dd0](https://github.com/pagopa/io-app/commit/0684dd014724e977d9db7509d9cac60e36dc40a6))
## [3.40.0-rc.1](https://github.com/pagopa/io-app/compare/3.40.0-rc.0...3.40.0-rc.1) (2026-09-18)

### Features

* [[IOPID-4125](https://pagopa.atlassian.net/browse/IOPID-4125)] Introduce OneIdentity CIE+PIN authentication flow ([#8630](https://github.com/pagopa/io-app/issues/8630)) ([8fc992b](https://github.com/pagopa/io-app/commit/8fc992b691b32ec9e09a9cf7ead72f9c52566b50))

### Chores

* Update translations from Lokalise ([#8631](https://github.com/pagopa/io-app/issues/8631)) ([0bded35](https://github.com/pagopa/io-app/commit/0bded352d055fe8f20a12df75230ecc907c041a7))
## [3.40.0-rc.0](https://github.com/pagopa/io-app/compare/3.39.0-rc.11...3.40.0-rc.0) (2026-09-18)
## [3.39.0-rc.11](https://github.com/pagopa/io-app/compare/3.39.0-rc.10...3.39.0-rc.11) (2026-09-18)

### Features

* [[IOPID-4212](https://pagopa.atlassian.net/browse/IOPID-4212)] add debug info to AuthErrorScreen ([#8623](https://github.com/pagopa/io-app/issues/8623)) ([f9e5e6d](https://github.com/pagopa/io-app/commit/f9e5e6d8727df77438c957b97536ecaf6fa530ab))
* **IT-Wallet:** [[SIW-4984](https://pagopa.atlassian.net/browse/SIW-4984)] Display Authentic Source contacts in credential detail bottom sheet ([#8606](https://github.com/pagopa/io-app/issues/8606)) ([1d0174b](https://github.com/pagopa/io-app/commit/1d0174bb09fcbedda7fa8a1147840461636009dd))

### Chores

* **IT-Wallet:** [[SIW-5011](https://pagopa.atlassian.net/browse/SIW-5011)] Replace PID with NPID—`urn:it-wallet:eid:1` ([#8592](https://github.com/pagopa/io-app/issues/8592)) ([c057002](https://github.com/pagopa/io-app/commit/c057002f77a21f016bf17a82b1280c73237368d0))
## [3.39.0-rc.10](https://github.com/pagopa/io-app/compare/3.39.0-rc.9...3.39.0-rc.10) (2026-09-17)

### Features

* [[IOPID-4124](https://pagopa.atlassian.net/browse/IOPID-4124)] Add OneIdentity CIE PIN screen ([#8620](https://github.com/pagopa/io-app/issues/8620)) ([b2371e6](https://github.com/pagopa/io-app/commit/b2371e659a93addc90eda2dc41c75cb71845ce35))
* [[IOPID-4210](https://pagopa.atlassian.net/browse/IOPID-4210)] use remote CIE allowed origins instead of hardcoded whitelist ([#8618](https://github.com/pagopa/io-app/issues/8618)) ([95a1e75](https://github.com/pagopa/io-app/commit/95a1e75bb782fd1b135cb7bf88f39a836affb9f6))

### Bug Fixes

* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Get the latest `itwVersion` when starting the credential issuance ([#8622](https://github.com/pagopa/io-app/issues/8622)) ([cd8c9e3](https://github.com/pagopa/io-app/commit/cd8c9e3afb6a410c715764b25aead96947d09018))
* **IT-Wallet:** [[SIW-4993](https://pagopa.atlassian.net/browse/SIW-4993)] restrict reissuance survey trigger to L3 context ([#8619](https://github.com/pagopa/io-app/issues/8619)) ([771e905](https://github.com/pagopa/io-app/commit/771e9055580d7f1423c2a1fc0fb9e98d32e50206))

### Chores

* [[IOPID-4214](https://pagopa.atlassian.net/browse/IOPID-4214)] Update reserve endpoint path to v1 ([#8624](https://github.com/pagopa/io-app/issues/8624)) ([12b4e9b](https://github.com/pagopa/io-app/commit/12b4e9bdf6ee7569e77c060201fedc1432949bde))
## [3.39.0-rc.9](https://github.com/pagopa/io-app/compare/3.39.0-rc.8...3.39.0-rc.9) (2026-09-16)

### Features

* [[IOPID-4184](https://pagopa.atlassian.net/browse/IOPID-4184)] enable debug mode before login ([#8596](https://github.com/pagopa/io-app/issues/8596)) ([3fb30d1](https://github.com/pagopa/io-app/commit/3fb30d12b38bd1617879ede4c08a204ee26ee054))
## [3.39.0-rc.8](https://github.com/pagopa/io-app/compare/3.39.0-rc.7...3.39.0-rc.8) (2026-09-15)

### Features

* [[IOCOM-3127](https://pagopa.atlassian.net/browse/IOCOM-3127)] sticky footer in messages' details screens ([#8424](https://github.com/pagopa/io-app/issues/8424)) ([549a3e2](https://github.com/pagopa/io-app/commit/549a3e2e2f90deee438c80127b1e35101732b9db))
* **IT-Wallet:** [[SIW-3593](https://pagopa.atlassian.net/browse/SIW-3593)] Check Wallet Instance validity with TSL ([#8439](https://github.com/pagopa/io-app/issues/8439)) ([b08dbb5](https://github.com/pagopa/io-app/commit/b08dbb5e4f57150b7e89ba4b26ca21076d6dc096))
* **IT-Wallet:** [[SIW-4973](https://pagopa.atlassian.net/browse/SIW-4973)] add mandatory L3 upgrade Mixpanel events ([#8604](https://github.com/pagopa/io-app/issues/8604)) ([fc28136](https://github.com/pagopa/io-app/commit/fc281363c39589d5dd8a9f76db63295943e33f91))

### Bug Fixes

* **IT-Wallet:** [[SIW-4991](https://pagopa.atlassian.net/browse/SIW-4991)] remove credential detail properties from mandatory events ([#8605](https://github.com/pagopa/io-app/issues/8605)) ([8c31577](https://github.com/pagopa/io-app/commit/8c3157779c878aa3e2adf14ed116f4fd73c6442c))

### Chores

* [[IOPLT-2077](https://pagopa.atlassian.net/browse/IOPLT-2077)] Add `i18n Ally` conf for the IDE ([#8599](https://github.com/pagopa/io-app/issues/8599)) ([01d9b60](https://github.com/pagopa/io-app/commit/01d9b6046dcd6bb6ef9bb2e5e2e959057f0ff3b6))
* [[IOPLT-2078](https://pagopa.atlassian.net/browse/IOPLT-2078)] Add dev server debug extension ([#8601](https://github.com/pagopa/io-app/issues/8601)) ([4e4b880](https://github.com/pagopa/io-app/commit/4e4b8806ad5768ff5264aa4441c28db01f1d1458))
## [3.39.0-rc.7](https://github.com/pagopa/io-app/compare/3.39.0-rc.6...3.39.0-rc.7) (2026-09-14)

### Features

* [[IOPID-4123](https://pagopa.atlassian.net/browse/IOPID-4123)] Add CieID login flow via OneIdentity ([#8593](https://github.com/pagopa/io-app/issues/8593)) ([6488116](https://github.com/pagopa/io-app/commit/648811692fa70e985ebcae74cd3586f2466a42a9))
* [[IOPID-4172](https://pagopa.atlassian.net/browse/IOPID-4172)] error screen for IDP list loading failure ([#8589](https://github.com/pagopa/io-app/issues/8589)) ([9ff3be9](https://github.com/pagopa/io-app/commit/9ff3be960c780e21508095a4f2a29cde7615b476))

### Bug Fixes

* [[IOPLT-2011](https://pagopa.atlassian.net/browse/IOPLT-2011)] blocking screen connectivity issue ([#8468](https://github.com/pagopa/io-app/issues/8468)) ([50ced86](https://github.com/pagopa/io-app/commit/50ced8617331769932172ea670fa0a8884cdae07))
* **IT-Wallet:** [[SIW-4922](https://pagopa.atlassian.net/browse/SIW-4922)] Fix proximity success tracking event ([#8551](https://github.com/pagopa/io-app/issues/8551)) ([e69caf0](https://github.com/pagopa/io-app/commit/e69caf058feed872bfadeff9f416580e8d8be8c6))

### Chores

* [[IOPLT-2067](https://pagopa.atlassian.net/browse/IOPLT-2067)] Adopt official `jest` mock for `pulsar` library ([#8582](https://github.com/pagopa/io-app/issues/8582)) ([49cc8bf](https://github.com/pagopa/io-app/commit/49cc8bf980309e208a98db2845c66f2b6bd2a524))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] remove `minimumReleaseAgeExclude` ([#8594](https://github.com/pagopa/io-app/issues/8594)) ([4c1baae](https://github.com/pagopa/io-app/commit/4c1baae25213e39ad264441e92ffc42864ab6496))
## [3.39.0-rc.6](https://github.com/pagopa/io-app/compare/3.39.0-rc.5...3.39.0-rc.6) (2026-09-11)

### Features

* **IT-Wallet:** [[SIW-4913](https://pagopa.atlassian.net/browse/SIW-4913)] Update intro_hero source image ([#8574](https://github.com/pagopa/io-app/issues/8574)) ([97a14bd](https://github.com/pagopa/io-app/commit/97a14bdd8a8bb7f5ea2eaf927bf9fc8286d7ac98))

### Bug Fixes

* **IT-Wallet:** [[SIW-4982](https://pagopa.atlassian.net/browse/SIW-4982)] Display correct integrity error copy for IT-Wallet ([#8576](https://github.com/pagopa/io-app/issues/8576)) ([9313607](https://github.com/pagopa/io-app/commit/9313607426feb025de4b2c7e8a6fbaffefca1781))

### Chores

* **IT-Wallet:** [[SIW-4918](https://pagopa.atlassian.net/browse/SIW-4918)] Fix third-party and wallet list credential properties handling ([#8578](https://github.com/pagopa/io-app/issues/8578)) ([bd6a848](https://github.com/pagopa/io-app/commit/bd6a8481fb48459517d6f02b1ae44cf0ae11c1d4))
* **IT-Wallet:** [[SIW-5014](https://pagopa.atlassian.net/browse/SIW-5014)] Bump `io-react-native-wallet` from `3.7.1` to `3.7.2` ([#8591](https://github.com/pagopa/io-app/issues/8591)) ([b4544a5](https://github.com/pagopa/io-app/commit/b4544a5a731812f40f2ddb68d41c79820017a222))
## [3.39.0-rc.5](https://github.com/pagopa/io-app/compare/3.39.0-rc.4...3.39.0-rc.5) (2026-09-10)

### Features

* [[IOPLT-2066](https://pagopa.atlassian.net/browse/IOPLT-2066)] Add haptic feedback on `ListItemMessage`'s press ([#8581](https://github.com/pagopa/io-app/issues/8581)) ([c8116c2](https://github.com/pagopa/io-app/commit/c8116c2453c9d7fde4cf83f75c3489858c67ca94))
* **IT-Wallet:** [[SIW-4889](https://pagopa.atlassian.net/browse/SIW-4889)] Update Discovery screen svg images ([#8570](https://github.com/pagopa/io-app/issues/8570)) ([8d07b63](https://github.com/pagopa/io-app/commit/8d07b63d7499ea0f11f641e22253c27676fdcf34))
* **IT-Wallet:** [[SIW-4997](https://pagopa.atlassian.net/browse/SIW-4997)] Persist IT Wallet remote config ([#8573](https://github.com/pagopa/io-app/issues/8573)) ([0a8b21e](https://github.com/pagopa/io-app/commit/0a8b21e1bde06dc4c1c60bd2abb076d854671dff))

### Bug Fixes

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Wallet attachment download ([#8577](https://github.com/pagopa/io-app/issues/8577)) ([139a549](https://github.com/pagopa/io-app/commit/139a54921890218aceb4e7f7317ae4ef08ae6556))
* **IT-Wallet:** [[SIW-4936](https://pagopa.atlassian.net/browse/SIW-4936)] Update credential status logic to handle expiration date ([#8566](https://github.com/pagopa/io-app/issues/8566)) ([f549330](https://github.com/pagopa/io-app/commit/f549330af5da3782e21e51dfd82d7ba276809383))
* **IT-Wallet:** [[SIW-4994](https://pagopa.atlassian.net/browse/SIW-4994)] Handle WebView errors in CIE PIN identification, display Issuer generic failure screen  ([#8572](https://github.com/pagopa/io-app/issues/8572)) ([5b8381e](https://github.com/pagopa/io-app/commit/5b8381e062604162a8df8e11f012616bab66247d))

### Chores

* **IT-Wallet:** [[SIW-4542](https://pagopa.atlassian.net/browse/SIW-4542)] Verify Status List JWTs ([#8484](https://github.com/pagopa/io-app/issues/8484)) ([06ad924](https://github.com/pagopa/io-app/commit/06ad92446f23ebf2a1d163ff570e6e3d82e64170))
* **release:** 3.38.0-rc.30 ([#8584](https://github.com/pagopa/io-app/issues/8584)) ([24bdce3](https://github.com/pagopa/io-app/commit/24bdce3997ae0013251939dfdf1a4fa225676fef))
## [3.38.0-rc.30](https://github.com/pagopa/io-app/compare/3.38.0-rc.29...3.38.0-rc.30) (2026-09-10)

### Bug Fixes

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Wallet attachment download ([#8577](https://github.com/pagopa/io-app/issues/8577)) ([ffb36d5](https://github.com/pagopa/io-app/commit/ffb36d54606133fb675c13ef25374e34d268aeaa))
## [3.39.0-rc.4](https://github.com/pagopa/io-app/compare/3.39.0-rc.3...3.39.0-rc.4) (2026-09-09)

### Features

* [[IOPID-4151](https://pagopa.atlassian.net/browse/IOPID-4151)] Map idps to friendly names with error fallback ([#8563](https://github.com/pagopa/io-app/issues/8563)) ([cd21d94](https://github.com/pagopa/io-app/commit/cd21d9419747fb243902ad6509d6bed9cdc812e2))
* **IT-Wallet:** [[SIW-4906](https://pagopa.atlassian.net/browse/SIW-4906)] Update link on "What's IT-Wallet" banner ([#8575](https://github.com/pagopa/io-app/issues/8575)) ([0015d39](https://github.com/pagopa/io-app/commit/0015d394a440dcf41822689481a5897169c1ef8e))

### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Restore navigation to reissuance within remote presentation ([#8571](https://github.com/pagopa/io-app/issues/8571)) ([25fe610](https://github.com/pagopa/io-app/commit/25fe6104892fafdc2c48d926cb78b1d8f3f49e4d))

### Chores

* [[IOPID-4189](https://pagopa.atlassian.net/browse/IOPID-4189)] Support OneIdentity namespace in `SAMLRequest` parsing ([#8561](https://github.com/pagopa/io-app/issues/8561)) ([fb1cdb6](https://github.com/pagopa/io-app/commit/fb1cdb6fe012e30d7ea0008583a5a92f3d262ee7))
* **IT-Wallet:** [[SIW-4952](https://pagopa.atlassian.net/browse/SIW-4952)] Handle suspended status from TSL, update status playground to support TSL ([#8550](https://github.com/pagopa/io-app/issues/8550)) ([471943e](https://github.com/pagopa/io-app/commit/471943e96de5f8d918967dba86d2ceab042bc099))
* Update translations from Lokalise ([#8569](https://github.com/pagopa/io-app/issues/8569)) ([7b499b6](https://github.com/pagopa/io-app/commit/7b499b6de7eff5e25025b54aa3d66430bd0d6f95))
## [3.39.0-rc.3](https://github.com/pagopa/io-app/compare/3.39.0-rc.2...3.39.0-rc.3) (2026-09-08)

### Features

* [[IOPLT-2042](https://pagopa.atlassian.net/browse/IOPLT-2042)] Add `AnimatedNumericText` component for iOS, thx to `@expo/ui` ([#8528](https://github.com/pagopa/io-app/issues/8528)) ([c9b5026](https://github.com/pagopa/io-app/commit/c9b50261d11e8e19f27878447ae12233961563d8))
* **IT-Wallet:** [[SIW-4382](https://pagopa.atlassian.net/browse/SIW-4382)] Saved approvals management section update ([#8337](https://github.com/pagopa/io-app/issues/8337)) ([d1def68](https://github.com/pagopa/io-app/commit/d1def68b7d69570732c12f7b308f9d0989371fd5))
* **IT-Wallet:** [[SIW-4914](https://pagopa.atlassian.net/browse/SIW-4914)] Implement independent dismiss state for new credential validity banners ([#8534](https://github.com/pagopa/io-app/issues/8534)) ([c43d33e](https://github.com/pagopa/io-app/commit/c43d33eee8beeea8e22e3b946a43574bfc0d20a2))

### Bug Fixes

* **IT-Wallet:** [[SIW-4916](https://pagopa.atlassian.net/browse/SIW-4916)] Align offline wallet UI for IT-Wallet ([#8539](https://github.com/pagopa/io-app/issues/8539)) ([6f0892d](https://github.com/pagopa/io-app/commit/6f0892d595b3d6a72eeeadd6fa60cbad8e71b460))
* **IT-Wallet:** [[SIW-4935](https://pagopa.atlassian.net/browse/SIW-4935)] Improve WebView error handling with meaningful error codes ([#8554](https://github.com/pagopa/io-app/issues/8554)) ([af6b239](https://github.com/pagopa/io-app/commit/af6b2395f4fac2fc3205b5069037e8c68ccbdf5a))
* **IT-Wallet:** [[SIW-4983](https://pagopa.atlassian.net/browse/SIW-4983)] Remove contextual help on selected ITW routes ([#8565](https://github.com/pagopa/io-app/issues/8565)) ([d3e4c72](https://github.com/pagopa/io-app/commit/d3e4c7285b2a28d1f725ca4b14923cef726b3a3e))

### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] update locale ([#8567](https://github.com/pagopa/io-app/issues/8567)) ([e995af5](https://github.com/pagopa/io-app/commit/e995af5905a04a499a3b822b94f1f34610aaffaa))
* [[SIW-4365](https://pagopa.atlassian.net/browse/SIW-4365)] Bump `xstate` and `@xstate/react` versions ([#8490](https://github.com/pagopa/io-app/issues/8490)) ([3c80764](https://github.com/pagopa/io-app/commit/3c80764696bf2b5ea2951529850713bde2dc8873))
* Update translations from Lokalise ([#8564](https://github.com/pagopa/io-app/issues/8564)) ([0061ba0](https://github.com/pagopa/io-app/commit/0061ba0106870011c525fe14981c5aad295d2a1e))
## [3.39.0-rc.2](https://github.com/pagopa/io-app/compare/3.39.0-rc.1...3.39.0-rc.2) (2026-09-07)

### Features

* **IT-Wallet:** [[SIW-4862](https://pagopa.atlassian.net/browse/SIW-4862)] Fix wrong banner_id analytics property ([#8542](https://github.com/pagopa/io-app/issues/8542)) ([815a6cf](https://github.com/pagopa/io-app/commit/815a6cfed0b15d659e24ac749e33d442b7b82f1d))
* **IT-Wallet:** [[SIW-4919](https://pagopa.atlassian.net/browse/SIW-4919)] Added value to property code with event QRCODE_SCAN_SUCCESS ([#8546](https://github.com/pagopa/io-app/issues/8546)) ([91f410b](https://github.com/pagopa/io-app/commit/91f410baddeba5a8b1c29c2b35a7e591d9f1e1f4))

### Bug Fixes

* [[IOPLT-2048](https://pagopa.atlassian.net/browse/IOPLT-2048)] Design system icon generator script ([#8535](https://github.com/pagopa/io-app/issues/8535)) ([4dfc967](https://github.com/pagopa/io-app/commit/4dfc96764bdc6d5eda1a0fa100d2dcad30845b15))

### Chores

* [[IOPID-4182](https://pagopa.atlassian.net/browse/IOPID-4182)] Add OneIdentity idpFriendlyNames url selector ([#8545](https://github.com/pagopa/io-app/issues/8545)) ([c4307d1](https://github.com/pagopa/io-app/commit/c4307d10c68c050b85fccc597913d5a89f478d36))
* [[IOPLT-1972](https://pagopa.atlassian.net/browse/IOPLT-1972)] Remove `react-native-crypto` from dependencies ([#8346](https://github.com/pagopa/io-app/issues/8346)) ([68c6e16](https://github.com/pagopa/io-app/commit/68c6e1600203899f7b21b1112d42948dfc9d127e))
* [[IOPLT-1989](https://pagopa.atlassian.net/browse/IOPLT-1989)] Remove unused components and hooks ([#8384](https://github.com/pagopa/io-app/issues/8384)) ([69c7f10](https://github.com/pagopa/io-app/commit/69c7f108c70de13e4047c263e1700ea171f2fccd))
* [[IOPLT-1990](https://pagopa.atlassian.net/browse/IOPLT-1990)] Remove or de-export unused types ([#8385](https://github.com/pagopa/io-app/issues/8385)) ([88821b6](https://github.com/pagopa/io-app/commit/88821b69badffb3d40c41b728761d389523c56ee))
* **IT-Wallet:** [[SIW-4552](https://pagopa.atlassian.net/browse/SIW-4552)] Update IT-Wallet specification to version 1.4 LTS ([#8487](https://github.com/pagopa/io-app/issues/8487)) ([b0f7d0c](https://github.com/pagopa/io-app/commit/b0f7d0cca8f2fd39a4d4ef3deca521ea9bb54893))
## [3.39.0-rc.1](https://github.com/pagopa/io-app/compare/3.39.0-rc.0...3.39.0-rc.1) (2026-09-04)

### Bug Fixes

* [[IOPID-4185](https://pagopa.atlassian.net/browse/IOPID-4185)] Align `/reserve` request and response with current specs ([#8548](https://github.com/pagopa/io-app/issues/8548)) ([ccda16f](https://github.com/pagopa/io-app/commit/ccda16f065293586603acadf5f8252dc1b894d80))
## [3.39.0-rc.0](https://github.com/pagopa/io-app/compare/3.38.0-rc.29...3.39.0-rc.0) (2026-09-04)
## [3.38.0-rc.29](https://github.com/pagopa/io-app/compare/3.38.0-rc.28...3.38.0-rc.29) (2026-09-03)

### Features

* [[IOPID-4122](https://pagopa.atlassian.net/browse/IOPID-4122)] Implement idp webview login with OneIdentity support ([#8521](https://github.com/pagopa/io-app/issues/8521)) ([29874d1](https://github.com/pagopa/io-app/commit/29874d154075a6d5fd254d8d4ed84769fcb6b474))

### Bug Fixes

* **IT-Wallet:** [[SIW-3584](https://pagopa.atlassian.net/browse/SIW-3584)] Fix badge scaling ([#8492](https://github.com/pagopa/io-app/issues/8492)) ([ff70ad1](https://github.com/pagopa/io-app/commit/ff70ad1c5251a46c0615cd5b2eb85a9dc97bb713))
* **IT-Wallet:** [[SIW-3634](https://pagopa.atlassian.net/browse/SIW-3634)] remove redundant case for 'valid' state in credential date claim ([#8533](https://github.com/pagopa/io-app/issues/8533)) ([76d2d14](https://github.com/pagopa/io-app/commit/76d2d14a01bf688ccb04c3498cf42cba724871cd))
* **IT-Wallet:** [[SIW-4861](https://pagopa.atlassian.net/browse/SIW-4861)] Prevent tracking proximity start on open transitions ([#8540](https://github.com/pagopa/io-app/issues/8540)) ([d1eba03](https://github.com/pagopa/io-app/commit/d1eba036eb1a933e3fd24c31343f7d3f158e460f))
* **IT-Wallet:** [[SIW-4893](https://pagopa.atlassian.net/browse/SIW-4893)] UI flickering in Wallet TYP and revocation screen ([#8532](https://github.com/pagopa/io-app/issues/8532)) ([da21e9b](https://github.com/pagopa/io-app/commit/da21e9b4eb605bacb3b2ed7b266827ce719bec46))
* **IT-Wallet:** [[SIW-4907](https://pagopa.atlassian.net/browse/SIW-4907)] Persist hidden data preference in IT Wallet ID detail ([#8537](https://github.com/pagopa/io-app/issues/8537)) ([f5b6553](https://github.com/pagopa/io-app/commit/f5b655365e8cff65a21b6cce66f030b3eb0686fd))
* **IT-Wallet:** [[SIW-4921](https://pagopa.atlassian.net/browse/SIW-4921)] Pass credential name to Qualtrics exit survey URL ([#8538](https://github.com/pagopa/io-app/issues/8538)) ([23fa651](https://github.com/pagopa/io-app/commit/23fa6519bee4371096ed26a3cbd1f86400d4ef73))

### Chores

* **IT-Wallet:** [[SIW-4915](https://pagopa.atlassian.net/browse/SIW-4915)] Update credential tracking in BackToWallet flow ([#8531](https://github.com/pagopa/io-app/issues/8531)) ([883940a](https://github.com/pagopa/io-app/commit/883940a9ec28d5de62ff488923b0f457fd93cb52))
* **IT-Wallet:** [[SIW-4920](https://pagopa.atlassian.net/browse/SIW-4920)] Remove redundant ITW_PROXIMITY_GENERIC_FAILURE event ([#8541](https://github.com/pagopa/io-app/issues/8541)) ([748c438](https://github.com/pagopa/io-app/commit/748c4389863d3aa418af91530c85ceea791d546a))
* Update translations from Lokalise ([#8527](https://github.com/pagopa/io-app/issues/8527)) ([0f84bf5](https://github.com/pagopa/io-app/commit/0f84bf59d5ef7320481799e9d103de9b22174972))
## [3.38.0-rc.28](https://github.com/pagopa/io-app/compare/3.38.0-rc.27...3.38.0-rc.28) (2026-09-02)

### Features

* [[IOCOM-3229](https://pagopa.atlassian.net/browse/IOCOM-3229)] animated pictograms in services and messages sections ([#8406](https://github.com/pagopa/io-app/issues/8406)) ([9229487](https://github.com/pagopa/io-app/commit/92294875946badfe21d746d90bba4bb00665d9c8))
* **IT-wallet:** [[SIW-3653](https://pagopa.atlassian.net/browse/SIW-3653)] Add animated Image component with play/pause button for nfc preparation screen ([#7860](https://github.com/pagopa/io-app/issues/7860)) ([5559c2a](https://github.com/pagopa/io-app/commit/5559c2ad222b0660e02eff98c26a8d852bd93501))

### Bug Fixes

* **IT-Wallet:** [[SIW-3803](https://pagopa.atlassian.net/browse/SIW-3803)] A11y fixes: data toggle state ([#8454](https://github.com/pagopa/io-app/issues/8454)) ([ac864ce](https://github.com/pagopa/io-app/commit/ac864ce5a786462e50d13f3dbd6e931e4c6d00dc))

### Chores

* [[IEG-3027](https://pagopa.atlassian.net/browse/IEG-3027)] Align `iOSCookieDisabledServiceIds` to services metadata ([#8526](https://github.com/pagopa/io-app/issues/8526)) ([ed78105](https://github.com/pagopa/io-app/commit/ed7810536408cb7a605e7353608a95c0ff706ee4))
* **IT-Wallet:** [[SIW-4892](https://pagopa.atlassian.net/browse/SIW-4892)] Remove helper tooltip from CIE+PIN auth flow ([#8529](https://github.com/pagopa/io-app/issues/8529)) ([a155898](https://github.com/pagopa/io-app/commit/a155898d11a7025166fd0d2671c0358e559c5b17))
## [3.38.0-rc.27](https://github.com/pagopa/io-app/compare/3.38.0-rc.26...3.38.0-rc.27) (2026-09-01)

### Features

* [[IOPID-4121](https://pagopa.atlassian.net/browse/IOPID-4121)] Add useOneIdentityLoginSource hook ([#8520](https://github.com/pagopa/io-app/issues/8520)) ([c6e6580](https://github.com/pagopa/io-app/commit/c6e658059b2d03628715b5a1f3e9ede25f01025f))
* [[IOPID-4166](https://pagopa.atlassian.net/browse/IOPID-4166)] Remove fp-ts from login routes ([#8449](https://github.com/pagopa/io-app/issues/8449)) ([4699662](https://github.com/pagopa/io-app/commit/4699662f69a9bc9b01ff7a259001616baf4de606))

### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] BLE permissions regressions on proximity flow ([#8519](https://github.com/pagopa/io-app/issues/8519)) ([2eed4a5](https://github.com/pagopa/io-app/commit/2eed4a52bca9083fc3a1a97ebb3a44af841f1d12))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] prevent NFC proximity crash on session end ([#8525](https://github.com/pagopa/io-app/issues/8525)) ([d2bf379](https://github.com/pagopa/io-app/commit/d2bf379abc5448195139de1115780dec6da0139b))

### Chores

* **deps:** [[IOPLT-2018](https://pagopa.atlassian.net/browse/IOPLT-2018)] Add `neverthrow` to main app ([#8479](https://github.com/pagopa/io-app/issues/8479)) ([df833eb](https://github.com/pagopa/io-app/commit/df833ebc6aa790a4bb4481c99a328bd8ede61cb8))
## [3.38.0-rc.26](https://github.com/pagopa/io-app/compare/3.38.0-rc.25...3.38.0-rc.26) (2026-08-31)

### Bug Fixes

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Missing lefthook `eslint` update ([#8517](https://github.com/pagopa/io-app/issues/8517)) ([456515c](https://github.com/pagopa/io-app/commit/456515ce41519ea9a46497543ee4e3a8943c62ad))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] restore identity confirmation CTA in remote presentation ([#8516](https://github.com/pagopa/io-app/issues/8516)) ([20b469b](https://github.com/pagopa/io-app/commit/20b469bdd17096e9ade30e3a7c7c7e22dec64722))

### Chores

* [[IOPLT-1980](https://pagopa.atlassian.net/browse/IOPLT-1980)] Extend `jest` lint rules to `tsx` test files ([#8364](https://github.com/pagopa/io-app/issues/8364)) ([4f0651f](https://github.com/pagopa/io-app/commit/4f0651f122d8c0049e1ebf5f6e6a35324fa42685))
* [[IOPLT-1983](https://pagopa.atlassian.net/browse/IOPLT-1983)] Replace deprecated `standard-version` with `commit-and-tag-version` ([#8371](https://github.com/pagopa/io-app/issues/8371)) ([e82dbd4](https://github.com/pagopa/io-app/commit/e82dbd4dc295bbd8c3c3e98f1d0d6773fbcd1457))
* [[IOPLT-1991](https://pagopa.atlassian.net/browse/IOPLT-1991)] Remove duplicated exports ([#8387](https://github.com/pagopa/io-app/issues/8387)) ([e0aa66c](https://github.com/pagopa/io-app/commit/e0aa66c6950bfa768e18c2c7549f071dc28f058d))
* [[IOPLT-2017](https://pagopa.atlassian.net/browse/IOPLT-2017)] Updating the lint configuration for compatibility with ESLint 10 ([#8473](https://github.com/pagopa/io-app/issues/8473)) ([9d85cbc](https://github.com/pagopa/io-app/commit/9d85cbc8ef14f785b1d2078378757e8066827c61))
* [[IOPLT-2038](https://pagopa.atlassian.net/browse/IOPLT-2038)] Remove haptic feedback from snap scroll in `ServicesCarousel` ([#8518](https://github.com/pagopa/io-app/issues/8518)) ([c5a4025](https://github.com/pagopa/io-app/commit/c5a4025d25e434787ece1cf64cefb3abed2cecb7))
## [3.38.0-rc.25](https://github.com/pagopa/io-app/compare/3.38.0-rc.24...3.38.0-rc.25) (2026-08-29)


### Chores

* [[IOPLT-2005](https://pagopa.atlassian.net/browse/IOPLT-2005)] Bump `@xstate/react` to v5 ([#8446](https://github.com/pagopa/io-app/issues/8446)) ([d9f96d4](https://github.com/pagopa/io-app/commit/d9f96d41d38298834acd198fb9d164ab49b6e9df))

## [3.38.0-rc.24](https://github.com/pagopa/io-app/compare/3.38.0-rc.23...3.38.0-rc.24) (2026-08-28)


### Features

* **IT-Wallet:** [[SIW-4618](https://pagopa.atlassian.net/browse/SIW-4618)] Implement tracking for wallet instance reset failures ([#8513](https://github.com/pagopa/io-app/issues/8513)) ([ae8154b](https://github.com/pagopa/io-app/commit/ae8154b64e669018e8045cd4b3590bd213de964c))
* [[IOPID-4119](https://pagopa.atlassian.net/browse/IOPID-4119)] Add One Identity Idp selection screen ([#8426](https://github.com/pagopa/io-app/issues/8426)) ([dd69f18](https://github.com/pagopa/io-app/commit/dd69f18dc4f7f0145a2bf861a40033aca0b250cd))


### Bug Fixes

* **IT-Wallet:** [[SIW-4623](https://pagopa.atlassian.net/browse/SIW-4623)] Use correct specs version in background task ([#8483](https://github.com/pagopa/io-app/issues/8483)) ([13378c4](https://github.com/pagopa/io-app/commit/13378c4494e0b92a652595dfb446615c30acf8e8))
* [[SIW-4735](https://pagopa.atlassian.net/browse/SIW-4735)] Distinguish catalogue vs credential offer in credential analytics ([#8428](https://github.com/pagopa/io-app/issues/8428)) ([bd0d680](https://github.com/pagopa/io-app/commit/bd0d6807ca9ad13ec563cdf64be1344c8eabcdbc))
* **IT-Wallet:** [[SIW-3795](https://pagopa.atlassian.net/browse/SIW-3795)] Fix mdl skeu buttons accessibility ([#8486](https://github.com/pagopa/io-app/issues/8486)) ([c2084b3](https://github.com/pagopa/io-app/commit/c2084b3e92f241602587d6193f917c83f2317e8d))
* **IT-Wallet:** [[SIW-4802](https://pagopa.atlassian.net/browse/SIW-4802)] Add wallet activation and identity confirmation prompts for credential offer ([#8478](https://github.com/pagopa/io-app/issues/8478)) ([e1e76f1](https://github.com/pagopa/io-app/commit/e1e76f1230e39db0cd54afb0e15a3a333b03edd2))
* **IT-Wallet:** [[SIW-4832](https://pagopa.atlassian.net/browse/SIW-4832)] Handle partial proximity requests ([#8481](https://github.com/pagopa/io-app/issues/8481)) ([51b4290](https://github.com/pagopa/io-app/commit/51b42900c8013d6b20ee6eaf742b15cf2cf4d1a7))

## [3.38.0-rc.25](https://github.com/pagopa/io-app/compare/3.38.0-rc.24...3.38.0-rc.25) (2026-08-29)


### Chores

* [[IOPLT-2005](https://pagopa.atlassian.net/browse/IOPLT-2005)] Bump `@xstate/react` to v5 ([#8446](https://github.com/pagopa/io-app/issues/8446)) ([d9f96d4](https://github.com/pagopa/io-app/commit/d9f96d41d38298834acd198fb9d164ab49b6e9df))

## [3.38.0-rc.24](https://github.com/pagopa/io-app/compare/3.38.0-rc.23...3.38.0-rc.24) (2026-08-28)


### Features

* **IT-Wallet:** [[SIW-4618](https://pagopa.atlassian.net/browse/SIW-4618)] Implement tracking for wallet instance reset failures ([#8513](https://github.com/pagopa/io-app/issues/8513)) ([ae8154b](https://github.com/pagopa/io-app/commit/ae8154b64e669018e8045cd4b3590bd213de964c))
* [[IOPID-4119](https://pagopa.atlassian.net/browse/IOPID-4119)] Add One Identity Idp selection screen ([#8426](https://github.com/pagopa/io-app/issues/8426)) ([dd69f18](https://github.com/pagopa/io-app/commit/dd69f18dc4f7f0145a2bf861a40033aca0b250cd))


### Bug Fixes

* **IT-Wallet:** [[SIW-4623](https://pagopa.atlassian.net/browse/SIW-4623)] Use correct specs version in background task ([#8483](https://github.com/pagopa/io-app/issues/8483)) ([13378c4](https://github.com/pagopa/io-app/commit/13378c4494e0b92a652595dfb446615c30acf8e8))
* [[SIW-4735](https://pagopa.atlassian.net/browse/SIW-4735)] Distinguish catalogue vs credential offer in credential analytics ([#8428](https://github.com/pagopa/io-app/issues/8428)) ([bd0d680](https://github.com/pagopa/io-app/commit/bd0d6807ca9ad13ec563cdf64be1344c8eabcdbc))
* **IT-Wallet:** [[SIW-3795](https://pagopa.atlassian.net/browse/SIW-3795)] Fix mdl skeu buttons accessibility ([#8486](https://github.com/pagopa/io-app/issues/8486)) ([c2084b3](https://github.com/pagopa/io-app/commit/c2084b3e92f241602587d6193f917c83f2317e8d))
* **IT-Wallet:** [[SIW-4802](https://pagopa.atlassian.net/browse/SIW-4802)] Add wallet activation and identity confirmation prompts for credential offer ([#8478](https://github.com/pagopa/io-app/issues/8478)) ([e1e76f1](https://github.com/pagopa/io-app/commit/e1e76f1230e39db0cd54afb0e15a3a333b03edd2))
* **IT-Wallet:** [[SIW-4832](https://pagopa.atlassian.net/browse/SIW-4832)] Handle partial proximity requests ([#8481](https://github.com/pagopa/io-app/issues/8481)) ([51b4290](https://github.com/pagopa/io-app/commit/51b42900c8013d6b20ee6eaf742b15cf2cf4d1a7))

## [3.38.0-rc.23](https://github.com/pagopa/io-app/compare/3.38.0-rc.22...3.38.0-rc.23) (2026-08-28)


### Features

* [[IOPID-4144](https://pagopa.atlassian.net/browse/IOPID-4144)] Add OneIdentity Idps fetching and validation ([#8421](https://github.com/pagopa/io-app/issues/8421)) ([afbb78f](https://github.com/pagopa/io-app/commit/afbb78f0a2f25145808e3a3147b376799e3cc3df))
* **IT-Wallet:** [[SIW-4720](https://pagopa.atlassian.net/browse/SIW-4720)] Implement batch credential refill logic  ([#8453](https://github.com/pagopa/io-app/issues/8453)) ([d0f2918](https://github.com/pagopa/io-app/commit/d0f29180773b4a9e3a0981748e35d0515a14b8f0))
* **IT-Wallet:** [[SIW-4732](https://pagopa.atlassian.net/browse/SIW-4732)] CieID L3 tracking ([#8404](https://github.com/pagopa/io-app/issues/8404)) ([ce73ae7](https://github.com/pagopa/io-app/commit/ce73ae72110d761087628c9963dc0cd45bbdd191))


### Bug Fixes

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] `react-native-ble-plx` permissions and build issues ([#8506](https://github.com/pagopa/io-app/issues/8506)) ([08124b3](https://github.com/pagopa/io-app/commit/08124b35f3440753543b6fbd1a7d4502cc4100d7))

## [3.38.0-rc.22](https://github.com/pagopa/io-app/compare/3.38.0-rc.21...3.38.0-rc.22) (2026-08-28)


### Features

* **IT-Wallet:** [[SIW-4725](https://pagopa.atlassian.net/browse/SIW-4725)] add proximity failure tracking events ([#8409](https://github.com/pagopa/io-app/issues/8409)) ([dd8ed2f](https://github.com/pagopa/io-app/commit/dd8ed2f85cd4d03ea51a0a88da0be99a504473c4))


### Bug Fixes

* **IT-Wallet:** [[SIW-4836](https://pagopa.atlassian.net/browse/SIW-4836)] Get Authentic Source data origin from the correct field ([#8482](https://github.com/pagopa/io-app/issues/8482)) ([cdf15fc](https://github.com/pagopa/io-app/commit/cdf15fc418fcd2230725cfab74c4c2a1fc35a818))
* [[IEL-739](https://pagopa.atlassian.net/browse/IEL-739)] Error handling on fetch in FCI retry saga ([#8380](https://github.com/pagopa/io-app/issues/8380)) ([84288ad](https://github.com/pagopa/io-app/commit/84288ad5abf65318432f17e1c55eb1f465b3d047))
* **IT-Wallet:** [[SIW-4667](https://pagopa.atlassian.net/browse/SIW-4667)] persist Qualtrics banner dismissal on Wallet Home ([#8300](https://github.com/pagopa/io-app/issues/8300)) ([7e9e3b3](https://github.com/pagopa/io-app/commit/7e9e3b33765ee4f6e2536aa82d27e792810e78b6))
* **IT-Wallet:** [[SIW-4761](https://pagopa.atlassian.net/browse/SIW-4761)] Fix id request payload (mixpanel) ([#8476](https://github.com/pagopa/io-app/issues/8476)) ([6b83156](https://github.com/pagopa/io-app/commit/6b831561ccd213a0815b391b12daea219852e637))

## [3.38.0-rc.21](https://github.com/pagopa/io-app/compare/3.38.0-rc.20...3.38.0-rc.21) (2026-08-26)


### Bug Fixes

* **IT-Wallet:** [[SIW-4429](https://pagopa.atlassian.net/browse/SIW-4429)] missing expiring label for PID and mDL ([#8392](https://github.com/pagopa/io-app/issues/8392)) ([53f2694](https://github.com/pagopa/io-app/commit/53f26947940b4452049a2b0e22c0acdbf2a80170))


### Chores

* **IT-Wallet:** [[SIW-3706](https://pagopa.atlassian.net/browse/SIW-3706)] Enhance accessibility for markdown links ([#8235](https://github.com/pagopa/io-app/issues/8235)) ([d464e7c](https://github.com/pagopa/io-app/commit/d464e7c04407ddf7bfa126543c2467b0c0f0d2de))
* **IT-Wallet:** [[SIW-4487](https://pagopa.atlassian.net/browse/SIW-4487)] Add consent denied handling in proximity flow ([#8408](https://github.com/pagopa/io-app/issues/8408)) ([6aa36b1](https://github.com/pagopa/io-app/commit/6aa36b14d9483962719b71d03a5031935529bf06))
* **release:** 3.37.1-rc.0 ([#8477](https://github.com/pagopa/io-app/issues/8477)) ([16b3a39](https://github.com/pagopa/io-app/commit/16b3a3975011de49ddc84ab6d6bf52f2f8e9800e))

## [3.38.0-rc.20](https://github.com/pagopa/io-app/compare/3.38.0-rc.19...3.38.0-rc.20) (2026-08-25)


### Features

* [[SIW-3593](https://pagopa.atlassian.net/browse/SIW-3593)] Get and verify WI/WUA TSL ([#8396](https://github.com/pagopa/io-app/issues/8396)) ([7a2109e](https://github.com/pagopa/io-app/commit/7a2109e4ce5062c317b50431ca24a3a3eabb26d4))


### Bug Fixes

* **IT-Wallet:** [[SIW-4830](https://pagopa.atlassian.net/browse/SIW-4830)] restrict ITW surveys to L3, move triggers to redux ([#8474](https://github.com/pagopa/io-app/issues/8474)) ([5a683a5](https://github.com/pagopa/io-app/commit/5a683a51810121ce65997a1ae5d717b66f946ebf))


### Chores

* [[IOPLT-2013](https://pagopa.atlassian.net/browse/IOPLT-2013)] Removed unused dependencies from `dev-server` ([#8471](https://github.com/pagopa/io-app/issues/8471)) ([be74b97](https://github.com/pagopa/io-app/commit/be74b97f131b114b4d075d5159bd1c41e02b7e04))

### [3.37.1-rc.0](https://github.com/pagopa/io-app/compare/3.37.0-rc.13...3.37.1-rc.0) (2026-08-25)


### Bug Fixes

* **IT-Wallet:** [[SIW-4830](https://pagopa.atlassian.net/browse/SIW-4830)] restrict ITW surveys to L3, move triggers to redux ([#8474](https://github.com/pagopa/io-app/issues/8474)) ([4dc4bcd](https://github.com/pagopa/io-app/commit/4dc4bcd4fcca4359c3a49536eb13fd0917fc92e8))

## [3.38.0-rc.19](https://github.com/pagopa/io-app/compare/3.38.0-rc.18...3.38.0-rc.19) (2026-08-24)


### Bug Fixes

* [[IEG-3155](https://pagopa.atlassian.net/browse/IEG-3155)] CGN header accessibility focus on landing ([#8469](https://github.com/pagopa/io-app/issues/8469)) ([8d2229d](https://github.com/pagopa/io-app/commit/8d2229d028355f710886a071394fedd2c9ec4dd5))


### Chores

* [[IOPLT-2016](https://pagopa.atlassian.net/browse/IOPLT-2016)] Removed unused dependencies from `api-types` library ([#8472](https://github.com/pagopa/io-app/issues/8472)) ([d8cef91](https://github.com/pagopa/io-app/commit/d8cef9192628fd0b0f6fc34f09f60677a8f80349))
* **deps:** [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Update `nx` version to 23 ([#8464](https://github.com/pagopa/io-app/issues/8464)) ([ad80186](https://github.com/pagopa/io-app/commit/ad80186121ae33a82d9ac8fe5aa95a76f48ada0b))

## [3.38.0-rc.18](https://github.com/pagopa/io-app/compare/3.38.0-rc.17...3.38.0-rc.18) (2026-08-18)

## [3.38.0-rc.17](https://github.com/pagopa/io-app/compare/3.38.0-rc.16...3.38.0-rc.17) (2026-08-14)


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Removed unused deprecated functions ([#8459](https://github.com/pagopa/io-app/issues/8459)) ([76db8a3](https://github.com/pagopa/io-app/commit/76db8a3ab5eaeb16fc2c9cc7b4ea35bd59071ea5))
* [[IOPLT-1963](https://pagopa.atlassian.net/browse/IOPLT-1963)] replaced deprecated `MutableRefObject` with `RefObject` ([#8314](https://github.com/pagopa/io-app/issues/8314)) ([a36f33b](https://github.com/pagopa/io-app/commit/a36f33b92a4368202ab42b6e58b08f8503d8b2e6))

## [3.38.0-rc.16](https://github.com/pagopa/io-app/compare/3.38.0-rc.15...3.38.0-rc.16) (2026-08-13)


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] removed `prettify` script from `dev-server` ([#8451](https://github.com/pagopa/io-app/issues/8451)) ([834209c](https://github.com/pagopa/io-app/commit/834209ce0cd3c7aba02cd2a7c602668a132ae885))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Update release-it ([#8437](https://github.com/pagopa/io-app/issues/8437)) ([f3a3a6f](https://github.com/pagopa/io-app/commit/f3a3a6fab036003f3bc83072b97380716cf33661))

## [3.38.0-rc.15](https://github.com/pagopa/io-app/compare/3.38.0-rc.14...3.38.0-rc.15) (2026-08-12)


### Bug Fixes

* [[IOPLT-2006](https://pagopa.atlassian.net/browse/IOPLT-2006)] `hermes-engine` checksums in `Podfile.lock` ([#8447](https://github.com/pagopa/io-app/issues/8447)) ([cc21e2d](https://github.com/pagopa/io-app/commit/cc21e2dc21b6cbedefa945c329a50404e025f222))


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Remove @types/node-fetch ([#8438](https://github.com/pagopa/io-app/issues/8438)) ([1b0792c](https://github.com/pagopa/io-app/commit/1b0792cacfbebd6d80606cf402a5c3081d0daf26))
* [[IOPLT-2002](https://pagopa.atlassian.net/browse/IOPLT-2002)] Migrate dev server in monorepo ([#8432](https://github.com/pagopa/io-app/issues/8432)) ([a37b073](https://github.com/pagopa/io-app/commit/a37b073d5621ce5ecd2394b446ba1d5186fdf721))

## [3.38.0-rc.14](https://github.com/pagopa/io-app/compare/3.38.0-rc.13...3.38.0-rc.14) (2026-08-11)


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Update mockhttp ([#8435](https://github.com/pagopa/io-app/issues/8435)) ([d8dbd1c](https://github.com/pagopa/io-app/commit/d8dbd1ce14acd878ced9553158fc45a3a6562265))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Update pnpm to version 11 ([#8429](https://github.com/pagopa/io-app/issues/8429)) ([d63033e](https://github.com/pagopa/io-app/commit/d63033e89f9f6625459b7d58c1c7323e97bdefe6))

## [3.38.0-rc.13](https://github.com/pagopa/io-app/compare/3.38.0-rc.12...3.38.0-rc.13) (2026-08-10)


### Features

* [[IEG-3134](https://pagopa.atlassian.net/browse/IEG-3134)] [FIMS] Pass the Mixpanel ID to enabled FIMS destinations ([#8417](https://github.com/pagopa/io-app/issues/8417)) ([f944c2b](https://github.com/pagopa/io-app/commit/f944c2bbc046007a48d8ca8393e04cc304e7c6cb)), closes [/#diff-bbcaa878d6ddd74dcce6ecdc79cdc69a9b374700bfa387a58e9553a59ead7f4dR223-R232](https://github.com/pagopa///issues/diff-bbcaa878d6ddd74dcce6ecdc79cdc69a9b374700bfa387a58e9553a59ead7f4dR223-R232) [/#diff-c334d60ada2ac4436f621e9955fb4059dffe762285635b8ed3c0309929a6ee8cR342-R360](https://github.com/pagopa///issues/diff-c334d60ada2ac4436f621e9955fb4059dffe762285635b8ed3c0309929a6ee8cR342-R360) [/#diff-a32c47cbb3037b97820e15cb4ee3a0620c07f10d4d0f0fa2b18f58d5bdb4b27dR66-R96](https://github.com/pagopa///issues/diff-a32c47cbb3037b97820e15cb4ee3a0620c07f10d4d0f0fa2b18f58d5bdb4b27dR66-R96) [/#diff-3001b79a0db6924c3ab679508a9eaa178201a1846eeff04ed8348cde3640069eR275-R321](https://github.com/pagopa///issues/diff-3001b79a0db6924c3ab679508a9eaa178201a1846eeff04ed8348cde3640069eR275-R321)


### Bug Fixes

* **IT-Wallet:** [[SIW-4731](https://pagopa.atlassian.net/browse/SIW-4731)] Fix ITW_ID_method for CieID L2/L3 in ITW_UX_SUCCESS ([#8412](https://github.com/pagopa/io-app/issues/8412)) ([d5dbc63](https://github.com/pagopa/io-app/commit/d5dbc635f5231c4690413ac1bca3867198c6545a))


### Chores

* [[IOPLT-1978](https://pagopa.atlassian.net/browse/IOPLT-1978)] Align `eslint` plugins between DS and main app ([#8358](https://github.com/pagopa/io-app/issues/8358)) ([689b536](https://github.com/pagopa/io-app/commit/689b536d2f70c4e6963c6a2ca8f2963b643ba2f9))

## [3.38.0-rc.12](https://github.com/pagopa/io-app/compare/3.38.0-rc.11...3.38.0-rc.12) (2026-08-09)


### Features

* [[IEL-726](https://pagopa.atlassian.net/browse/IEL-726)] update FCI API endpoint to use new io-func-sign-user version ([#8390](https://github.com/pagopa/io-app/issues/8390)) ([254fc1b](https://github.com/pagopa/io-app/commit/254fc1bed03d538798df3f8e8f6ddfc18b35f9bc))
* [[SIW-4810](https://pagopa.atlassian.net/browse/SIW-4810)] Implement CieID environment selection logic and updated related components ([#8420](https://github.com/pagopa/io-app/issues/8420)) ([f10b450](https://github.com/pagopa/io-app/commit/f10b450b448a7db47fc7b2d8e8f6dac57898c4fd))


### Bug Fixes

* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Show correct credential status on the card right after issuance ([#8401](https://github.com/pagopa/io-app/issues/8401)) ([fae04ca](https://github.com/pagopa/io-app/commit/fae04ca1ed7bab3fda34e32cfa7f372bbcc3a405))
* **IT-Wallet:** [[SIW-4716](https://pagopa.atlassian.net/browse/SIW-4716)] Enhance offline functionality with proximity features  ([#8368](https://github.com/pagopa/io-app/issues/8368)) ([9589721](https://github.com/pagopa/io-app/commit/9589721f3f8ad860fc3ce2baa63915489fba5f02))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Adds missing purpose string on plist after calendar library switch ([#8413](https://github.com/pagopa/io-app/issues/8413)) ([f8fc105](https://github.com/pagopa/io-app/commit/f8fc105d3fdbbcce65cc9da5788f56abac743423))
* [[IOPLT-1986](https://pagopa.atlassian.net/browse/IOPLT-1986)] Fix ESLint warnings in Design System section ([#8381](https://github.com/pagopa/io-app/issues/8381)) ([d12e577](https://github.com/pagopa/io-app/commit/d12e577637f767d24e8dc64eb7043664a15ca8ba))


### Chores

* [[IOPLT-1977](https://pagopa.atlassian.net/browse/IOPLT-1977)] Allow ref and `SharedValue` mutation by type ([#8357](https://github.com/pagopa/io-app/issues/8357)) ([48c2793](https://github.com/pagopa/io-app/commit/48c279311f35be0ddb91f9fb9a5f8353841d692c))
* [[IOPLT-2000](https://pagopa.atlassian.net/browse/IOPLT-2000)] Bump `i18next` and `react-i18next` to ensure full TS compatibility ([#8416](https://github.com/pagopa/io-app/issues/8416)) ([a04db3d](https://github.com/pagopa/io-app/commit/a04db3d2fa564d1b47f99e63c488b8c78f24ddb4))
* [[IOPTL-000](https://pagopa.atlassian.net/browse/IOPTL-000)] Prevent relative imports from design system ([#8419](https://github.com/pagopa/io-app/issues/8419)) ([01c71a0](https://github.com/pagopa/io-app/commit/01c71a02ad6c4931bbf8b949115f8ad773a9ccf5))

## [3.38.0-rc.11](https://github.com/pagopa/io-app/compare/3.38.0-rc.10...3.38.0-rc.11) (2026-08-07)


### Features

* [[IOPID-4118](https://pagopa.atlassian.net/browse/IOPID-4118)] Add IDPs URL selector ([#8407](https://github.com/pagopa/io-app/issues/8407)) ([745b9bb](https://github.com/pagopa/io-app/commit/745b9bbf12ce694e3042a12b66714cfc159592a9))
* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Use UAT CieID app in IT-Wallet pre environment ([#8405](https://github.com/pagopa/io-app/issues/8405)) ([4c4f0b8](https://github.com/pagopa/io-app/commit/4c4f0b8b5ce1482e8610cd2b4760ee88c2f999e0))
* **IT-Wallet:** [[SIW-2162](https://pagopa.atlassian.net/browse/SIW-2162)] Refresh Status List tokens ([#8143](https://github.com/pagopa/io-app/issues/8143)) ([1af6c50](https://github.com/pagopa/io-app/commit/1af6c50f7cb420b037766fbf679c09fa3f8aa1c9))
* **IT-Wallet:** [[SIW-4682](https://pagopa.atlassian.net/browse/SIW-4682)] Extract dynamic messages for status list codes ([#8359](https://github.com/pagopa/io-app/issues/8359)) ([e01aba0](https://github.com/pagopa/io-app/commit/e01aba06c2056d3d442e329fb8b271df3815960f))


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)]: Unmounting CIE gif on focus loss ([#8403](https://github.com/pagopa/io-app/issues/8403)) ([a897282](https://github.com/pagopa/io-app/commit/a8972822699a34ed5ecf53a668ecc39f58f4294f))
* **IT-Wallet:** [[SIW-4745](https://pagopa.atlassian.net/browse/SIW-4745)] Handle IT Wallet cold-start deeplinks ([#8377](https://github.com/pagopa/io-app/issues/8377)) ([dbeb53f](https://github.com/pagopa/io-app/commit/dbeb53f0f679050a15c31d8a7aa7d41f36d076a3))

## [3.38.0-rc.10](https://github.com/pagopa/io-app/compare/3.38.0-rc.9...3.38.0-rc.10) (2026-08-05)


### Features

* **IT-Wallet:** [[SIW-4727](https://pagopa.atlassian.net/browse/SIW-4727)] Implement credential consume for batch-issued credentials ([#8393](https://github.com/pagopa/io-app/issues/8393)) ([2568123](https://github.com/pagopa/io-app/commit/2568123dee219d6e54c0870b2e9d5c1a39d5897b))

## [3.38.0-rc.9](https://github.com/pagopa/io-app/compare/3.38.0-rc.8...3.38.0-rc.9) (2026-08-04)


### Features

* [[IOPID-4101](https://pagopa.atlassian.net/browse/IOPID-4101)] migrate lollipop keyTag from Option<string> to native type ([#8372](https://github.com/pagopa/io-app/issues/8372)) ([d0c3e03](https://github.com/pagopa/io-app/commit/d0c3e03de25961ce06e9046e76e7b9802b56da8c))


### Chores

* [[IOPID-4114](https://pagopa.atlassian.net/browse/IOPID-4114)] Add developer login config screen ([#8394](https://github.com/pagopa/io-app/issues/8394)) ([26fc989](https://github.com/pagopa/io-app/commit/26fc989ff95b7ce2f0e8e7e4f89f2abd4124cef3))
* [[IOPID-4115](https://pagopa.atlassian.net/browse/IOPID-4115)] Add Authentication playground screen ([#8397](https://github.com/pagopa/io-app/issues/8397)) ([6c3411b](https://github.com/pagopa/io-app/commit/6c3411b92780efdd7a51c02770dd521150e190a2))
* [[IOPLT-1973](https://pagopa.atlassian.net/browse/IOPLT-1973)] Replace `react-native-haptic-feedback` with `pulsar` + Extend haptic feedback ([#8350](https://github.com/pagopa/io-app/issues/8350)) ([969ce87](https://github.com/pagopa/io-app/commit/969ce87f72066d1033b52eb6356cfbb2b8e75b30))

## [3.38.0-rc.8](https://github.com/pagopa/io-app/compare/3.38.0-rc.7...3.38.0-rc.8) (2026-08-03)


### Features

* **IT-Wallet:** [[SIW-4448](https://pagopa.atlassian.net/browse/SIW-4448)] Updated Playground so the status override correctly updated the credential status ([#8355](https://github.com/pagopa/io-app/issues/8355)) ([4590b0b](https://github.com/pagopa/io-app/commit/4590b0b9398ad19ba2053883aa481d4d457e478b))
* **IT-Wallet:** [[SIW-4457](https://pagopa.atlassian.net/browse/SIW-4457)] Edit credential preview page ([#8256](https://github.com/pagopa/io-app/issues/8256)) ([4a8567e](https://github.com/pagopa/io-app/commit/4a8567eca03d6989efb030a08591c07753e3c594))
* **IT-Wallet:** [[SIW-4493](https://pagopa.atlassian.net/browse/SIW-4493)] Fix CTA presentation screen ([#8388](https://github.com/pagopa/io-app/issues/8388)) ([7bb37fd](https://github.com/pagopa/io-app/commit/7bb37fd9e085e570184c2dd9d87b913327589d88))
* **IT-Wallet:** [[SIW-4704](https://pagopa.atlassian.net/browse/SIW-4704)] Add informational banner for MDL details and update related components ([#8367](https://github.com/pagopa/io-app/issues/8367)) ([217aa0f](https://github.com/pagopa/io-app/commit/217aa0fac657ec76126b2dbacacb764aa244d1ec))
* [[IOPID-4113](https://pagopa.atlassian.net/browse/IOPID-4113)] Add login configuration actions, reducer, and selectors ([#8386](https://github.com/pagopa/io-app/issues/8386)) ([f76cdf7](https://github.com/pagopa/io-app/commit/f76cdf7f82f10d88a348385adcf921f5fee65b5e))


### Bug Fixes

* [[IOPLT-1985](https://pagopa.atlassian.net/browse/IOPLT-1985)] Fix all ESLint warnings in the DS library ([#8379](https://github.com/pagopa/io-app/issues/8379)) ([d203916](https://github.com/pagopa/io-app/commit/d203916a537e233ae781bdc4991ad71836e1f6d3))
* **IT-Wallet:** [[SIW-4733](https://pagopa.atlassian.net/browse/SIW-4733)] Wrong animation after intro screen when issuing a credential outside the catalogue ([#8375](https://github.com/pagopa/io-app/issues/8375)) ([733fa03](https://github.com/pagopa/io-app/commit/733fa031db6ba75270914bbd97217ef365fa47d7))
* **IT-Wallet:** [[SIW-4773](https://pagopa.atlassian.net/browse/SIW-4773)] Credential issuance intro back navigation from a presentation failure ([#8389](https://github.com/pagopa/io-app/issues/8389)) ([d7cc1d0](https://github.com/pagopa/io-app/commit/d7cc1d06d082eeee9f68b37971da33d6d4ba157b))


### Chores

* [[IOPLT-1987](https://pagopa.atlassian.net/browse/IOPLT-1987)] Remove `IOScrollViewWithReveal` ([#8382](https://github.com/pagopa/io-app/issues/8382)) ([7d6d3c6](https://github.com/pagopa/io-app/commit/7d6d3c64a8b1c53e2545012d976bfbca981920c3))

## [3.38.0-rc.7](https://github.com/pagopa/io-app/compare/3.38.0-rc.6...3.38.0-rc.7) (2026-07-31)


### Features

* **IT-Wallet:** [[SIW-4482](https://pagopa.atlassian.net/browse/SIW-4482)] add proximity NFC and save preferences events ([#8361](https://github.com/pagopa/io-app/issues/8361)) ([963fd67](https://github.com/pagopa/io-app/commit/963fd67aa127851c458b2fb1a3d7863f110ab20f))


### Bug Fixes

* **IT-Wallet:** [[SIW-4714](https://pagopa.atlassian.net/browse/SIW-4714)] CED update accessibility labels and remove unused QR code component ([#8376](https://github.com/pagopa/io-app/issues/8376)) ([f3440c6](https://github.com/pagopa/io-app/commit/f3440c61af79b106cf39b70f10fc52d3750bf4ec))


### Chores

* [[IOAPPX-522](https://pagopa.atlassian.net/browse/IOAPPX-522)] Remove unused scripts ([#8321](https://github.com/pagopa/io-app/issues/8321)) ([c72f9b1](https://github.com/pagopa/io-app/commit/c72f9b16e79e289b7de097a9b30d9db746c0b36c))

## [3.38.0-rc.6](https://github.com/pagopa/io-app/compare/3.38.0-rc.5...3.38.0-rc.6) (2026-07-30)


### Features

* [[IOPID-4079](https://pagopa.atlassian.net/browse/IOPID-4079)] Add `AUTH_SECURITY_LEVEL` and `LOGIN_METHOD` super and profile properties ([#8374](https://github.com/pagopa/io-app/issues/8374)) ([f40ca67](https://github.com/pagopa/io-app/commit/f40ca67f51ec8a461c6896e8f95fdd1ab2fe8f76))


### Bug Fixes

* [[IEL-715](https://pagopa.atlassian.net/browse/IEL-715)] prevented double FCI_POLL_FILLED_DOCUMENT_FAILURE tracking on MP ([#8369](https://github.com/pagopa/io-app/issues/8369)) ([2df6395](https://github.com/pagopa/io-app/commit/2df6395fd07203c4b6196442b21a40f6ccfe3f6d))


### Chores

* [[IOPLT-1971](https://pagopa.atlassian.net/browse/IOPLT-1971)] Fix some `pnpm install` dependency warnings ([#8342](https://github.com/pagopa/io-app/issues/8342)) ([cc03737](https://github.com/pagopa/io-app/commit/cc03737e3f5345e496845ff8e314c50c1060269e))
* Update translations from Lokalise ([#8378](https://github.com/pagopa/io-app/issues/8378)) ([aeb7d60](https://github.com/pagopa/io-app/commit/aeb7d608f973f5801dccefd3da1edb4d320726c5))

## [3.38.0-rc.5](https://github.com/pagopa/io-app/compare/3.38.0-rc.4...3.38.0-rc.5) (2026-07-29)


### Features

* **IT-Wallet:** [[SIW-3963](https://pagopa.atlassian.net/browse/SIW-3963)] Request status list during credentials issuance ([#8261](https://github.com/pagopa/io-app/issues/8261)) ([ed38917](https://github.com/pagopa/io-app/commit/ed3891726b4d986672f71cfe99e5f88841e73e2b))
* **IT-Wallet:** [[SIW-4084](https://pagopa.atlassian.net/browse/SIW-4084)] Register IT-Wallet Status List background task ([#8275](https://github.com/pagopa/io-app/issues/8275)) ([367e5ca](https://github.com/pagopa/io-app/commit/367e5ca94c07404f66b70122de2eac3acd7acca8))


### Chores

* [[IOAPPX-527](https://pagopa.atlassian.net/browse/IOAPPX-527)] migrate Git hooks from Husky to Lefthook ([#8345](https://github.com/pagopa/io-app/issues/8345)) ([e4f76d7](https://github.com/pagopa/io-app/commit/e4f76d707e64e31cfe7ff86171b80cc77390cb35))
* **IT-Wallet:** [[SIW-4666](https://pagopa.atlassian.net/browse/SIW-4666)] Add "Missing credentials" failure scenario for proximity presentation ([#8280](https://github.com/pagopa/io-app/issues/8280)) ([e43dd04](https://github.com/pagopa/io-app/commit/e43dd0417293a3cbf7f4b6fbb3a320c4098d2c5b))
* **IT-Wallet:** [[SIW-4713](https://pagopa.atlassian.net/browse/SIW-4713)] Add accessibility labels for QR code proximity component ([#8370](https://github.com/pagopa/io-app/issues/8370)) ([a5307c0](https://github.com/pagopa/io-app/commit/a5307c092d1cc04dbcd9c4ca2560f3eaed0ac4eb))

## [3.38.0-rc.4](https://github.com/pagopa/io-app/compare/3.38.0-rc.3...3.38.0-rc.4) (2026-07-28)


### Features

* **IT-Wallet:** [[SIW-3824](https://pagopa.atlassian.net/browse/SIW-3824)] Add accessibility labels for IT-Wallet ID card ([#8365](https://github.com/pagopa/io-app/issues/8365)) ([d8b58ce](https://github.com/pagopa/io-app/commit/d8b58cec524b8a1dc02f138b6919263415d153a0))
* **IT-Wallet:** [[SIW-4712](https://pagopa.atlassian.net/browse/SIW-4712)] Align tracking survey IDs for PID activation flow ([#8366](https://github.com/pagopa/io-app/issues/8366)) ([94ffaa8](https://github.com/pagopa/io-app/commit/94ffaa81a0e34a5b7afb0dd1feebd77f5dbfdf78))


### Bug Fixes

* **IT-Wallet:** [[SIW-3670](https://pagopa.atlassian.net/browse/SIW-3670),[SIW-3780](https://pagopa.atlassian.net/browse/SIW-3780)] Fix a11y proximity disclosure screen ([#8362](https://github.com/pagopa/io-app/issues/8362)) ([b20d90a](https://github.com/pagopa/io-app/commit/b20d90a0800e4249d1daccae71ce25bd4981e4a2))


### Chores

* [[IOPLT-1975](https://pagopa.atlassian.net/browse/IOPLT-1975)] Upgrade `ts` from `5.x` to `6.x` ([#8353](https://github.com/pagopa/io-app/issues/8353)) ([e84ac10](https://github.com/pagopa/io-app/commit/e84ac108d9feb7aa2af29351ccc473f135e7051f))
* **IT-Wallet:** [[SIW-4474](https://pagopa.atlassian.net/browse/SIW-4474)] Register IT-Wallet Status List last check time super property ([#8338](https://github.com/pagopa/io-app/issues/8338)) ([45f6d03](https://github.com/pagopa/io-app/commit/45f6d036ce2c1110ffd528333e1c5bffe3706af5))

## [3.38.0-rc.3](https://github.com/pagopa/io-app/compare/3.38.0-rc.2...3.38.0-rc.3) (2026-07-27)


### Chores

* [[IEL-601](https://pagopa.atlassian.net/browse/IEL-601),[IEL-729](https://pagopa.atlassian.net/browse/IEL-729)] Added Qtsp Error Screen ([#8194](https://github.com/pagopa/io-app/issues/8194)) ([5fae8e9](https://github.com/pagopa/io-app/commit/5fae8e9985b3167f7a785d3267657933ef5e46f3))
* **CI:** [[IOAPPX-528](https://pagopa.atlassian.net/browse/IOAPPX-528)] Makes CIE config script idempotent  ([#8347](https://github.com/pagopa/io-app/issues/8347)) ([ca9ea52](https://github.com/pagopa/io-app/commit/ca9ea521ac2422c74d9c7a48c550aa48f4d7568a))

## [3.38.0-rc.2](https://github.com/pagopa/io-app/compare/3.38.0-rc.1...3.38.0-rc.2) (2026-07-25)


### Chores

* **IT-Wallet:** [[SIW-4671](https://pagopa.atlassian.net/browse/SIW-4671)] remove feedback alert on driving license detail ([#8348](https://github.com/pagopa/io-app/issues/8348)) ([ec3f3e4](https://github.com/pagopa/io-app/commit/ec3f3e4244442b92800c50d1d027f2564bf9e97c))

## [3.38.0-rc.1](https://github.com/pagopa/io-app/compare/3.38.0-rc.0...3.38.0-rc.1) (2026-07-24)


### Features

* **IT-Wallet:** [[SIW-4698](https://pagopa.atlassian.net/browse/SIW-4698)] Update IPZS logo ([#8356](https://github.com/pagopa/io-app/issues/8356)) ([14a8041](https://github.com/pagopa/io-app/commit/14a8041a576de35be880d928f387bbf627d74fba))

## [3.38.0-rc.0](https://github.com/pagopa/io-app/compare/3.37.0-rc.13...3.38.0-rc.0) (2026-07-24)


### Features

* **IT-Wallet:** [[SIW-4213](https://pagopa.atlassian.net/browse/SIW-4213)] Review credentials after status list intro ([#8207](https://github.com/pagopa/io-app/issues/8207)) ([8566dd3](https://github.com/pagopa/io-app/commit/8566dd3ebbf8fc51b9749e46ccc826a19d600c99))

## [3.37.0-rc.13](https://github.com/pagopa/io-app/compare/3.37.0-rc.12...3.37.0-rc.13) (2026-07-24)

## [3.37.0-rc.12](https://github.com/pagopa/io-app/compare/3.37.0-rc.11...3.37.0-rc.12) (2026-07-23)


### Chores

* **IT-Wallet:** [[SIW-4700](https://pagopa.atlassian.net/browse/SIW-4700)] Remove recommended badge from ITW auth flows ([#8349](https://github.com/pagopa/io-app/issues/8349)) ([9c37f06](https://github.com/pagopa/io-app/commit/9c37f06889bb802627a34851ca5aa48e56841f5b)), closes [/github.com/pagopa/io-app/pull/8349/changes#diff-69b0a7b5cf2e276f9e50ac09d49de0cacb7690a78a810282fc16e949d66f9885](https://github.com/pagopa//github.com/pagopa/io-app/pull/8349/changes/issues/diff-69b0a7b5cf2e276f9e50ac09d49de0cacb7690a78a810282fc16e949d66f9885)

## [3.37.0-rc.11](https://github.com/pagopa/io-app/compare/3.37.0-rc.10...3.37.0-rc.11) (2026-07-22)


### Chores

* [[IEL-684](https://pagopa.atlassian.net/browse/IEL-684)] FCI - retry checks for signature request status ([#8306](https://github.com/pagopa/io-app/issues/8306)) ([8334c3b](https://github.com/pagopa/io-app/commit/8334c3b6804c44bcb3a7d081623d02c61f4c0459))

## [3.37.0-rc.10](https://github.com/pagopa/io-app/compare/3.37.0-rc.9...3.37.0-rc.10) (2026-07-22)


### Features

* [[IOCOM-3280](https://pagopa.atlassian.net/browse/IOCOM-3280)] FSE banner tracking ([#8339](https://github.com/pagopa/io-app/issues/8339)) ([964311e](https://github.com/pagopa/io-app/commit/964311ee53c1f7c40aec8568c01acdabbd7ab862))
* **IT-Wallet:** [[SIW-4244](https://pagopa.atlassian.net/browse/SIW-4244)] Feature Flag with min app version for ITW features ([#8188](https://github.com/pagopa/io-app/issues/8188)) ([e46fd62](https://github.com/pagopa/io-app/commit/e46fd626985c7bd530cb4913858360dfa188e92a))
* [[IEL-694](https://pagopa.atlassian.net/browse/IEL-694)] Added logic to check for the min app version in the FCI flow ([#8294](https://github.com/pagopa/io-app/issues/8294)) ([70a2285](https://github.com/pagopa/io-app/commit/70a2285d2fae1e748a98a551bcf9a5ce745a4c16)), closes [/#diff-f85e4c905a4ed6d840d123206b4dd52471fb06519421da90fb2563433069a6eaR11-L14](https://github.com/pagopa///issues/diff-f85e4c905a4ed6d840d123206b4dd52471fb06519421da90fb2563433069a6eaR11-L14) [/#diff-f85e4c905a4ed6d840d123206b4dd52471fb06519421da90fb2563433069a6eaL47-R49](https://github.com/pagopa///issues/diff-f85e4c905a4ed6d840d123206b4dd52471fb06519421da90fb2563433069a6eaL47-R49) [/#diff-f85e4c905a4ed6d840d123206b4dd52471fb06519421da90fb2563433069a6eaL143-R126](https://github.com/pagopa///issues/diff-f85e4c905a4ed6d840d123206b4dd52471fb06519421da90fb2563433069a6eaL143-R126) [/#diff-657b167167934d09b30d22bce9194fcc475406ba80c723dcdf73fc9760a89471R8](https://github.com/pagopa///issues/diff-657b167167934d09b30d22bce9194fcc475406ba80c723dcdf73fc9760a89471R8) [/#diff-657b167167934d09b30d22bce9194fcc475406ba80c723dcdf73fc9760a89471L115-R116](https://github.com/pagopa///issues/diff-657b167167934d09b30d22bce9194fcc475406ba80c723dcdf73fc9760a89471L115-R116) [/#diff-0d7929866fd0a0ff1739854a28f9b7874d5088c003e2630029ebfc90a34d928dR8-R16](https://github.com/pagopa///issues/diff-0d7929866fd0a0ff1739854a28f9b7874d5088c003e2630029ebfc90a34d928dR8-R16) [/#diff-0d7929866fd0a0ff1739854a28f9b7874d5088c003e2630029ebfc90a34d928dL34-R37](https://github.com/pagopa///issues/diff-0d7929866fd0a0ff1739854a28f9b7874d5088c003e2630029ebfc90a34d928dL34-R37) [/#diff-aa4091a20b4a8a21870dab29aa32e7fc6a235818faf9663d4f55c623920de6c0L73-R73](https://github.com/pagopa///issues/diff-aa4091a20b4a8a21870dab29aa32e7fc6a235818faf9663d4f55c623920de6c0L73-R73) [/#diff-aa4091a20b4a8a21870dab29aa32e7fc6a235818faf9663d4f55c623920de6c0L90](https://github.com/pagopa///issues/diff-aa4091a20b4a8a21870dab29aa32e7fc6a235818faf9663d4f55c623920de6c0L90) [/#diff-aa4091a20b4a8a21870dab29aa32e7fc6a235818faf9663d4f55c623920de6c0L261-L267](https://github.com/pagopa///issues/diff-aa4091a20b4a8a21870dab29aa32e7fc6a235818faf9663d4f55c623920de6c0L261-L267) [/#diff-bbcaa878d6ddd74dcce6ecdc79cdc69a9b374700bfa387a58e9553a59ead7f4dL21](https://github.com/pagopa///issues/diff-bbcaa878d6ddd74dcce6ecdc79cdc69a9b374700bfa387a58e9553a59ead7f4dL21) [/#diff-bbcaa878d6ddd74dcce6ecdc79cdc69a9b374700bfa387a58e9553a59ead7f4dL398](https://github.com/pagopa///issues/diff-bbcaa878d6ddd74dcce6ecdc79cdc69a9b374700bfa387a58e9553a59ead7f4dL398)


### Chores

* **IT-Wallet:** [[SIW-4689](https://pagopa.atlassian.net/browse/SIW-4689)] Remove unused i18n keys for IT-Wallet feature ([#8328](https://github.com/pagopa/io-app/issues/8328)) ([68f2106](https://github.com/pagopa/io-app/commit/68f210617a6c26dd3d9485c50b439915d3359ae8))
* [[IOPLT-1968](https://pagopa.atlassian.net/browse/IOPLT-1968)] Remove inert `lineBreakMode` prop applied to `Text` ([#8332](https://github.com/pagopa/io-app/issues/8332)) ([89eda49](https://github.com/pagopa/io-app/commit/89eda49336b1a99a1444d239dec3a2eaae9131c2))
* [[IOPLT-1969](https://pagopa.atlassian.net/browse/IOPLT-1969)] Replace light/dark pairs with the `theme` equivalent ([#8334](https://github.com/pagopa/io-app/issues/8334)) ([0a770a7](https://github.com/pagopa/io-app/commit/0a770a7a8a5d81fa77c30d8fa49fe198e90a9057))
* **IT-Wallet:** [[SIW-4688](https://pagopa.atlassian.net/browse/SIW-4688)] Remove i18n dynamic keys from `itwallet` feature ([#8323](https://github.com/pagopa/io-app/issues/8323)) ([5e2a679](https://github.com/pagopa/io-app/commit/5e2a67908eea98c368f3d7fa6e5448a04ba739f5)), closes [/#diff-d73a16a47d7faf22d1150e6e5f2f38ef944bf8cf9a140a5107b556d59df79c9bL96-R98](https://github.com/pagopa///issues/diff-d73a16a47d7faf22d1150e6e5f2f38ef944bf8cf9a140a5107b556d59df79c9bL96-R98) [/#diff-3bc4e74af4d99a1e7db14d10fe0116c62effc2286350ddc0d59a0369d172c066L853-R855](https://github.com/pagopa///issues/diff-3bc4e74af4d99a1e7db14d10fe0116c62effc2286350ddc0d59a0369d172c066L853-R855) [/#diff-319d16c2fcfde7c26c69e48960d0576200c7012f018c88478e50076e8ad8f705L81-L87](https://github.com/pagopa///issues/diff-319d16c2fcfde7c26c69e48960d0576200c7012f018c88478e50076e8ad8f705L81-L87) [/#diff-319d16c2fcfde7c26c69e48960d0576200c7012f018c88478e50076e8ad8f705L97-R99](https://github.com/pagopa///issues/diff-319d16c2fcfde7c26c69e48960d0576200c7012f018c88478e50076e8ad8f705L97-R99) [/#diff-319d16c2fcfde7c26c69e48960d0576200c7012f018c88478e50076e8ad8f705L109-R154](https://github.com/pagopa///issues/diff-319d16c2fcfde7c26c69e48960d0576200c7012f018c88478e50076e8ad8f705L109-R154) [/#diff-319d16c2fcfde7c26c69e48960d0576200c7012f018c88478e50076e8ad8f705L160-R170](https://github.com/pagopa///issues/diff-319d16c2fcfde7c26c69e48960d0576200c7012f018c88478e50076e8ad8f705L160-R170) [/#diff-bd1723a6fd99da196c214e33fa68bbc7177951af9c94dcb01009a3e25c870c76L83-R85](https://github.com/pagopa///issues/diff-bd1723a6fd99da196c214e33fa68bbc7177951af9c94dcb01009a3e25c870c76L83-R85) [/#diff-bd1723a6fd99da196c214e33fa68bbc7177951af9c94dcb01009a3e25c870c76L95-R104](https://github.com/pagopa///issues/diff-bd1723a6fd99da196c214e33fa68bbc7177951af9c94dcb01009a3e25c870c76L95-R104) [/#diff-bd1723a6fd99da196c214e33fa68bbc7177951af9c94dcb01009a3e25c870c76L109-R117](https://github.com/pagopa///issues/diff-bd1723a6fd99da196c214e33fa68bbc7177951af9c94dcb01009a3e25c870c76L109-R117) [/#diff-836d8b44c47cab3c51b3cd481184aaf933a0799441b5fdcbb6b270563552e11bL58-R124](https://github.com/pagopa///issues/diff-836d8b44c47cab3c51b3cd481184aaf933a0799441b5fdcbb6b270563552e11bL58-R124) [/#diff-836d8b44c47cab3c51b3cd481184aaf933a0799441b5fdcbb6b270563552e11bL72-R164](https://github.com/pagopa///issues/diff-836d8b44c47cab3c51b3cd481184aaf933a0799441b5fdcbb6b270563552e11bL72-R164) [/#diff-836d8b44c47cab3c51b3cd481184aaf933a0799441b5fdcbb6b270563552e11bL126-R194](https://github.com/pagopa///issues/diff-836d8b44c47cab3c51b3cd481184aaf933a0799441b5fdcbb6b270563552e11bL126-R194) [/#diff-6699b7ba44c5b90bc49aa4344bffc74e7c974c25fe91fca4ab9855a7e0561b1eL13-R13](https://github.com/pagopa///issues/diff-6699b7ba44c5b90bc49aa4344bffc74e7c974c25fe91fca4ab9855a7e0561b1eL13-R13) [/#diff-6699b7ba44c5b90bc49aa4344bffc74e7c974c25fe91fca4ab9855a7e0561b1eL63-R123](https://github.com/pagopa///issues/diff-6699b7ba44c5b90bc49aa4344bffc74e7c974c25fe91fca4ab9855a7e0561b1eL63-R123) [/#diff-6699b7ba44c5b90bc49aa4344bffc74e7c974c25fe91fca4ab9855a7e0561b1eL99-R133](https://github.com/pagopa///issues/diff-6699b7ba44c5b90bc49aa4344bffc74e7c974c25fe91fca4ab9855a7e0561b1eL99-R133) [/#diff-69b0a7b5cf2e276f9e50ac09d49de0cacb7690a78a810282fc16e949d66f9885L84-R96](https://github.com/pagopa///issues/diff-69b0a7b5cf2e276f9e50ac09d49de0cacb7690a78a810282fc16e949d66f9885L84-R96) [/#diff-69b0a7b5cf2e276f9e50ac09d49de0cacb7690a78a810282fc16e949d66f9885L102-R110](https://github.com/pagopa///issues/diff-69b0a7b5cf2e276f9e50ac09d49de0cacb7690a78a810282fc16e949d66f9885L102-R110) [/#diff-e9cf9b8fa9971f8b4d95bc877feda2d4fd70e32f7f0561546234834d61838d76L132-R133](https://github.com/pagopa///issues/diff-e9cf9b8fa9971f8b4d95bc877feda2d4fd70e32f7f0561546234834d61838d76L132-R133) [/#diff-e9cf9b8fa9971f8b4d95bc877feda2d4fd70e32f7f0561546234834d61838d76L194-R194](https://github.com/pagopa///issues/diff-e9cf9b8fa9971f8b4d95bc877feda2d4fd70e32f7f0561546234834d61838d76L194-R194)

## [3.37.0-rc.9](https://github.com/pagopa/io-app/compare/3.37.0-rc.8...3.37.0-rc.9) (2026-07-20)


### Features

* **IT-Wallet:** [[SIW-4157](https://pagopa.atlassian.net/browse/SIW-4157)] Track wallet list credentials ([#8102](https://github.com/pagopa/io-app/issues/8102)) ([91b3dc5](https://github.com/pagopa/io-app/commit/91b3dc553e233d40ab386ada99eb70552d4a9fcf))
* [[SIW-4472](https://pagopa.atlassian.net/browse/SIW-4472)] add mixpanel events for proximity flow - part 1 ([#8303](https://github.com/pagopa/io-app/issues/8303)) ([febfee4](https://github.com/pagopa/io-app/commit/febfee427d7b343fc3c393efcb850ed3a90b0c8a))
* **IT Wallet:** [[SIW-4638](https://pagopa.atlassian.net/browse/SIW-4638),[SIW-4678](https://pagopa.atlassian.net/browse/SIW-4678)] Hide L2-fallback engagement banner for non-ITW-eligible users ([#8308](https://github.com/pagopa/io-app/issues/8308)) ([2ce0d5d](https://github.com/pagopa/io-app/commit/2ce0d5d217a18f1fcf10fc50ccc56d96bcb9b8a9))


### Bug Fixes

* [[IOCOM-3272](https://pagopa.atlassian.net/browse/IOCOM-3272)] thirdPartyById selector caching regression ([#8330](https://github.com/pagopa/io-app/issues/8330)) ([56e2580](https://github.com/pagopa/io-app/commit/56e2580f4640141e553f5fb1f23c887e9b1c1456))


### Chores

* **IT-Wallet:** [[SIW-4514](https://pagopa.atlassian.net/browse/SIW-4514)] Align IT Wallet offline features ([#8228](https://github.com/pagopa/io-app/issues/8228)) ([d242319](https://github.com/pagopa/io-app/commit/d24231980da20249557231257c5bd434c45f16e9))
* **IT-Wallet:** [[SIW-4622](https://pagopa.atlassian.net/browse/SIW-4622)] Re-enable `usePreventScreenCapture` ([#8281](https://github.com/pagopa/io-app/issues/8281)) ([d4bb585](https://github.com/pagopa/io-app/commit/d4bb585dcbc75577d7b0cd8f1353f05b08db3fc4)), closes [pagopa/io-app#8264](https://github.com/pagopa/io-app/issues/8264)
* [[IOAPPX-523](https://pagopa.atlassian.net/browse/IOAPPX-523)] Remove unused assets ([#8322](https://github.com/pagopa/io-app/issues/8322)) ([4cc98d5](https://github.com/pagopa/io-app/commit/4cc98d5e196735f2ae1883bfc24cd4cf5d663f80))
* [[IOCOM-3130](https://pagopa.atlassian.net/browse/IOCOM-3130)] removal of `MessageMarkdown` ([#8319](https://github.com/pagopa/io-app/issues/8319)) ([d9a3d92](https://github.com/pagopa/io-app/commit/d9a3d92c1c74473499bec13ec6d60c86a47d54ec))
* [[IOPLT-1945](https://pagopa.atlassian.net/browse/IOPLT-1945)] Enforce ESLint `no-dynamic-delete` rule as error ([#8244](https://github.com/pagopa/io-app/issues/8244)) ([63bc617](https://github.com/pagopa/io-app/commit/63bc6176f1899122d9ab3ae169b6c0772ab2cb61))
* **IT-Wallet:** [[SIW-4669](https://pagopa.atlassian.net/browse/SIW-4669)] Re-enable PRE env status banner ([#8290](https://github.com/pagopa/io-app/issues/8290)) ([b3d724c](https://github.com/pagopa/io-app/commit/b3d724cdcfca1cb64a5d43fb70d9558b4d067c49)), closes [pagopa/io-app#8284](https://github.com/pagopa/io-app/issues/8284)

## [3.37.0-rc.8](https://github.com/pagopa/io-app/compare/3.37.0-rc.7...3.37.0-rc.8) (2026-07-17)


### Features

* [[IOCOM-3242](https://pagopa.atlassian.net/browse/IOCOM-3242)] message not found error screen tracking ([#8307](https://github.com/pagopa/io-app/issues/8307)) ([acc2ff9](https://github.com/pagopa/io-app/commit/acc2ff96beb9052e577613f638851e86904fef9e))
* [[IOCOM-3255](https://pagopa.atlassian.net/browse/IOCOM-3255)] message attachments expiration alert ([#8304](https://github.com/pagopa/io-app/issues/8304)) ([9de013a](https://github.com/pagopa/io-app/commit/9de013ab31832823474e524369a8113f81476f8d))


### Bug Fixes

* **IT-Wallet:** fix wallet home scroll view centering ([#8327](https://github.com/pagopa/io-app/issues/8327)) ([87672af](https://github.com/pagopa/io-app/commit/87672afe9bcb94bd2d0662cf318778d492d25ad1))


### Chores

* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Update `io-react-native-wallet` to v3.6.3 ([#8324](https://github.com/pagopa/io-app/issues/8324)) ([97418eb](https://github.com/pagopa/io-app/commit/97418ebb9a6f46d5bbece83da934a048415839b2))
* [[IOAPPX-520](https://pagopa.atlassian.net/browse/IOAPPX-520)] Tidy up fastlane files ([#8318](https://github.com/pagopa/io-app/issues/8318)) ([624303d](https://github.com/pagopa/io-app/commit/624303dd9074b0b470a156ba1ed42b38c8721426))
* [[IOCOM-3268](https://pagopa.atlassian.net/browse/IOCOM-3268)] SEND messages attachments alert ([#8305](https://github.com/pagopa/io-app/issues/8305)) ([7313cc8](https://github.com/pagopa/io-app/commit/7313cc88349abf8c0c283913c891f9edf4c44100))
* [[IOPLT-1960](https://pagopa.atlassian.net/browse/IOPLT-1960)] Consolidate screens by using the most suitable screen templates ([#8315](https://github.com/pagopa/io-app/issues/8315)) ([2267931](https://github.com/pagopa/io-app/commit/2267931cec2695b4fd5a7cd06313986ca9df2693))
* [[IOPLT-1962](https://pagopa.atlassian.net/browse/IOPLT-1962)] removed unused `makeFontStyleObject` ([#8312](https://github.com/pagopa/io-app/issues/8312)) ([c0ce773](https://github.com/pagopa/io-app/commit/c0ce773a939bd8ab4091dcd0c1e158dcf9d1f8bf))

## [3.37.0-rc.7](https://github.com/pagopa/io-app/compare/3.37.0-rc.6...3.37.0-rc.7) (2026-07-16)


### Features

* **CI:** [[IOAPPX-517](https://pagopa.atlassian.net/browse/IOAPPX-517)] Add ESLint plugin for i18n hygiene ([#8229](https://github.com/pagopa/io-app/issues/8229)) ([80dbf80](https://github.com/pagopa/io-app/commit/80dbf80ebada1f983f209fc98bee777aea0c8e55))


### Bug Fixes

* **IT-Wallet:** MDL skeu card data mappings ([#8316](https://github.com/pagopa/io-app/issues/8316)) ([6582567](https://github.com/pagopa/io-app/commit/6582567397f38abbabc3cfb43d31892d0c13f946))


### Chores

* Update translations from Lokalise ([#8310](https://github.com/pagopa/io-app/issues/8310)) ([addf732](https://github.com/pagopa/io-app/commit/addf732bf9054cdbb6c785cb8c7ce90853739413))
* **IT-Wallet:** [[SIW-4650](https://pagopa.atlassian.net/browse/SIW-4650)] Remove "Richiedi assistenza" CTA for valid IT-Wallet lifecycle ([#8293](https://github.com/pagopa/io-app/issues/8293)) ([b89ef76](https://github.com/pagopa/io-app/commit/b89ef76a8635ced3e411a0a9877d813ed99ea6f2))
* [[IOAPPX-514](https://pagopa.atlassian.net/browse/IOAPPX-514)] Remove weekly job for outdated dependencies ([#7998](https://github.com/pagopa/io-app/issues/7998)) ([013f336](https://github.com/pagopa/io-app/commit/013f33646601af9448726ccbc888a5eccabc9f2b))

## [3.37.0-rc.6](https://github.com/pagopa/io-app/compare/3.37.0-rc.5...3.37.0-rc.6) (2026-07-15)


### Features

* [[IOCOM-3243](https://pagopa.atlassian.net/browse/IOCOM-3243)] FP-TS removal from messages' reducers ([#8234](https://github.com/pagopa/io-app/issues/8234)) ([172e9e3](https://github.com/pagopa/io-app/commit/172e9e30e116045033127568268227b8c2a5346b))
* **IT-Wallet:** [[SIW-4177](https://pagopa.atlassian.net/browse/SIW-4177)] Track third channel credentials ([#8082](https://github.com/pagopa/io-app/issues/8082)) ([faf2847](https://github.com/pagopa/io-app/commit/faf2847a4c2f0b61b8f6e28dc71dad9eb9bd57c1))
* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] remove @ChrisMattew from codeowners ([#8225](https://github.com/pagopa/io-app/issues/8225)) ([be024cd](https://github.com/pagopa/io-app/commit/be024cdbb33b79168a051e128a6b416b31d4803b))


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] fix margin ([#8309](https://github.com/pagopa/io-app/issues/8309)) ([935a516](https://github.com/pagopa/io-app/commit/935a516a596297267bc566798f320a35ab6b71d1))
* **IT-Wallet:** [[SIW-4556](https://pagopa.atlassian.net/browse/SIW-4556)] Handle NFC presence in identification mode selection ([#8239](https://github.com/pagopa/io-app/issues/8239)) ([716c778](https://github.com/pagopa/io-app/commit/716c778142b757a8ac36b9e758702a83c842aadd))
* **IT-Wallet:** [[SIW-4606](https://pagopa.atlassian.net/browse/SIW-4606)] Prevent blank Skia background on screen transition by remounting Canvas ([#8285](https://github.com/pagopa/io-app/issues/8285)) ([2db62a6](https://github.com/pagopa/io-app/commit/2db62a6cf8bec9665cbc3ed3d3a7244bf940c7e9))


### Chores

* [[IOAPPX-519](https://pagopa.atlassian.net/browse/IOAPPX-519)] Remove cie button check script ([#8301](https://github.com/pagopa/io-app/issues/8301)) ([dc89673](https://github.com/pagopa/io-app/commit/dc8967384383edf83d1d00fba5edec684ffc884c))
* [[IOCOM-3245](https://pagopa.atlassian.net/browse/IOCOM-3245)] messagePrecondition reducer FP-TS removal ([#8226](https://github.com/pagopa/io-app/issues/8226)) ([e008ad9](https://github.com/pagopa/io-app/commit/e008ad9a99a9c2292a1de4c14a0786704d8b9747))
* [[IOPLT-1777](https://pagopa.atlassian.net/browse/IOPLT-1777)] Add new `eslint` rules ([#8038](https://github.com/pagopa/io-app/issues/8038)) ([793327c](https://github.com/pagopa/io-app/commit/793327cd2105a4c9bc4f045bb08cce005b1e41b5))
* [[IOPLT-1906](https://pagopa.atlassian.net/browse/IOPLT-1906)] Replace legacy shadow with `boxShadow` in the DS components ([#8221](https://github.com/pagopa/io-app/issues/8221)) ([2503879](https://github.com/pagopa/io-app/commit/2503879783df6513fe36f38622cb646b71404321))

## [3.37.0-rc.5](https://github.com/pagopa/io-app/compare/3.37.0-rc.4...3.37.0-rc.5) (2026-07-14)


### Features

* [[IOPID-4088](https://pagopa.atlassian.net/browse/IOPID-4088)] Add Alessandra Lerteri to codeowners ([#8295](https://github.com/pagopa/io-app/issues/8295)) ([ee4dafb](https://github.com/pagopa/io-app/commit/ee4dafb689bba44913e16c9cf36887d201f9bac9))


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Adjust IT-Wallet activation feedback banner margins in success screen ([#8291](https://github.com/pagopa/io-app/issues/8291)) ([b2fb671](https://github.com/pagopa/io-app/commit/b2fb6713ed312649c097086947b45e1659235d26))
* [[IEL-679](https://pagopa.atlassian.net/browse/IEL-679)] MP tracking for PAYMENT_FEE_SELECTION and PAYMENT_FEE_SELECTED events ([#8265](https://github.com/pagopa/io-app/issues/8265)) ([84b9530](https://github.com/pagopa/io-app/commit/84b953046c6666ce0299749ebddc68ae0442ca99))


### Chores

* [[IOPLT-1927](https://pagopa.atlassian.net/browse/IOPLT-1927)] Enable `perfectionist` rules included in `@pagopa/eslint-config` ([#8210](https://github.com/pagopa/io-app/issues/8210)) ([b3d1414](https://github.com/pagopa/io-app/commit/b3d141427de7f8d917e37b2c378505bd8bb989d3))
* [[SIW-3657](https://pagopa.atlassian.net/browse/SIW-3657)] `@pagopa/io-app-design-system` bump 8.1.0 + fix OTPInput value accessibility across the app ([#8231](https://github.com/pagopa/io-app/issues/8231)) ([74fd0a3](https://github.com/pagopa/io-app/commit/74fd0a3a45d88a4fda059d9a4a615db794e699cf))

## [3.37.0-rc.4](https://github.com/pagopa/io-app/compare/3.37.0-rc.3...3.37.0-rc.4) (2026-07-14)


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Fix Proximity QR Code shadow and header transparency ([#8287](https://github.com/pagopa/io-app/issues/8287)) ([e6bb933](https://github.com/pagopa/io-app/commit/e6bb9337856e33dbd181b09b2503372f7962c171))


### Chores

* **IT-Wallet:** [[SIW-4649](https://pagopa.atlassian.net/browse/SIW-4649)] Remove credentials upgrade intro screen ([#8288](https://github.com/pagopa/io-app/issues/8288)) ([a0fb5b8](https://github.com/pagopa/io-app/commit/a0fb5b848a9bae73914b7bae8a1ac48594a4c9ed)), closes [/#diff-51baad308d36cfff5a54403fee378b30d8886031cf6e5944c51ada74c2d06564L1-L33](https://github.com/pagopa///issues/diff-51baad308d36cfff5a54403fee378b30d8886031cf6e5944c51ada74c2d06564L1-L33) [/#diff-e40748eed356fcfe6f43356df2bbac0e95ddaea0857592522dddaa024699ba31L37](https://github.com/pagopa///issues/diff-e40748eed356fcfe6f43356df2bbac0e95ddaea0857592522dddaa024699ba31L37) [/#diff-e40748eed356fcfe6f43356df2bbac0e95ddaea0857592522dddaa024699ba31L267-L271](https://github.com/pagopa///issues/diff-e40748eed356fcfe6f43356df2bbac0e95ddaea0857592522dddaa024699ba31L267-L271) [/#diff-a06ba13a569e2140cabcceebc1459929f03aed9e80dbcb74926b81518ad0bf39L238-L243](https://github.com/pagopa///issues/diff-a06ba13a569e2140cabcceebc1459929f03aed9e80dbcb74926b81518ad0bf39L238-L243) [/#diff-b8d89305174de50846c7251d432e3526cf61727e2c23ef5b4c7125219855278cL82](https://github.com/pagopa///issues/diff-b8d89305174de50846c7251d432e3526cf61727e2c23ef5b4c7125219855278cL82)
* [[IOPLT-1937](https://pagopa.atlassian.net/browse/IOPLT-1937)] Remove unused keys via `py` script, prevent empty ones via new test ([#8227](https://github.com/pagopa/io-app/issues/8227)) ([0d5096e](https://github.com/pagopa/io-app/commit/0d5096e80cfd51817f705b6dbda2b8c29b2958b3))
* **IT-Wallet:** [[SIW-4668](https://pagopa.atlassian.net/browse/SIW-4668)] Update proximity CTA label ([#8286](https://github.com/pagopa/io-app/issues/8286)) ([7e58a08](https://github.com/pagopa/io-app/commit/7e58a08f442cf2ac1ce56c54469099a05890cb23))
* **IT-Wallet:** [[SIW-4669](https://pagopa.atlassian.net/browse/SIW-4669)] Temporarily disable PRE env status banner ([#8284](https://github.com/pagopa/io-app/issues/8284)) ([55a7469](https://github.com/pagopa/io-app/commit/55a7469d2624f05efbce31ac1df6652bcae482d9))

## [3.37.0-rc.3](https://github.com/pagopa/io-app/compare/3.37.0-rc.2...3.37.0-rc.3) (2026-07-13)


### Features

* **IT-Wallet:** [[SIW-4267](https://pagopa.atlassian.net/browse/SIW-4267),[SIW-4268](https://pagopa.atlassian.net/browse/SIW-4268),[SIW-4604](https://pagopa.atlassian.net/browse/SIW-4604)] Add Mixpanel tracking for Age Verification credential ([#8249](https://github.com/pagopa/io-app/issues/8249)) ([ffa7e75](https://github.com/pagopa/io-app/commit/ffa7e7575111ddb80e5ed99e667afcdd87295cbc))
* **IT-Wallet:** [[SIW-4639](https://pagopa.atlassian.net/browse/SIW-4639)] Add loading indicator to continue button in credential offer intro screen ([#8282](https://github.com/pagopa/io-app/issues/8282)) ([128187e](https://github.com/pagopa/io-app/commit/128187e1ac8a30df3009c822a2eb5cb8670873c0))


### Bug Fixes

* [[IEL-685](https://pagopa.atlassian.net/browse/IEL-685)] Added logic to poll the app's status in the FCI flow ([#8260](https://github.com/pagopa/io-app/issues/8260)) ([b4490c6](https://github.com/pagopa/io-app/commit/b4490c62bcf901a672e21d8f89257e3069518912))

## [3.37.0-rc.2](https://github.com/pagopa/io-app/compare/3.37.0-rc.1...3.37.0-rc.2) (2026-07-13)


### Chores

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Disable `usePreventScreenCapture` ([#8264](https://github.com/pagopa/io-app/issues/8264)) ([1010669](https://github.com/pagopa/io-app/commit/1010669fc220831bc30d1ebd9c69eb08808b0bfa))

## [3.37.0-rc.1](https://github.com/pagopa/io-app/compare/3.37.0-rc.0...3.37.0-rc.1) (2026-07-10)


### Bug Fixes

* **IT-Wallet:** [[SIW-4652](https://pagopa.atlassian.net/browse/SIW-4652)] Fix tour guide visibility issue ([#8272](https://github.com/pagopa/io-app/issues/8272)) ([0ac8e75](https://github.com/pagopa/io-app/commit/0ac8e75b15bd458d9a38df6a46cba80591036c33))

## [3.37.0-rc.0](https://github.com/pagopa/io-app/compare/3.36.0-rc.14...3.37.0-rc.0) (2026-07-10)

## [3.36.0-rc.14](https://github.com/pagopa/io-app/compare/3.36.0-rc.13...3.36.0-rc.14) (2026-07-10)


### Bug Fixes

* [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] remove bg task registration ([#8268](https://github.com/pagopa/io-app/issues/8268)) ([398145e](https://github.com/pagopa/io-app/commit/398145e21ced973818ab0b5fb61444c6f8c29e2c))

## [3.36.0-rc.13](https://github.com/pagopa/io-app/compare/3.36.0-rc.12...3.36.0-rc.13) (2026-07-10)


### Features

* **IT-Wallet:** [[SIW-4035](https://pagopa.atlassian.net/browse/SIW-4035)] PAR credential offer ([#8113](https://github.com/pagopa/io-app/issues/8113)) ([5618546](https://github.com/pagopa/io-app/commit/561854665821aa210e4c8571bf3fad9f93aa3849))
* **IT-Wallet:** [[SIW-4341](https://pagopa.atlassian.net/browse/SIW-4341)] Error on CIE inconsistent with login data ([#8183](https://github.com/pagopa/io-app/issues/8183)) ([3219bf0](https://github.com/pagopa/io-app/commit/3219bf06ff2e0980d1345c64160415b776589f00))


### Chores

* **IT-Wallet:** [[SIW-4622](https://pagopa.atlassian.net/browse/SIW-4622)] Re-eanble `usePreventScreenCapture` ([#8258](https://github.com/pagopa/io-app/issues/8258)) ([a95539a](https://github.com/pagopa/io-app/commit/a95539a2b6af07493a9a1b0aedf623c1b0af6003)), closes [pagopa/io-app#8257](https://github.com/pagopa/io-app/issues/8257)
* [[IOPLT-1948](https://pagopa.atlassian.net/browse/IOPLT-1948)] Restrict application of `jest/expect-expect` ESLint rule ([#8254](https://github.com/pagopa/io-app/issues/8254)) ([f8c2988](https://github.com/pagopa/io-app/commit/f8c29888cdf54e87c585fd35a5ad706290f9146b))

## [3.36.0-rc.12](https://github.com/pagopa/io-app/compare/3.36.0-rc.11...3.36.0-rc.12) (2026-07-10)

## [3.36.0-rc.11](https://github.com/pagopa/io-app/compare/3.36.0-rc.10...3.36.0-rc.11) (2026-07-09)


### Features

* **IT-Wallet:** [[SIW-4384](https://pagopa.atlassian.net/browse/SIW-4384),[SIW-4483](https://pagopa.atlassian.net/browse/SIW-4483)] Add Qualtrics survey entry points for eID and credential flows ([#8170](https://github.com/pagopa/io-app/issues/8170)) ([0e92db0](https://github.com/pagopa/io-app/commit/0e92db0f9f5131449090862131fd7d450982a833))
* **IT-Wallet:** [[SIW-4621](https://pagopa.atlassian.net/browse/SIW-4621)] Add Status List repository ([#8255](https://github.com/pagopa/io-app/issues/8255)) ([69f2bb5](https://github.com/pagopa/io-app/commit/69f2bb532bc015ded6b70a9789b84e4ede84ed58))


### Bug Fixes

* **IT-Wallet:** [[SIW-4616](https://pagopa.atlassian.net/browse/SIW-4616)] Display credential intro screen before issuance  ([#8247](https://github.com/pagopa/io-app/issues/8247)) ([fd8f397](https://github.com/pagopa/io-app/commit/fd8f397bd269996bc00b5110398fcb295ae7111d))


### Chores

* [[IEL-684](https://pagopa.atlassian.net/browse/IEL-684)]] Fci's retry now check signature request status ([#8251](https://github.com/pagopa/io-app/issues/8251)) ([2a05114](https://github.com/pagopa/io-app/commit/2a0511413a8608f127debead5624c48bc20c4841))
* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] update @pagopa/io-react-native-wallet to version 3.6.2 ([#8259](https://github.com/pagopa/io-app/issues/8259)) ([f36f1e1](https://github.com/pagopa/io-app/commit/f36f1e13fbca93b31787e1922ecd2d3bad967e57))
* **IT-Wallet:** [[SIW-4427](https://pagopa.atlassian.net/browse/SIW-4427)] Enhance IT-Wallet upgrade flow steps ([#8172](https://github.com/pagopa/io-app/issues/8172)) ([df1cc4a](https://github.com/pagopa/io-app/commit/df1cc4a3a76dd1487d6247a3a5278db7943074da))
* [[IOPLT-1947](https://pagopa.atlassian.net/browse/IOPLT-1947)] Enforce ESLint `no-non-null-assertion` rule as error ([#8250](https://github.com/pagopa/io-app/issues/8250)) ([7fde216](https://github.com/pagopa/io-app/commit/7fde216f26332fe1d9ad97ccd836528559d6694e))

## [3.36.0-rc.10](https://github.com/pagopa/io-app/compare/3.36.0-rc.9...3.36.0-rc.10) (2026-07-08)


### Features

* [[IOCOM-3240](https://pagopa.atlassian.net/browse/IOCOM-3240)] addition of FSE banner  ([#8252](https://github.com/pagopa/io-app/issues/8252)) ([dfba458](https://github.com/pagopa/io-app/commit/dfba458498e535d9f02f6a35139829c919318bd0))
* **IT-Wallet:** [[SIW-4475](https://pagopa.atlassian.net/browse/SIW-4475)] Update tour guide steps copy ([#8209](https://github.com/pagopa/io-app/issues/8209)) ([aad67c0](https://github.com/pagopa/io-app/commit/aad67c095b7aefb82aab85fb0331421ffb058032))


### Bug Fixes

* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Update re-activation banner navigation to use `navigateToDiscoveryScreen` ([#8240](https://github.com/pagopa/io-app/issues/8240)) ([30ca466](https://github.com/pagopa/io-app/commit/30ca466ccea891cc3884a5489973f420d5a962f2))


### Chores

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Disable `usePreventScreenCapture` ([#8257](https://github.com/pagopa/io-app/issues/8257)) ([19b4370](https://github.com/pagopa/io-app/commit/19b4370b1c880a7bc38f45728b9bf91b77321ce7))
* [[IOPLT-1943](https://pagopa.atlassian.net/browse/IOPLT-1943)] Enforce ESLint `no-unused-vars` rule as error ([#8241](https://github.com/pagopa/io-app/issues/8241)) ([bbd1df6](https://github.com/pagopa/io-app/commit/bbd1df6d89588123247b2b25d29e865e288d3cde))
* [[IOPLT-1944](https://pagopa.atlassian.net/browse/IOPLT-1944)] Enforce ESLint `no-inferrable-types` rule as error ([#8242](https://github.com/pagopa/io-app/issues/8242)) ([ae156d2](https://github.com/pagopa/io-app/commit/ae156d25bbb2577c3c33978cc6a49aec2607a555))
* [[IOPLT-1945](https://pagopa.atlassian.net/browse/IOPLT-1945)] Enforce ESLint `no-empty-function` rule as error ([#8245](https://github.com/pagopa/io-app/issues/8245)) ([9c5c789](https://github.com/pagopa/io-app/commit/9c5c7890070c0ec042ee2ea39021196b52b27e67))

## [3.36.0-rc.9](https://github.com/pagopa/io-app/compare/3.36.0-rc.8...3.36.0-rc.9) (2026-07-07)


### Features

* **IT-Wallet:** [[SIW-4551](https://pagopa.atlassian.net/browse/SIW-4551)] Align credential offer intro screen to catalogue intro screen ([#8243](https://github.com/pagopa/io-app/issues/8243)) ([7cce544](https://github.com/pagopa/io-app/commit/7cce5449aa85565b7088b482575a00c2a689243c))

## [3.36.0-rc.8](https://github.com/pagopa/io-app/compare/3.36.0-rc.7...3.36.0-rc.8) (2026-07-07)


### Features

* **IT-Wallet:** [[SIW-4084](https://pagopa.atlassian.net/browse/SIW-4084)] Implement `expo-background-task` for Status List background fetch ([#8233](https://github.com/pagopa/io-app/issues/8233)) ([ac5a4bc](https://github.com/pagopa/io-app/commit/ac5a4bc331bd4fbe1e471bcbec2b726e2182bb1b)), closes [/#diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519R96-R98](https://github.com/pagopa///issues/diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519R96-R98) [/#diff-e70329c240cbde250c4cf9499d16af44da3323edee966f9c4c2c55385da47008R137-R143](https://github.com/pagopa///issues/diff-e70329c240cbde250c4cf9499d16af44da3323edee966f9c4c2c55385da47008R137-R143) [/#diff-6701f6e68eb818df064691dfe50a2070f5af1dd45c5299c8299782d934a668f3R525](https://github.com/pagopa///issues/diff-6701f6e68eb818df064691dfe50a2070f5af1dd45c5299c8299782d934a668f3R525) [/#diff-6701f6e68eb818df064691dfe50a2070f5af1dd45c5299c8299782d934a668f3R544](https://github.com/pagopa///issues/diff-6701f6e68eb818df064691dfe50a2070f5af1dd45c5299c8299782d934a668f3R544) [/#diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31L16-R39](https://github.com/pagopa///issues/diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31L16-R39) [/#diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31R100-R103](https://github.com/pagopa///issues/diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31R100-R103) [/#diff-0b5810437eae8d523f9eb8c78aa8cb99d0034002e508c44e577badeb12c64034R1-R52](https://github.com/pagopa///issues/diff-0b5810437eae8d523f9eb8c78aa8cb99d0034002e508c44e577badeb12c64034R1-R52) [/#diff-e151b993d63bb2047f84910631be5f4976d0649c92d3cbb51b57fa3b1d1150faL47-R51](https://github.com/pagopa///issues/diff-e151b993d63bb2047f84910631be5f4976d0649c92d3cbb51b57fa3b1d1150faL47-R51) [/#diff-f3ba0db1a86822542f174ba66345e5b92234c0b90117445fbc0be8c16985be35R1-R26](https://github.com/pagopa///issues/diff-f3ba0db1a86822542f174ba66345e5b92234c0b90117445fbc0be8c16985be35R1-R26) [/#diff-c03472a911a4d4c33a562ca97db11c2d14896c4627003956c1579f90c1d57d7dR1-R132](https://github.com/pagopa///issues/diff-c03472a911a4d4c33a562ca97db11c2d14896c4627003956c1579f90c1d57d7dR1-R132) [/#diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6L8-R14](https://github.com/pagopa///issues/diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6L8-R14) [/#diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6R28-R39](https://github.com/pagopa///issues/diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6R28-R39) [/#diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6L45-R119](https://github.com/pagopa///issues/diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6L45-R119)

## [3.36.0-rc.7](https://github.com/pagopa/io-app/compare/3.36.0-rc.6...3.36.0-rc.7) (2026-07-06)


### Bug Fixes

* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Credentials catalog, claims display, mdoc verification ([#8236](https://github.com/pagopa/io-app/issues/8236)) ([bf8a20d](https://github.com/pagopa/io-app/commit/bf8a20d34e8e8ee551c76451e27015d1ac21e04a))


### Chores

* **IT-Wallet:** [[SIW-3612](https://pagopa.atlassian.net/browse/SIW-3612)] Display proximity CTA in all mdoc credentials detail screen ([#8237](https://github.com/pagopa/io-app/issues/8237)) ([6844f51](https://github.com/pagopa/io-app/commit/6844f51196c8f88213b597b42db58f43cb78c2e7))
* [[IOPLT-1751](https://pagopa.atlassian.net/browse/IOPLT-1751)] Add `@pagopa/eslint-config` to the `eslint` configuration ([#7992](https://github.com/pagopa/io-app/issues/7992)) ([a02a0f6](https://github.com/pagopa/io-app/commit/a02a0f68e2ca048d9b25dfa3bb02edda6c8c7276))

## [3.36.0-rc.6](https://github.com/pagopa/io-app/compare/3.36.0-rc.5...3.36.0-rc.6) (2026-07-03)


### Chores

* **IT-Wallet:** [[SIW-4545](https://pagopa.atlassian.net/browse/SIW-4545)] Handle navigation for skeumorphic credentials ([#8222](https://github.com/pagopa/io-app/issues/8222)) ([590562f](https://github.com/pagopa/io-app/commit/590562fa954f1bdee6675936483ad67467a3c1a3))

## [3.36.0-rc.5](https://github.com/pagopa/io-app/compare/3.36.0-rc.4...3.36.0-rc.5) (2026-07-02)


### Features

* **IT-Wallet:** [[SIW-4149](https://pagopa.atlassian.net/browse/SIW-4149)] Credential offer from third channel ([#8047](https://github.com/pagopa/io-app/issues/8047)) ([ff2012a](https://github.com/pagopa/io-app/commit/ff2012a05e6d0840349b409ac80b0d21e34ed1b1))
* **IT-Wallet:** [[SIW-4430](https://pagopa.atlassian.net/browse/SIW-4430)] Automatic specs version: 1.0 for Documenti su IO, 1.3 for IT-Wallet ([#8184](https://github.com/pagopa/io-app/issues/8184)) ([d669b5e](https://github.com/pagopa/io-app/commit/d669b5e9ad55b154f49aae8bbde1fd7e34aea78a))


### Bug Fixes

* **IT-Wallet:** [[SIW-4550](https://pagopa.atlassian.net/browse/SIW-4550)] Fix mdoc credential remote presentation ([#8219](https://github.com/pagopa/io-app/issues/8219)) ([e7787c2](https://github.com/pagopa/io-app/commit/e7787c2ef8de02170cf1a4ceb516562edb5d58e0))


### Chores

* **IT-Wallet:** [[SIW-4345](https://pagopa.atlassian.net/browse/SIW-4345)] Remove IT-Wallet simplified activation ([#8160](https://github.com/pagopa/io-app/issues/8160)) ([79da850](https://github.com/pagopa/io-app/commit/79da8507e93250fb9b19c0626c8a67d80e2e33f3))
* [[IEL-671](https://pagopa.atlassian.net/browse/IEL-671),[IEL-672](https://pagopa.atlassian.net/browse/IEL-672)] changed useFciCheckService bottomsheet and copy update ([#8220](https://github.com/pagopa/io-app/issues/8220)) ([e3ac62b](https://github.com/pagopa/io-app/commit/e3ac62bdabb6f0049de9d6c2938b36103cc48c90))

## [3.36.0-rc.4](https://github.com/pagopa/io-app/compare/3.36.0-rc.3...3.36.0-rc.4) (2026-07-01)

## [3.36.0-rc.3](https://github.com/pagopa/io-app/compare/3.36.0-rc.2...3.36.0-rc.3) (2026-06-30)


### Features

* **IT-Wallet:** [[SIW-4183](https://pagopa.atlassian.net/browse/SIW-4183)] Add batch issuance to ITW and enable AV credential ([#8180](https://github.com/pagopa/io-app/issues/8180)) ([49ec5f8](https://github.com/pagopa/io-app/commit/49ec5f84e77aface1a5105feb52909893900fc97))
* **IT-Wallet:** [[SIW-4428](https://pagopa.atlassian.net/browse/SIW-4428),[SIW-4452](https://pagopa.atlassian.net/browse/SIW-4452)] Update credential handling in catalogue and onboarding components ([#8190](https://github.com/pagopa/io-app/issues/8190)) ([cf279ab](https://github.com/pagopa/io-app/commit/cf279abe2192335d03413164aaa641e91b845eb0))
* **IT-Wallet:** [[SIW-4488](https://pagopa.atlassian.net/browse/SIW-4488)] Update engagement banner and TYP copy for IT-Wallet flows ([#8205](https://github.com/pagopa/io-app/issues/8205)) ([6a4bbd7](https://github.com/pagopa/io-app/commit/6a4bbd7bda77dfde40418c6a055e379755f0a886))


### Bug Fixes

* [[IEL-632](https://pagopa.atlassian.net/browse/IEL-632),[IEL-631](https://pagopa.atlassian.net/browse/IEL-631),[IEL-668](https://pagopa.atlassian.net/browse/IEL-668)] FciLoginL3Screen centering and copy ([#8206](https://github.com/pagopa/io-app/issues/8206)) ([d9ee8f9](https://github.com/pagopa/io-app/commit/d9ee8f919f060c784cba71e1c8dbabe117c67213))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] PID card spacing in wallet ([#8217](https://github.com/pagopa/io-app/issues/8217)) ([64ad391](https://github.com/pagopa/io-app/commit/64ad391fd40e15ded83b4979e4f884d0fe2dd720))


### Chores

* [[IOPLT-1460](https://pagopa.atlassian.net/browse/IOPLT-1460)] Add the new experimental redesign of `ServiceDetailsPreferences` ([#8202](https://github.com/pagopa/io-app/issues/8202)) ([3412ba8](https://github.com/pagopa/io-app/commit/3412ba8f238c1dd63a39057f2fa22b2b37b8fc4e))
* [[IOPLT-1906](https://pagopa.atlassian.net/browse/IOPLT-1906)] Replace legacy shadow style with the new `boxShadow` property ([#8216](https://github.com/pagopa/io-app/issues/8216)) ([c05d45a](https://github.com/pagopa/io-app/commit/c05d45a3fe36c377fec1979d0602842a7b89885b))

## [3.36.0-rc.2](https://github.com/pagopa/io-app/compare/3.36.0-rc.1...3.36.0-rc.2) (2026-06-29)


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Fix banners rendering in ITW home screen ([#8215](https://github.com/pagopa/io-app/issues/8215)) ([5fd4b22](https://github.com/pagopa/io-app/commit/5fd4b224bbf4106752f00c9ab7e1500d87ee6d92))
* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Replace reset with navigate in `closeIssuance` ([#8214](https://github.com/pagopa/io-app/issues/8214)) ([7386b79](https://github.com/pagopa/io-app/commit/7386b79f062a6ab89a3435d6a80f730bc8867314))

## [3.36.0-rc.1](https://github.com/pagopa/io-app/compare/3.36.0-rc.0...3.36.0-rc.1) (2026-06-26)


### Chores

* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Update IO Wallet SDK overrides ([#8212](https://github.com/pagopa/io-app/issues/8212)) ([dbc37de](https://github.com/pagopa/io-app/commit/dbc37de9bac6f0e45ba8b3cc47e42677150e2082))

## [3.36.0-rc.0](https://github.com/pagopa/io-app/compare/3.35.0-rc.10...3.36.0-rc.0) (2026-06-26)


### Chores

* **IT-Wallet:** [[SIW-4411](https://pagopa.atlassian.net/browse/SIW-4411)] expose evaluated DCQL query results in credential issuance flow ([#8200](https://github.com/pagopa/io-app/issues/8200)) ([9eae32b](https://github.com/pagopa/io-app/commit/9eae32b5ce842014f45348841e4c005c4ddee874))

## [3.35.0-rc.10](https://github.com/pagopa/io-app/compare/3.35.0-rc.9...3.35.0-rc.10) (2026-06-25)


### Features

* [[IOCOM-3171](https://pagopa.atlassian.net/browse/IOCOM-3171)] messages' details survey banner ([#8201](https://github.com/pagopa/io-app/issues/8201)) ([62eb12c](https://github.com/pagopa/io-app/commit/62eb12cfcf79e24eeace6e7852460407a0e1af8f))


### Bug Fixes

* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Catch error when canceling user authentication for eID issuance ([#8208](https://github.com/pagopa/io-app/issues/8208)) ([9ea51bd](https://github.com/pagopa/io-app/commit/9ea51bdbae65380174214b5db6675fd0a9b27aaf))


### Chores

* **IT-Wallet:** [[SIW-4481](https://pagopa.atlassian.net/browse/SIW-4481)] Add tracking for ITW privacy screen view ([#8204](https://github.com/pagopa/io-app/issues/8204)) ([7caabd4](https://github.com/pagopa/io-app/commit/7caabd4417adf12392f1e17168fef95dbc965aaa))

## [3.35.0-rc.9](https://github.com/pagopa/io-app/compare/3.35.0-rc.8...3.35.0-rc.9) (2026-06-25)


### Chores

* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] Downgrade React Navigation to version 6 ([#8198](https://github.com/pagopa/io-app/issues/8198)) ([c983253](https://github.com/pagopa/io-app/commit/c983253923eb606e6fd98ce77bea9f5c15fbd0f8))

## [3.35.0-rc.8](https://github.com/pagopa/io-app/compare/3.35.0-rc.7...3.35.0-rc.8) (2026-06-24)


### Chores

* [[IOPLT-1901](https://pagopa.atlassian.net/browse/IOPLT-1901)] Remove deprecated Jasmine `fail()` global method from `jest` tests ([#8199](https://github.com/pagopa/io-app/issues/8199)) ([cfbdb3e](https://github.com/pagopa/io-app/commit/cfbdb3e7dc66e0e24c30aa3f0e1942c716a513cf))
* [[IOPLT-1907](https://pagopa.atlassian.net/browse/IOPLT-1907)] Bump version of actions still using Node 20 ([#8203](https://github.com/pagopa/io-app/issues/8203)) ([ae2f19c](https://github.com/pagopa/io-app/commit/ae2f19c14c7bca86fb547a4d48e0a421a4f52cc0))

## [3.35.0-rc.7](https://github.com/pagopa/io-app/compare/3.35.0-rc.6...3.35.0-rc.7) (2026-06-23)


### Bug Fixes

* **IT-Wallet:** [[SIW-0000](https://pagopa.atlassian.net/browse/SIW-0000)] Deduplicate IO Wallet SDK ([#8197](https://github.com/pagopa/io-app/issues/8197)) ([4e4888a](https://github.com/pagopa/io-app/commit/4e4888a7faa97351eb572ca5884b57769b22a598))


### Chores

* **IT-Wallet:** [[SIW-4476](https://pagopa.atlassian.net/browse/SIW-4476)] Enable BLE retrieval for NFC presentment flows ([#8185](https://github.com/pagopa/io-app/issues/8185)) ([dad786e](https://github.com/pagopa/io-app/commit/dad786e030b9655baf056284934021c56a604a1a))

## [3.35.0-rc.6](https://github.com/pagopa/io-app/compare/3.35.0-rc.5...3.35.0-rc.6) (2026-06-22)


### Features

* **IT-Wallet:** [[SIW-4270](https://pagopa.atlassian.net/browse/SIW-4270)] Error on CIE inconsistent with spid login data ([#8152](https://github.com/pagopa/io-app/issues/8152)) ([6028f29](https://github.com/pagopa/io-app/commit/6028f29aff7b1ce97704286a061250c8b7ccd96c))


### Bug Fixes

* [[IEL-559](https://pagopa.atlassian.net/browse/IEL-559)] Android back in FCI flow ([#8163](https://github.com/pagopa/io-app/issues/8163)) ([3cd9fb2](https://github.com/pagopa/io-app/commit/3cd9fb24327d87044443b8004240765164050fdf))
* [[IOPLT-1900](https://pagopa.atlassian.net/browse/IOPLT-1900)] Restore limits in the `jest` config to avoid memory saturation ([#8196](https://github.com/pagopa/io-app/issues/8196)) ([5b79c33](https://github.com/pagopa/io-app/commit/5b79c339e401f47b96ed856e852a501ad623fe30))

## [3.35.0-rc.5](https://github.com/pagopa/io-app/compare/3.35.0-rc.4...3.35.0-rc.5) (2026-06-19)


### Bug Fixes

* **IT-Wallet:** [[SIW-4362](https://pagopa.atlassian.net/browse/SIW-4362)] Align presentable credentials behavior with current specs ([#8187](https://github.com/pagopa/io-app/issues/8187)) ([d9bb14b](https://github.com/pagopa/io-app/commit/d9bb14ba3082b1806122ac6360c53d627485fac1))


### Chores

* [[IOPLT-1890](https://pagopa.atlassian.net/browse/IOPLT-1890)] Add the new `react-native-bottom-sheet` (SWM) and relative playground ([#8181](https://github.com/pagopa/io-app/issues/8181)) ([6c43d53](https://github.com/pagopa/io-app/commit/6c43d53dc6fe63ffcdf7268234ca438526d96b2a))

## [3.35.0-rc.4](https://github.com/pagopa/io-app/compare/3.35.0-rc.3...3.35.0-rc.4) (2026-06-19)


### Features

* **IT-Wallet:** [[SIW-4151](https://pagopa.atlassian.net/browse/SIW-4151)] Add tracking for ITW activation with CieID L3 ([#8168](https://github.com/pagopa/io-app/issues/8168)) ([b71fcee](https://github.com/pagopa/io-app/commit/b71fceeff2a0fa1cbac0781e564845100cc33012))


### Chores

* **IT-Wallet:** [[SIW-3829](https://pagopa.atlassian.net/browse/SIW-3829)] Add accessibility announcements for accordion state changes in claims ([#8150](https://github.com/pagopa/io-app/issues/8150)) ([0b1283c](https://github.com/pagopa/io-app/commit/0b1283c9be5399f48bac3fedff4c51ae91b44f7b))
* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] Update changelog path in new version message ([#8191](https://github.com/pagopa/io-app/issues/8191)) ([3aee8d8](https://github.com/pagopa/io-app/commit/3aee8d83f64eff094dd1d631f05d74e3c923e5be))

## [3.35.0-rc.3](https://github.com/pagopa/io-app/compare/3.35.0-rc.2...3.35.0-rc.3) (2026-06-17)


### Bug Fixes

* [[IEL-000](https://pagopa.atlassian.net/browse/IEL-000)] IDPay navigation ([#8162](https://github.com/pagopa/io-app/issues/8162)) ([376a482](https://github.com/pagopa/io-app/commit/376a482b5d308e43c134296da28d82668d6f9e33))
* [[IEL-604](https://pagopa.atlassian.net/browse/IEL-604)] Prevent double request for QTSP metadata ([#8186](https://github.com/pagopa/io-app/issues/8186)) ([1959eae](https://github.com/pagopa/io-app/commit/1959eae54a8eb982b9eec5acd8680f637bd64c00))


### Chores

* [[IOCOM-3211](https://pagopa.atlassian.net/browse/IOCOM-3211)] post AllPaginated fp-ts removal cleanup refactors ([#8176](https://github.com/pagopa/io-app/issues/8176)) ([85d996b](https://github.com/pagopa/io-app/commit/85d996b28726309fb0e104167ddc6289033ab669))

## [3.35.0-rc.2](https://github.com/pagopa/io-app/compare/3.35.0-rc.1...3.35.0-rc.2) (2026-06-16)


### Features

* **IT-Wallet:** [[SIW-4084](https://pagopa.atlassian.net/browse/SIW-4084)] Implement `expo-background-task` for background wallet check ([#7973](https://github.com/pagopa/io-app/issues/7973)) ([8a86299](https://github.com/pagopa/io-app/commit/8a8629947879db339c6e291dfb5d6d4282133280)), closes [/#diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519R96-R98](https://github.com/pagopa///issues/diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519R96-R98) [/#diff-e70329c240cbde250c4cf9499d16af44da3323edee966f9c4c2c55385da47008R137-R143](https://github.com/pagopa///issues/diff-e70329c240cbde250c4cf9499d16af44da3323edee966f9c4c2c55385da47008R137-R143) [/#diff-6701f6e68eb818df064691dfe50a2070f5af1dd45c5299c8299782d934a668f3R525](https://github.com/pagopa///issues/diff-6701f6e68eb818df064691dfe50a2070f5af1dd45c5299c8299782d934a668f3R525) [/#diff-6701f6e68eb818df064691dfe50a2070f5af1dd45c5299c8299782d934a668f3R544](https://github.com/pagopa///issues/diff-6701f6e68eb818df064691dfe50a2070f5af1dd45c5299c8299782d934a668f3R544) [/#diff-10dd2581dc178023f71c4757443c768e5e1f61b3f83998c2ffacdb99740a375dR8](https://github.com/pagopa///issues/diff-10dd2581dc178023f71c4757443c768e5e1f61b3f83998c2ffacdb99740a375dR8) [/#diff-10dd2581dc178023f71c4757443c768e5e1f61b3f83998c2ffacdb99740a375dR21-R41](https://github.com/pagopa///issues/diff-10dd2581dc178023f71c4757443c768e5e1f61b3f83998c2ffacdb99740a375dR21-R41) [/#diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31L16-R39](https://github.com/pagopa///issues/diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31L16-R39) [/#diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31R100-R103](https://github.com/pagopa///issues/diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31R100-R103) [/#diff-0b5810437eae8d523f9eb8c78aa8cb99d0034002e508c44e577badeb12c64034R1-R52](https://github.com/pagopa///issues/diff-0b5810437eae8d523f9eb8c78aa8cb99d0034002e508c44e577badeb12c64034R1-R52) [/#diff-e151b993d63bb2047f84910631be5f4976d0649c92d3cbb51b57fa3b1d1150faL47-R51](https://github.com/pagopa///issues/diff-e151b993d63bb2047f84910631be5f4976d0649c92d3cbb51b57fa3b1d1150faL47-R51) [/#diff-f3ba0db1a86822542f174ba66345e5b92234c0b90117445fbc0be8c16985be35R1-R26](https://github.com/pagopa///issues/diff-f3ba0db1a86822542f174ba66345e5b92234c0b90117445fbc0be8c16985be35R1-R26) [/#diff-c03472a911a4d4c33a562ca97db11c2d14896c4627003956c1579f90c1d57d7dR1-R132](https://github.com/pagopa///issues/diff-c03472a911a4d4c33a562ca97db11c2d14896c4627003956c1579f90c1d57d7dR1-R132) [/#diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6L8-R14](https://github.com/pagopa///issues/diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6L8-R14) [/#diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6R28-R39](https://github.com/pagopa///issues/diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6R28-R39) [/#diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6L45-R119](https://github.com/pagopa///issues/diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6L45-R119)


### Chores

* **IT-Wallet:** [[SIW-3531](https://pagopa.atlassian.net/browse/SIW-3531)] Improve copy and assets on CIE reading steps ([#8182](https://github.com/pagopa/io-app/issues/8182)) ([2d5be7b](https://github.com/pagopa/io-app/commit/2d5be7b2062cef5e0882757607205d56da3b6cff))

## [3.35.0-rc.1](https://github.com/pagopa/io-app/compare/3.35.0-rc.0...3.35.0-rc.1) (2026-06-16)


### Chores

* [[IOPLT-1881](https://pagopa.atlassian.net/browse/IOPLT-1881)] Add locale audit script to spot content inconsistencies ([#8159](https://github.com/pagopa/io-app/issues/8159)) ([6c85b60](https://github.com/pagopa/io-app/commit/6c85b6019458ef84070c893d23d34acad13187b2))

## [3.35.0-rc.0](https://github.com/pagopa/io-app/compare/3.34.0-rc.7...3.35.0-rc.0) (2026-06-15)


### Chores

* [[IOPLT-1783](https://pagopa.atlassian.net/browse/IOPLT-1783)] Remove dead code from `ts/theme` ([#8045](https://github.com/pagopa/io-app/issues/8045)) ([f4fa9e0](https://github.com/pagopa/io-app/commit/f4fa9e0332ef50b39856ab2ad32ed66d5b846219))
* **IT-Wallet:** [[SIW-4332](https://pagopa.atlassian.net/browse/SIW-4332)] Renew wallet instance when upgrading to IT-Wallet ([#8149](https://github.com/pagopa/io-app/issues/8149)) ([b7045e9](https://github.com/pagopa/io-app/commit/b7045e9a96f232e48992d7a84618d5df63cbb05d))

## [3.34.0-rc.7](https://github.com/pagopa/io-app/compare/3.34.0-rc.6...3.34.0-rc.7) (2026-06-12)


### Bug Fixes

* **IT-Wallet:** [[SIW-4378](https://pagopa.atlassian.net/browse/SIW-4378)] Improve NFC proximity presentment flow ([#8146](https://github.com/pagopa/io-app/issues/8146)) ([347c0e8](https://github.com/pagopa/io-app/commit/347c0e8c3f30f230631dc82ff8ea7e213a995a3d))
* [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] fix IPZS privacy screen layout regression ([#8175](https://github.com/pagopa/io-app/issues/8175)) ([fe30197](https://github.com/pagopa/io-app/commit/fe30197d9aa839c7acd432c0426be47c7a729f01))
* **IT-Wallet:** [[SIW-4435](https://pagopa.atlassian.net/browse/SIW-4435)] Improve navigation flows after React Navigation upgrade ([#8169](https://github.com/pagopa/io-app/issues/8169)) ([03f45cd](https://github.com/pagopa/io-app/commit/03f45cd1f22489555e829db530ff0d9861f038e2))
* [[IEL-596](https://pagopa.atlassian.net/browse/IEL-596)] Update document fetch request to include Cache-Control header ([#8173](https://github.com/pagopa/io-app/issues/8173)) ([7896430](https://github.com/pagopa/io-app/commit/7896430cb7fd7e5cef0b164e78ff59376a580e1a))


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] `react-native-screens` patch ([#8174](https://github.com/pagopa/io-app/issues/8174)) ([2b28b94](https://github.com/pagopa/io-app/commit/2b28b94cde5733b9fe059f8004bb0303a2da71f9))

## [3.34.0-rc.6](https://github.com/pagopa/io-app/compare/3.34.0-rc.5...3.34.0-rc.6) (2026-06-11)


### Bug Fixes

* [[IOPLT-1829](https://pagopa.atlassian.net/browse/IOPLT-1829)] Sanitize Markdown from Form Feed character in order to solve iOS display issues ([#8171](https://github.com/pagopa/io-app/issues/8171)) ([c06e858](https://github.com/pagopa/io-app/commit/c06e858845309521d7ebf52da12ac0f7f35a92e1))

## [3.34.0-rc.5](https://github.com/pagopa/io-app/compare/3.34.0-rc.4...3.34.0-rc.5) (2026-06-10)


### Bug Fixes

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] App doesn't load assets on production build ([#8167](https://github.com/pagopa/io-app/issues/8167)) ([8fec25c](https://github.com/pagopa/io-app/commit/8fec25c55751b12ad2613cd92e004dd118200d1c))
* **IT-Wallet:** [[SIW-4342](https://pagopa.atlassian.net/browse/SIW-4342)] Support vct as URN in remote presentation ([#8138](https://github.com/pagopa/io-app/issues/8138)) ([12529b1](https://github.com/pagopa/io-app/commit/12529b165926a55ffb820e894dc3504178e2d903))


### Chores

* [[IOCOM-3152](https://pagopa.atlassian.net/browse/IOCOM-3152)] removal of FP-ts from allPaginated - collection.lastRequest ([#8129](https://github.com/pagopa/io-app/issues/8129)) ([60b5808](https://github.com/pagopa/io-app/commit/60b58085f2145721e556f9bf178e2ebc43d316d8))
* [[IOCOM-3153](https://pagopa.atlassian.net/browse/IOCOM-3153)] removal of FP-TS from allPaginated selectors ([#8131](https://github.com/pagopa/io-app/issues/8131)) ([f5007a2](https://github.com/pagopa/io-app/commit/f5007a260a7af49924c42e102b8394d63242e6ec))

## [3.34.0-rc.4](https://github.com/pagopa/io-app/compare/3.34.0-rc.3...3.34.0-rc.4) (2026-06-10)


### Chores

* [[IOCOM-3145](https://pagopa.atlassian.net/browse/IOCOM-3145)] message CTA utils FP-TS removal ([#8121](https://github.com/pagopa/io-app/issues/8121)) ([add1490](https://github.com/pagopa/io-app/commit/add1490665ddf1ea654d629ac22e5cdc03720cb0))
* [[IOCOM-3146](https://pagopa.atlassian.net/browse/IOCOM-3146)]All paginated reducer split ([#8127](https://github.com/pagopa/io-app/issues/8127)) ([f8f8a4a](https://github.com/pagopa/io-app/commit/f8f8a4a13e0fe8a96257595cc85269563c223196))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Fixes drift on app version on last nx merge ([#8165](https://github.com/pagopa/io-app/issues/8165)) ([e30569c](https://github.com/pagopa/io-app/commit/e30569c33124b92bb39b994cefb2510177c031d0))
* **IT-Wallet:** [[SIW-4383](https://pagopa.atlassian.net/browse/SIW-4383)] Support issuance of v1.3 EAAs ([#8151](https://github.com/pagopa/io-app/issues/8151)) ([e2fffc4](https://github.com/pagopa/io-app/commit/e2fffc4fb746923cd2bc76fa23df582ec3c3cae9))

## [3.34.0-rc.3](https://github.com/pagopa/io-app/compare/3.34.0-rc.2...3.34.0-rc.3) (2026-06-08)


### Bug Fixes

* [[IOPLT-1880](https://pagopa.atlassian.net/browse/IOPLT-1880)] Skia `postinstall` download binaries ([#8158](https://github.com/pagopa/io-app/issues/8158)) ([525a4de](https://github.com/pagopa/io-app/commit/525a4debd848ccf3737615218321cd2ff2653943))

## [3.34.0-rc.2](https://github.com/pagopa/io-app/compare/3.34.0-rc.1...3.34.0-rc.2) (2026-06-05)


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Disable OTP input autofocus in CIE PIN/CAN screens ([#8153](https://github.com/pagopa/io-app/issues/8153)) ([bb65a88](https://github.com/pagopa/io-app/commit/bb65a882321d41ecb8ea9cf5c1402cc94d4aa131))


### Chores

* **IT-Wallet:** [[SIW-4343](https://pagopa.atlassian.net/browse/SIW-4343)] Add intro hero image to credential introduction screen and container to markdown ([#8148](https://github.com/pagopa/io-app/issues/8148)) ([6166ccc](https://github.com/pagopa/io-app/commit/6166cccbbc45c662993df9a95f777c96cb9dcdd0))
* **release:** 3.33.0-rc.4 ([#8155](https://github.com/pagopa/io-app/issues/8155)) ([403ada5](https://github.com/pagopa/io-app/commit/403ada5ecb7a90251f4b78e6b7c974559318bdf4))
* [[IOPLT-1693](https://pagopa.atlassian.net/browse/IOPLT-1693)] Upgrade to react-native 0.83 and Expo 55 ([#7951](https://github.com/pagopa/io-app/issues/7951)) ([c3116df](https://github.com/pagopa/io-app/commit/c3116df26e4caedfa77945d0ea557f5a8b46c87f)), closes [pagopa/io-app-design-system#551](https://github.com/pagopa/io-app-design-system/issues/551)

## [3.34.0-rc.1](https://github.com/pagopa/io-app/compare/3.34.0-rc.0...3.34.0-rc.1) (2026-06-04)


### Features

* **IT-Wallet:** [[SIW-3911](https://pagopa.atlassian.net/browse/SIW-3911)] skip MRTD PoP challenge when `challenge_info` is absent ([#8139](https://github.com/pagopa/io-app/issues/8139)) ([8a5991a](https://github.com/pagopa/io-app/commit/8a5991a54161e022b402fd59e279180e4eb706d3))


### Chores

* **IT-Wallet:** [[SIW-4336](https://pagopa.atlassian.net/browse/SIW-4336)] RP and Issuer trust screen copy alignment ([#8140](https://github.com/pagopa/io-app/issues/8140)) ([a7fe60d](https://github.com/pagopa/io-app/commit/a7fe60da76c2beced3451c991d4e77cb7db169ec))

## [3.34.0-rc.0](https://github.com/pagopa/io-app/compare/3.33.0-rc.3...3.34.0-rc.0) (2026-06-04)


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Fix Spid copy for L2 reissuance ([#8145](https://github.com/pagopa/io-app/issues/8145)) ([1d84037](https://github.com/pagopa/io-app/commit/1d84037b6b760dab028dc219d584a04ee0367bf3))

## [3.33.0-rc.4](https://github.com/pagopa/io-app/compare/3.33.0-rc.3...3.33.0-rc.4) (2026-06-05)


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Disable OTP input autofocus in CIE PIN/CAN screens ([#8153](https://github.com/pagopa/io-app/issues/8153)) ([01fe5b0](https://github.com/pagopa/io-app/commit/01fe5b00d371333547ea994426b02670d2aff744))


### Chores

* bump android versionCode ([bbc228a](https://github.com/pagopa/io-app/commit/bbc228a4e6cf573da68a14c914c6daa104ea8602))

## [3.33.0-rc.3](https://github.com/pagopa/io-app/compare/3.33.0-rc.2...3.33.0-rc.3) (2026-06-03)


### Features

* [[IOCOM-3114](https://pagopa.atlassian.net/browse/IOCOM-3114)] messages markdown custom link handling ([#8119](https://github.com/pagopa/io-app/issues/8119)) ([7a7d728](https://github.com/pagopa/io-app/commit/7a7d7289563b52cf080c00487414a5eff3a8b38e))


### Chores

* [[IEL-534](https://pagopa.atlassian.net/browse/IEL-534)] additional properties for MP event SEND_MANDATE_CIE_CARD_READING_FAILURE ([#8141](https://github.com/pagopa/io-app/issues/8141)) ([b182cd3](https://github.com/pagopa/io-app/commit/b182cd31c9deb38514362061c2cdf651708ce77d))

## [3.33.0-rc.2](https://github.com/pagopa/io-app/compare/3.33.0-rc.1...3.33.0-rc.2) (2026-05-29)


### Bug Fixes

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Dependency drift ([#8144](https://github.com/pagopa/io-app/issues/8144)) ([f9aca58](https://github.com/pagopa/io-app/commit/f9aca588bcc985ce988e5164270b6891a18d8be3))


### Chores

* [[IOPLT-1853](https://pagopa.atlassian.net/browse/IOPLT-1853)] Adds new applink to handle universal app link ([#8133](https://github.com/pagopa/io-app/issues/8133)) ([b03d668](https://github.com/pagopa/io-app/commit/b03d6686e4699f1ef23b048fb11d8a98e5971524))

## [3.33.0-rc.1](https://github.com/pagopa/io-app/compare/3.33.0-rc.0...3.33.0-rc.1) (2026-05-28)


### Bug Fixes

* **IT-Wallet:** [[SIW-4337](https://pagopa.atlassian.net/browse/SIW-4337)] Update QR code screen to show expired credentials banner ([#8132](https://github.com/pagopa/io-app/issues/8132)) ([92fec7e](https://github.com/pagopa/io-app/commit/92fec7e5fdf4eddf53d75348ee71bdcdfebe3a7d))


### Chores

* [[IEL-199](https://pagopa.atlassian.net/browse/IEL-199),[IEL-278](https://pagopa.atlassian.net/browse/IEL-278)] FCI added unavailable document screen ([#8078](https://github.com/pagopa/io-app/issues/8078)) ([0675324](https://github.com/pagopa/io-app/commit/06753247e2a4284d295233abd0e922decf419e5e))

## [3.33.0-rc.0](https://github.com/pagopa/io-app/compare/3.32.0-rc.2...3.33.0-rc.0) (2026-05-27)


### Features

* [[IOCOM-3075](https://pagopa.atlassian.net/browse/IOCOM-3075)] missing message logic ([#8111](https://github.com/pagopa/io-app/issues/8111)) ([17943ee](https://github.com/pagopa/io-app/commit/17943ee547d88269eea0cfe26465dbc5fde72b68))
* [[IOCOM-3109](https://pagopa.atlassian.net/browse/IOCOM-3109)] migration to expo-notifications ([#8099](https://github.com/pagopa/io-app/issues/8099)) ([cffec21](https://github.com/pagopa/io-app/commit/cffec213c3af2a53891d71f548d36722e7cb9c7a))
* **IT-Wallet:** [[SIW-4195](https://pagopa.atlassian.net/browse/SIW-4195),[SIW-4320](https://pagopa.atlassian.net/browse/SIW-4320)] Add invalid credential alert on eID, credential detail screen and Wallet Home ([#8087](https://github.com/pagopa/io-app/issues/8087)) ([75f6e70](https://github.com/pagopa/io-app/commit/75f6e70ba17715ce5f436f35170a4ff781bb1239))
* **IT-Wallet:** [[SIW-4319](https://pagopa.atlassian.net/browse/SIW-4319)] Add wallet section label to ITW cards container ([#8114](https://github.com/pagopa/io-app/issues/8114)) ([0c724d3](https://github.com/pagopa/io-app/commit/0c724d3c0bb2263d4ee3a5d53157d98e91d3e2db))


### Bug Fixes

* [[IEL-517](https://pagopa.atlassian.net/browse/IEL-517)] Track app opening from universal links on cold start ([#8118](https://github.com/pagopa/io-app/issues/8118)) ([0f3b2d6](https://github.com/pagopa/io-app/commit/0f3b2d698a0473a25cbf18dd82eb12fd929a9077))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Fix margins for IT-Wallet cards header ([#8128](https://github.com/pagopa/io-app/issues/8128)) ([dd09290](https://github.com/pagopa/io-app/commit/dd092900330ee11bb242d80e715bb3eda841ac7d)), closes [/#diff-5ef88d6608b0edd6ba9ae848361ec8c624c806f4ccf8ee9d3188dea6e46ab3edL48-R49](https://github.com/pagopa///issues/diff-5ef88d6608b0edd6ba9ae848361ec8c624c806f4ccf8ee9d3188dea6e46ab3edL48-R49) [/#diff-39a664f654baa97fea4a158cb9fe0bd0975bc8f4fb6bff057ddf82c42feb3633R48](https://github.com/pagopa///issues/diff-39a664f654baa97fea4a158cb9fe0bd0975bc8f4fb6bff057ddf82c42feb3633R48) [/#diff-90ee75dd1bf804cf8e1cda17c20085c2e99ba50d80809b36ff4adec2f30b4548L20-R23](https://github.com/pagopa///issues/diff-90ee75dd1bf804cf8e1cda17c20085c2e99ba50d80809b36ff4adec2f30b4548L20-R23) [/#diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL66-R68](https://github.com/pagopa///issues/diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL66-R68) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L19-L25](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L19-L25) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L55-L57](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L55-L57) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L99-L107](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L99-L107) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L131-R130](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L131-R130) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L147-R143](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L147-R143) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L166-R159](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L166-R159) [/#diff-33173161a3938591e76e97a9334b2e7bd5e69c4961466cbfbc550bd478f68bb2L6-R7](https://github.com/pagopa///issues/diff-33173161a3938591e76e97a9334b2e7bd5e69c4961466cbfbc550bd478f68bb2L6-R7) [/#diff-bb6cefc93b944ac1666238b28cd61f9fb76514dc1a5b61d416eba750763ad0e1L15](https://github.com/pagopa///issues/diff-bb6cefc93b944ac1666238b28cd61f9fb76514dc1a5b61d416eba750763ad0e1L15) [/#diff-bb6cefc93b944ac1666238b28cd61f9fb76514dc1a5b61d416eba750763ad0e1R24](https://github.com/pagopa///issues/diff-bb6cefc93b944ac1666238b28cd61f9fb76514dc1a5b61d416eba750763ad0e1R24)
* **localization:** [[IEL-000](https://pagopa.atlassian.net/browse/IEL-000)] Correct line breaks in payment outcome subtitles ([#8130](https://github.com/pagopa/io-app/issues/8130)) ([06c6ae1](https://github.com/pagopa/io-app/commit/06c6ae1f98b598ba9fb025e596fb2f78501dd0e5))


### Chores

* [[IEL-360](https://pagopa.atlassian.net/browse/IEL-360)] Accessibility label with value for SEND_AAR_ERROR screen ([#8125](https://github.com/pagopa/io-app/issues/8125)) ([9017e59](https://github.com/pagopa/io-app/commit/9017e59962a7ce7677163f0fb0f299bf0039e420))
* [[IEL-529](https://pagopa.atlassian.net/browse/IEL-529)] Add flow property to MP tracking for FCI flow ([#8116](https://github.com/pagopa/io-app/issues/8116)) ([37c4596](https://github.com/pagopa/io-app/commit/37c4596d454354052a2211439970ecd47b46d803))
* [[IOAPPX-512](https://pagopa.atlassian.net/browse/IOAPPX-512)] Align Podfile lock ([#8134](https://github.com/pagopa/io-app/issues/8134)) ([02859ba](https://github.com/pagopa/io-app/commit/02859baf594d14e7cd60b678544d03bffeac0006))
* [[IOAPPX-512](https://pagopa.atlassian.net/browse/IOAPPX-512)] Migrate to pnpm ([#7994](https://github.com/pagopa/io-app/issues/7994)) ([a701d16](https://github.com/pagopa/io-app/commit/a701d16c78a59976a830d26552b1ccaa62c9a7f1))
* [[IOCOM-3144](https://pagopa.atlassian.net/browse/IOCOM-3144)] removal of fp-ts in markdown link handlers ([#8120](https://github.com/pagopa/io-app/issues/8120)) ([4829136](https://github.com/pagopa/io-app/commit/4829136c9e6c519d95cc640b672458c98cca61c3))
* **IT-Wallet:** [[SIW-4333](https://pagopa.atlassian.net/browse/SIW-4333),[SIW-4287](https://pagopa.atlassian.net/browse/SIW-4287)] Support issuance of v1.3 PID ([#8123](https://github.com/pagopa/io-app/issues/8123)) ([0256ea4](https://github.com/pagopa/io-app/commit/0256ea41fd6748027d0ea556b2a0801ee5b701ae))

## [3.32.0-rc.2](https://github.com/pagopa/io-app/compare/3.32.0-rc.1...3.32.0-rc.2) (2026-05-21)


### Bug Fixes

* [[IOCOM-3147](https://pagopa.atlassian.net/browse/IOCOM-3147)] Third party messages attachments url fix ([#8124](https://github.com/pagopa/io-app/issues/8124)) ([358329d](https://github.com/pagopa/io-app/commit/358329df8efd0b7325a997ae77824489a3a5d87a))
* **IT-Wallet:** [[SIW-4278](https://pagopa.atlassian.net/browse/SIW-4278)] Fix reactivation banner visibility ([#8122](https://github.com/pagopa/io-app/issues/8122)) ([315348c](https://github.com/pagopa/io-app/commit/315348c32c16cb7018819dcfd1ec86ad67d988ed))

## [3.32.0-rc.1](https://github.com/pagopa/io-app/compare/3.32.0-rc.0...3.32.0-rc.1) (2026-05-20)


### Features

* **IT-Wallet:** [[SIW-4169](https://pagopa.atlassian.net/browse/SIW-4169)] Proximity NFC presentment flow ([#8107](https://github.com/pagopa/io-app/issues/8107)) ([63c8d8e](https://github.com/pagopa/io-app/commit/63c8d8e892c9b8ababc9eb66aa8925857bed7fa8)), closes [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L4104-R4105](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L4104-R4105) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R4130-R4137](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R4130-R4137) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L4152-R4194](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L4152-R4194) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L4178-R4238](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L4178-R4238) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L4235-R4292](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L4235-R4292) [/#diff-67efb65f2cac337ee5f40b0a87998b8a2bad1d95af6cbb7aa3fba055f14f7339L1-L32](https://github.com/pagopa///issues/diff-67efb65f2cac337ee5f40b0a87998b8a2bad1d95af6cbb7aa3fba055f14f7339L1-L32) [/#diff-67efb65f2cac337ee5f40b0a87998b8a2bad1d95af6cbb7aa3fba055f14f7339L46](https://github.com/pagopa///issues/diff-67efb65f2cac337ee5f40b0a87998b8a2bad1d95af6cbb7aa3fba055f14f7339L46) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L11-R16](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L11-R16) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L147-R148](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L147-R148) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R157](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R157) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L191-R193](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L191-R193) [/#diff-8fe439effa6489ad942766109936e3ed59ac17ec8ba35e5187c9bf846eb932d1L24](https://github.com/pagopa///issues/diff-8fe439effa6489ad942766109936e3ed59ac17ec8ba35e5187c9bf846eb932d1L24) [/#diff-8fe439effa6489ad942766109936e3ed59ac17ec8ba35e5187c9bf846eb932d1L34-R48](https://github.com/pagopa///issues/diff-8fe439effa6489ad942766109936e3ed59ac17ec8ba35e5187c9bf846eb932d1L34-R48) [/#diff-8fe439effa6489ad942766109936e3ed59ac17ec8ba35e5187c9bf846eb932d1L130-L136](https://github.com/pagopa///issues/diff-8fe439effa6489ad942766109936e3ed59ac17ec8ba35e5187c9bf846eb932d1L130-L136)

## [3.32.0-rc.0](https://github.com/pagopa/io-app/compare/3.31.0-rc.7...3.32.0-rc.0) (2026-05-20)


### Features

* [[IEL-537](https://pagopa.atlassian.net/browse/IEL-537)] Added check on the FF Fast Login opt-in on FCI L3 login ([#8117](https://github.com/pagopa/io-app/issues/8117)) ([1054dbb](https://github.com/pagopa/io-app/commit/1054dbbdd417f22e02fc491805d41025da9cf3d1)), closes [/github.com/pagopa/io-dev-api-server/blob/7a8702f0db816403887545529c13a621fa9e01cf/src/payloads/backend.ts#L328](https://github.com/pagopa//github.com/pagopa/io-dev-api-server/blob/7a8702f0db816403887545529c13a621fa9e01cf/src/payloads/backend.ts/issues/L328)
* **IT-Wallet:** [[SIW-4194](https://pagopa.atlassian.net/browse/SIW-4194),[SIW-4236](https://pagopa.atlassian.net/browse/SIW-4236)] Implement new error screen for wrong CAN input ([#8058](https://github.com/pagopa/io-app/issues/8058)) ([053e0ef](https://github.com/pagopa/io-app/commit/053e0ef669f7ce4aa59c472a282bfc4c2ff1dde5))
* **IT-Wallet:** [[SIW-4271](https://pagopa.atlassian.net/browse/SIW-4271)] Implement `ItwClaimsSelector` component ([#8097](https://github.com/pagopa/io-app/issues/8097)) ([f923251](https://github.com/pagopa/io-app/commit/f92325165b608769692d2057ece6dd95c19c76f5)), closes [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L3-L7](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L3-L7) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L18-R27](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L18-R27) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L239-R291](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L239-R291) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L259-L289](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L259-L289) [/#diff-e9a65684593c88155be5690bba01ab70aae812e32e31103db4f5dc9360507b25L3-L12](https://github.com/pagopa///issues/diff-e9a65684593c88155be5690bba01ab70aae812e32e31103db4f5dc9360507b25L3-L12) [/#diff-e9a65684593c88155be5690bba01ab70aae812e32e31103db4f5dc9360507b25L73-L137](https://github.com/pagopa///issues/diff-e9a65684593c88155be5690bba01ab70aae812e32e31103db4f5dc9360507b25L73-L137)
* **IT-Wallet:** [[SIW-4297](https://pagopa.atlassian.net/browse/SIW-4297)] Add consents feature for NFC proximity flow ([#8105](https://github.com/pagopa/io-app/issues/8105)) ([3e93d4c](https://github.com/pagopa/io-app/commit/3e93d4c783ce0e01954fa8c09f6215a4c6b882bb)), closes [/#diff-604d682c34cabc383d9950f62ccad1a697c963214f986a998fa3e57252ac769aR1-R30](https://github.com/pagopa///issues/diff-604d682c34cabc383d9950f62ccad1a697c963214f986a998fa3e57252ac769aR1-R30) [/#diff-5ddb5b67d976719d03ad26175ef461c4fab988066e262ca8f5191dea2bd68d4cR1-R102](https://github.com/pagopa///issues/diff-5ddb5b67d976719d03ad26175ef461c4fab988066e262ca8f5191dea2bd68d4cR1-R102) [/#diff-3db906db00badc86e5e596b2945771a5b64687d14d596eca4c71c7fba262eee6R1-R243](https://github.com/pagopa///issues/diff-3db906db00badc86e5e596b2945771a5b64687d14d596eca4c71c7fba262eee6R1-R243) [/#diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fR31-R33](https://github.com/pagopa///issues/diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fR31-R33) [/#diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fR53](https://github.com/pagopa///issues/diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fR53) [/#diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fR69](https://github.com/pagopa///issues/diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fR69) [/#diff-6736020e545cf6af0dce3ebeea82f35fdcedb3c3f26f7ea1101bbd999d6fdd83R7](https://github.com/pagopa///issues/diff-6736020e545cf6af0dce3ebeea82f35fdcedb3c3f26f7ea1101bbd999d6fdd83R7) [/#diff-6736020e545cf6af0dce3ebeea82f35fdcedb3c3f26f7ea1101bbd999d6fdd83L24-R26](https://github.com/pagopa///issues/diff-6736020e545cf6af0dce3ebeea82f35fdcedb3c3f26f7ea1101bbd999d6fdd83L24-R26) [/#diff-6e91c5854d55989a738b8ede99575aa5de407635ddb34575243a8db316e15925R181-R183](https://github.com/pagopa///issues/diff-6e91c5854d55989a738b8ede99575aa5de407635ddb34575243a8db316e15925R181-R183) [/#diff-8ccf7450bc01777dff235fe668c576992e77d872b649e3c348cca1fadfe523e2L8-R8](https://github.com/pagopa///issues/diff-8ccf7450bc01777dff235fe668c576992e77d872b649e3c348cca1fadfe523e2L8-R8) [/#diff-7c0ce30375999bc277eb1861c7c2e930e55d3225c16960e3937753df92241a78R35-R42](https://github.com/pagopa///issues/diff-7c0ce30375999bc277eb1861c7c2e930e55d3225c16960e3937753df92241a78R35-R42) [/#diff-7c0ce30375999bc277eb1861c7c2e930e55d3225c16960e3937753df92241a78L49-R52](https://github.com/pagopa///issues/diff-7c0ce30375999bc277eb1861c7c2e930e55d3225c16960e3937753df92241a78L49-R52)


### Bug Fixes

* **IT-Wallet:** [[SIW-4278](https://pagopa.atlassian.net/browse/SIW-4278)] Avoid PID and WIA mismatch in local store ([#8092](https://github.com/pagopa/io-app/issues/8092)) ([47f53c4](https://github.com/pagopa/io-app/commit/47f53c4e09b6481a10fc308469c4f9a60cb80d2c))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] codecov percentage reporting ([#8109](https://github.com/pagopa/io-app/issues/8109)) ([d636e3e](https://github.com/pagopa/io-app/commit/d636e3e4cb9bbbf29833b6edf2f68381e0dd227b))
* **IT-Wallet:** [[SIW-4296](https://pagopa.atlassian.net/browse/SIW-4296)] Persist `isRemotelyActive` after wallet reset ([#8104](https://github.com/pagopa/io-app/issues/8104)) ([5fc2a20](https://github.com/pagopa/io-app/commit/5fc2a209ed2537acd085d199ca83f9e4b567fd24))


### Chores

* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] Add QA iOS beta group ([#8112](https://github.com/pagopa/io-app/issues/8112)) ([e7e6233](https://github.com/pagopa/io-app/commit/e7e62335c9aae7cf37050f81e5cc24c58c8c01cf))
* **IT-Wallet:** [[SIW-3604](https://pagopa.atlassian.net/browse/SIW-3604)] Handle openid_federation and x509_hash clients in remote presentation ([#8060](https://github.com/pagopa/io-app/issues/8060)) ([1490085](https://github.com/pagopa/io-app/commit/1490085bf66eae7522dfb614faef4fadae55cd25))

## [3.31.0-rc.7](https://github.com/pagopa/io-app/compare/3.31.0-rc.6...3.31.0-rc.7) (2026-05-14)

## [3.31.0-rc.6](https://github.com/pagopa/io-app/compare/3.31.0-rc.5...3.31.0-rc.6) (2026-05-13)


### Bug Fixes

* **IT-Wallet:** [[SIW-4292](https://pagopa.atlassian.net/browse/SIW-4292)] Fix Ble permissions and Ble active check ([#8100](https://github.com/pagopa/io-app/issues/8100)) ([1936ae0](https://github.com/pagopa/io-app/commit/1936ae0d8172e2cfc08a8a3bda61fc109f44b18e))

## [3.31.0-rc.5](https://github.com/pagopa/io-app/compare/3.31.0-rc.4...3.31.0-rc.5) (2026-05-13)


### Bug Fixes

* [[IOCOM-3122](https://pagopa.atlassian.net/browse/IOCOM-3122)] `AppCaughtError` on message and service markdown's error ([#8090](https://github.com/pagopa/io-app/issues/8090)) ([d18f305](https://github.com/pagopa/io-app/commit/d18f305d954fc6c668a933aeae8845db2f644b2e))


### Chores

* [[IEL-458](https://pagopa.atlassian.net/browse/IEL-458)] FCI L3 authentication flow tracking ([#8098](https://github.com/pagopa/io-app/issues/8098)) ([7fd8ea9](https://github.com/pagopa/io-app/commit/7fd8ea9c53461f9dd87eb59a0b72afad1e6f7c0d))

## [3.31.0-rc.4](https://github.com/pagopa/io-app/compare/3.31.0-rc.3...3.31.0-rc.4) (2026-05-13)


### Bug Fixes

* [[IOPID-3930](https://pagopa.atlassian.net/browse/IOPID-3930)] FIMS history APIs split ([#8101](https://github.com/pagopa/io-app/issues/8101)) ([dce2b7b](https://github.com/pagopa/io-app/commit/dce2b7b62043a36d3a6d1e157edaa81126b65d68))

## [3.31.0-rc.3](https://github.com/pagopa/io-app/compare/3.31.0-rc.2...3.31.0-rc.3) (2026-05-12)


### Features

* [[IEL-462](https://pagopa.atlassian.net/browse/IEL-462)] Apply some changes to the re-login fci flow in order to improve the UX ([#8094](https://github.com/pagopa/io-app/issues/8094)) ([f2ecf66](https://github.com/pagopa/io-app/commit/f2ecf6681068ce932c62c915398abe1298e93a16))
* **IT-Wallet:** [[SIW-4173](https://pagopa.atlassian.net/browse/SIW-4173)] How QR Code works banner and tracking ([#8056](https://github.com/pagopa/io-app/issues/8056)) ([0ee6d4a](https://github.com/pagopa/io-app/commit/0ee6d4a56474a42c9cc2b8903995a20df7d1cba9))
* **IT-Wallet:** [[SIW-4174](https://pagopa.atlassian.net/browse/SIW-4174)] Wallet ID info QR Code banner and tracking  ([#8061](https://github.com/pagopa/io-app/issues/8061)) ([525acb4](https://github.com/pagopa/io-app/commit/525acb412dbc4c2abee659876ec2326c068d589d))


### Bug Fixes

* [[IEL-525](https://pagopa.atlassian.net/browse/IEL-525)] Edit on counter limit change ([#8093](https://github.com/pagopa/io-app/issues/8093)) ([9590c91](https://github.com/pagopa/io-app/commit/9590c9164df9d513af31134293fe2bb513f24d43))
* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] update `@pagopa/io-react-native-cie` to `1.3.6` ([#8095](https://github.com/pagopa/io-app/issues/8095)) ([fb6783b](https://github.com/pagopa/io-app/commit/fb6783b67097b91351299ac2d5c48217e006bf4e))

## [3.31.0-rc.2](https://github.com/pagopa/io-app/compare/3.31.0-rc.1...3.31.0-rc.2) (2026-05-08)


### Features

* [[IEL-454](https://pagopa.atlassian.net/browse/IEL-454)] add logic to manage L3 login on FCI flow ([#8035](https://github.com/pagopa/io-app/issues/8035)) ([ee32a00](https://github.com/pagopa/io-app/commit/ee32a0005959c4f6f6eeee740768645c826cc2be)), closes [/#diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R45](https://github.com/pagopa///issues/diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R45) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R87-R90](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R87-R90) [/#diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R69-R73](https://github.com/pagopa///issues/diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R69-R73) [/#diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R143-R147](https://github.com/pagopa///issues/diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R143-R147) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L101-R107](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L101-R107) [/#diff-d1a314aec94a95246ada632f28b03202241d4e9902b339245c68e5730a698c47R50-R52](https://github.com/pagopa///issues/diff-d1a314aec94a95246ada632f28b03202241d4e9902b339245c68e5730a698c47R50-R52) [/#diff-484ca791cc35d69659112a6ad07bf52015484fcfbfbde9be2292bf3cc24c0024R13-R14](https://github.com/pagopa///issues/diff-484ca791cc35d69659112a6ad07bf52015484fcfbfbde9be2292bf3cc24c0024R13-R14) [/#diff-484ca791cc35d69659112a6ad07bf52015484fcfbfbde9be2292bf3cc24c0024R67-R71](https://github.com/pagopa///issues/diff-484ca791cc35d69659112a6ad07bf52015484fcfbfbde9be2292bf3cc24c0024R67-R71) [/#diff-03264f794080f08765dcbbd4aa1ad106a83751ef0968bd4cfc8edbf67c28972dL11-R13](https://github.com/pagopa///issues/diff-03264f794080f08765dcbbd4aa1ad106a83751ef0968bd4cfc8edbf67c28972dL11-R13) [/#diff-541b0bff2648ce34e723eee98c29cc0e30ec6831df4745e358803b47cb3ecdacR16-R17](https://github.com/pagopa///issues/diff-541b0bff2648ce34e723eee98c29cc0e30ec6831df4745e358803b47cb3ecdacR16-R17) [/#diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7R1996-R2009](https://github.com/pagopa///issues/diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7R1996-R2009) [/#diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7L2070-L2075](https://github.com/pagopa///issues/diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7L2070-L2075) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R2799-R2812](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R2799-R2812) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L2875-L2880](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L2875-L2880) [/#diff-f399d4782ef22d1a6d5a359f3ce6868ec857e427680ca8521938bd4e652ac060R17-R19](https://github.com/pagopa///issues/diff-f399d4782ef22d1a6d5a359f3ce6868ec857e427680ca8521938bd4e652ac060R17-R19) [/#diff-f399d4782ef22d1a6d5a359f3ce6868ec857e427680ca8521938bd4e652ac060R85-R121](https://github.com/pagopa///issues/diff-f399d4782ef22d1a6d5a359f3ce6868ec857e427680ca8521938bd4e652ac060R85-R121) [/#diff-1eb1a68bc88c582fef3734ad6c9d8c722639582fb4011873ab98777798b52188L12-R19](https://github.com/pagopa///issues/diff-1eb1a68bc88c582fef3734ad6c9d8c722639582fb4011873ab98777798b52188L12-R19) [/#diff-1eb1a68bc88c582fef3734ad6c9d8c722639582fb4011873ab98777798b52188R129-R217](https://github.com/pagopa///issues/diff-1eb1a68bc88c582fef3734ad6c9d8c722639582fb4011873ab98777798b52188R129-R217) [/#diff-afe130bf0d60cf98262c74426a739c6da97cc691e0843691448a434e46b79065L23-R24](https://github.com/pagopa///issues/diff-afe130bf0d60cf98262c74426a739c6da97cc691e0843691448a434e46b79065L23-R24) [/#diff-afe130bf0d60cf98262c74426a739c6da97cc691e0843691448a434e46b79065R41-R43](https://github.com/pagopa///issues/diff-afe130bf0d60cf98262c74426a739c6da97cc691e0843691448a434e46b79065R41-R43) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R4](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R4) [/#diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050L17-R18](https://github.com/pagopa///issues/diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050L17-R18)
* [[SIW-4216](https://pagopa.atlassian.net/browse/SIW-4216)] Taxonomy-based overlays ([#8084](https://github.com/pagopa/io-app/issues/8084)) ([9afb112](https://github.com/pagopa/io-app/commit/9afb11275aa1e12199178ad721a1456e6c429cc4))

## [3.31.0-rc.1](https://github.com/pagopa/io-app/compare/3.31.0-rc.0...3.31.0-rc.1) (2026-05-08)


### Chores

* [[IOPID-3902](https://pagopa.atlassian.net/browse/IOPID-3902)] Bearer token in services' APIs ([#8088](https://github.com/pagopa/io-app/issues/8088)) ([16cc8df](https://github.com/pagopa/io-app/commit/16cc8dfb267adbc5619a6059527774ec21d30d1e))

## [3.31.0-rc.0](https://github.com/pagopa/io-app/compare/3.30.0-rc.5...3.31.0-rc.0) (2026-05-08)


### Features

* **IT-Wallet:** [[SIW-4092](https://pagopa.atlassian.net/browse/SIW-4092)] Add NFC proximity playgrounds ([#8037](https://github.com/pagopa/io-app/issues/8037)) ([abb1993](https://github.com/pagopa/io-app/commit/abb19937941c95cff012367c3d6a6545779c989d))
* **IT-Wallet:** [[SIW-4241](https://pagopa.atlassian.net/browse/SIW-4241)] Remove Sentry errors from codebase ([#8074](https://github.com/pagopa/io-app/issues/8074)) ([047ed91](https://github.com/pagopa/io-app/commit/047ed91f07c4b9cbff3d742ef4f606b9ab4ed62c))

## [3.30.0-rc.5](https://github.com/pagopa/io-app/compare/3.30.0-rc.4...3.30.0-rc.5) (2026-05-07)


### Chores

* [[IEL-324](https://pagopa.atlassian.net/browse/IEL-324),[IEL-332](https://pagopa.atlassian.net/browse/IEL-332)] Update endpoints for FCI and Send API ([#8085](https://github.com/pagopa/io-app/issues/8085)) ([e42d651](https://github.com/pagopa/io-app/commit/e42d651947d9b81c24b8e1803fd9b7c2723cd548))

## [3.30.0-rc.4](https://github.com/pagopa/io-app/compare/3.30.0-rc.3...3.30.0-rc.4) (2026-05-06)


### Features

* **IT-Wallet:** [[SIW-4077](https://pagopa.atlassian.net/browse/SIW-4077)] New credential cards theme system ([#8059](https://github.com/pagopa/io-app/issues/8059)) ([62225d5](https://github.com/pagopa/io-app/commit/62225d51595bda625c4815ca99ebb56bc51ab4e1)), closes [/#diff-7cf5237057a1b5808672eea868f1e668c3bc04a0b6e2808114191f48f439c468L5-R145](https://github.com/pagopa///issues/diff-7cf5237057a1b5808672eea868f1e668c3bc04a0b6e2808114191f48f439c468L5-R145) [/#diff-7cf5237057a1b5808672eea868f1e668c3bc04a0b6e2808114191f48f439c468L92-R155](https://github.com/pagopa///issues/diff-7cf5237057a1b5808672eea868f1e668c3bc04a0b6e2808114191f48f439c468L92-R155) [/#diff-7cf5237057a1b5808672eea868f1e668c3bc04a0b6e2808114191f48f439c468L110-L145](https://github.com/pagopa///issues/diff-7cf5237057a1b5808672eea868f1e668c3bc04a0b6e2808114191f48f439c468L110-L145) [/#diff-d61a558b99cf152e5aa033cfdfac340b69f27931d390cea851e996838e1dec5cR1-R112](https://github.com/pagopa///issues/diff-d61a558b99cf152e5aa033cfdfac340b69f27931d390cea851e996838e1dec5cR1-R112) [/#diff-49d56b5067dfd3b7b2ccdcfff01993ac3b340e241c0f034473851c4131a4ab5aR1-R71](https://github.com/pagopa///issues/diff-49d56b5067dfd3b7b2ccdcfff01993ac3b340e241c0f034473851c4131a4ab5aR1-R71) [/#diff-4d7959e1a79b151365c72ec573336f10edd3d2626e5d39fe3b50f68eb6cdb069L1-L58](https://github.com/pagopa///issues/diff-4d7959e1a79b151365c72ec573336f10edd3d2626e5d39fe3b50f68eb6cdb069L1-L58) [/#diff-9d308a8da418c4cf8b5049cc12a64b6bcad4ef4beb27c8aac8ab7bfc95b20b13L470-L475](https://github.com/pagopa///issues/diff-9d308a8da418c4cf8b5049cc12a64b6bcad4ef4beb27c8aac8ab7bfc95b20b13L470-L475) [/#diff-9d308a8da418c4cf8b5049cc12a64b6bcad4ef4beb27c8aac8ab7bfc95b20b13L485-L490](https://github.com/pagopa///issues/diff-9d308a8da418c4cf8b5049cc12a64b6bcad4ef4beb27c8aac8ab7bfc95b20b13L485-L490) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L10-R10](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L10-R10) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R27](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R27) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L61-R62](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L61-R62)
* **IT-Wallet:** [[SIW-4152](https://pagopa.atlassian.net/browse/SIW-4152)] Update QR code screen  ([#8083](https://github.com/pagopa/io-app/issues/8083)) ([6043e5b](https://github.com/pagopa/io-app/commit/6043e5ba8274d3fa9a8514e49021f582f96bdefe))
* **IT-Wallet:** [[SIW-4214](https://pagopa.atlassian.net/browse/SIW-4214)] Add skeleton to ITW engagement banner ([#8073](https://github.com/pagopa/io-app/issues/8073)) ([3b2e045](https://github.com/pagopa/io-app/commit/3b2e04579757b81370cb6777cc55fe47341420c4))


### Chores

* [[IOCOM-3119](https://pagopa.atlassian.net/browse/IOCOM-3119)] Proper specs for `PlatformEnum` ([#8081](https://github.com/pagopa/io-app/issues/8081)) ([c320377](https://github.com/pagopa/io-app/commit/c320377c2eb064bc8eafb687edbbae73c3bc13d3))

## [3.30.0-rc.3](https://github.com/pagopa/io-app/compare/3.30.0-rc.2...3.30.0-rc.3) (2026-05-05)


### Features

* **IT-Wallet:** [[SIW-4180](https://pagopa.atlassian.net/browse/SIW-4180)] Integrate credential-catalogue translations on `v1.3.3` ([#8055](https://github.com/pagopa/io-app/issues/8055)) ([a27e70a](https://github.com/pagopa/io-app/commit/a27e70a3a9f07836c24abb44b3461bfb28006705))


### Bug Fixes

* **IT-Wallet:** [[SIW-4280](https://pagopa.atlassian.net/browse/SIW-4280)] Possible race condition in eID upgrade flow triggered by adding a new credential ([#8079](https://github.com/pagopa/io-app/issues/8079)) ([ef3221c](https://github.com/pagopa/io-app/commit/ef3221c77f47f6ad9bd5f852cafc6f6d974e7a52))

## [3.30.0-rc.2](https://github.com/pagopa/io-app/compare/3.30.0-rc.1...3.30.0-rc.2) (2026-05-04)

## [3.30.0-rc.1](https://github.com/pagopa/io-app/compare/3.30.0-rc.0...3.30.0-rc.1) (2026-04-30)


### Features

* [[IOPID-3755](https://pagopa.atlassian.net/browse/IOPID-3755),[IOPID-3756](https://pagopa.atlassian.net/browse/IOPID-3756)] split be client ([#7916](https://github.com/pagopa/io-app/issues/7916)) ([5873418](https://github.com/pagopa/io-app/commit/5873418fd05b6e870165f31c01926599e67a34f4))
* [[IOPID-3894](https://pagopa.atlassian.net/browse/IOPID-3894),[IOCOM-3097](https://pagopa.atlassian.net/browse/IOCOM-3097)] Replace Sentry events with mixpanel ones ([#8070](https://github.com/pagopa/io-app/issues/8070)) ([fad2256](https://github.com/pagopa/io-app/commit/fad22565b0af1a95e6155858b912266f7afa8113))
* **IT-Wallet:** [[SIW-4066](https://pagopa.atlassian.net/browse/SIW-4066),[SIW-4179](https://pagopa.atlassian.net/browse/SIW-4179)] Credential status simulation  ([#8021](https://github.com/pagopa/io-app/issues/8021)) ([1607e12](https://github.com/pagopa/io-app/commit/1607e125198b198fb11c3d1d8f6c90a86c123858))


### Bug Fixes

* **IT-Wallet:** [[SIW-4237](https://pagopa.atlassian.net/browse/SIW-4237)] Update credential reissuing tracking credential property value ([#8071](https://github.com/pagopa/io-app/issues/8071)) ([e03c536](https://github.com/pagopa/io-app/commit/e03c5363dc02a8c1371c26c1d0bad2c10801e5b8))


### Chores

* [[IEG-2687](https://pagopa.atlassian.net/browse/IEG-2687)] CGN engagement banner tracking event ([#8062](https://github.com/pagopa/io-app/issues/8062)) ([d91bf67](https://github.com/pagopa/io-app/commit/d91bf674e572094e50e191f3d18e8e5e243e0f18))
* [[IEL-279](https://pagopa.atlassian.net/browse/IEL-279)] Timeline bottomsheet accessibility improved ([#8072](https://github.com/pagopa/io-app/issues/8072)) ([6d6e639](https://github.com/pagopa/io-app/commit/6d6e639f292fe250cfc3dd0669d823bfdb7001c0))

## [3.30.0-rc.0](https://github.com/pagopa/io-app/compare/3.29.0-rc.7...3.30.0-rc.0) (2026-04-29)


### Features

* **IT-Wallet:** [[SIW-3923](https://pagopa.atlassian.net/browse/SIW-3923)] Make ANIST credentials available in prod ([#8065](https://github.com/pagopa/io-app/issues/8065)) ([8889d83](https://github.com/pagopa/io-app/commit/8889d83f2d2f3b9b58376e606dcb326f35a409a6))
* **IT-Wallet:** [[SIW-4021](https://pagopa.atlassian.net/browse/SIW-4021)] Add 404 fallback credential failed screen ([#8002](https://github.com/pagopa/io-app/issues/8002)) ([77b32da](https://github.com/pagopa/io-app/commit/77b32daf228a7f6a0a2f8936cab61f02511daae6))
* **IT-Wallet:** [[SIW-4040](https://pagopa.atlassian.net/browse/SIW-4040)] New ITW_STATUS activation values ([#8023](https://github.com/pagopa/io-app/issues/8023)) ([b365dd3](https://github.com/pagopa/io-app/commit/b365dd3fe9c322d903a799b7a942559d1210c3d0))
* **IT-Wallet:** [[SIW-4081](https://pagopa.atlassian.net/browse/SIW-4081)] Add QR code events for mixpanel tracking ([#8029](https://github.com/pagopa/io-app/issues/8029)) ([bcf0ea3](https://github.com/pagopa/io-app/commit/bcf0ea38977737f1f8f619710c3c3ae547f4ea3d))
* **IT-Wallet:** [[SIW-4159](https://pagopa.atlassian.net/browse/SIW-4159)] Add age verification credential detail UI ([#8048](https://github.com/pagopa/io-app/issues/8048)) ([2ccb408](https://github.com/pagopa/io-app/commit/2ccb40829699a5a9a7a907713e030330547213de))
* **IT-Wallet:** [[SIW-4175](https://pagopa.atlassian.net/browse/SIW-4175)] Update copy and tracking for the PID detail page ([#8022](https://github.com/pagopa/io-app/issues/8022)) ([194ef28](https://github.com/pagopa/io-app/commit/194ef2871f369fe3ff251c2984f5b28e8154f2ca))
* **IT-Wallet:** [[SIW-4199](https://pagopa.atlassian.net/browse/SIW-4199)] Alignment of EID issuance flow screens ([#8052](https://github.com/pagopa/io-app/issues/8052)) ([dd7ca11](https://github.com/pagopa/io-app/commit/dd7ca115f7584f6d918b8342a954e3db09a0578d))


### Bug Fixes

* [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Fix crash on ItwEidLifecycleAlert rendered outside navigation context ([#8063](https://github.com/pagopa/io-app/issues/8063)) ([0bbf34c](https://github.com/pagopa/io-app/commit/0bbf34c1cffdf289af38bb2076693a2dae02ffd8))


### Chores

* [[IEL-358](https://pagopa.atlassian.net/browse/IEL-358)] Accessibility labels with values for messages "Show more data" bottomsheet ([#8066](https://github.com/pagopa/io-app/issues/8066)) ([b387840](https://github.com/pagopa/io-app/commit/b387840db76d248741fda08dbf7a8fd0bf793510))
* [[IOPLT-1713](https://pagopa.atlassian.net/browse/IOPLT-1713)] App should not check offline status when its state is not active ([#7980](https://github.com/pagopa/io-app/issues/7980)) ([1ccc474](https://github.com/pagopa/io-app/commit/1ccc474836b8127847e8c09bc41408b85465c45d))
* [[IOPLT-1719](https://pagopa.atlassian.net/browse/IOPLT-1719)] Replace local `IOMarkdown` with new `IOMarkdown...` wherever they are easily applicable ([#7959](https://github.com/pagopa/io-app/issues/7959)) ([a027831](https://github.com/pagopa/io-app/commit/a027831d5702783103ec732420a528f3388b0e2a))
* [[IOPLT-1801](https://pagopa.atlassian.net/browse/IOPLT-1801)] Replace `forwardRef` with just the `ref` prop ([#8064](https://github.com/pagopa/io-app/issues/8064)) ([162e163](https://github.com/pagopa/io-app/commit/162e163f4a88b14b9f7adbb56968f5bdfc5a1d7f))
* [[IOPLT-1815](https://pagopa.atlassian.net/browse/IOPLT-1815)] Update `io-app-design-system` to `7.1.0` ([#8067](https://github.com/pagopa/io-app/issues/8067)) ([7639fd3](https://github.com/pagopa/io-app/commit/7639fd3a9ca05c695369ca8934c472407fd7619d))

## [3.29.0-rc.7](https://github.com/pagopa/io-app/compare/3.29.0-rc.6...3.29.0-rc.7) (2026-04-24)


### Features

* **IT-Wallet:** [[SIW-4080](https://pagopa.atlassian.net/browse/SIW-4080)] Add IT Wallet Credentials vault tracking ([#8042](https://github.com/pagopa/io-app/issues/8042)) ([c727822](https://github.com/pagopa/io-app/commit/c727822323756fa101846d228b476b1e0926e4d1))
* [[IEG-2797](https://pagopa.atlassian.net/browse/IEG-2797)] CGN engagement banner ([#8050](https://github.com/pagopa/io-app/issues/8050)) ([42701c5](https://github.com/pagopa/io-app/commit/42701c5d292303093c842f9c2f36958bd1dd255b))


### Chores

* [[IEL-451](https://pagopa.atlassian.net/browse/IEL-451)] added remote FF and url for Fci Security check ([#8057](https://github.com/pagopa/io-app/issues/8057)) ([e49d3f5](https://github.com/pagopa/io-app/commit/e49d3f500124b3af7351b3e9e58c73fd403d7fd8))

## [3.29.0-rc.6](https://github.com/pagopa/io-app/compare/3.29.0-rc.5...3.29.0-rc.6) (2026-04-23)

## [3.29.0-rc.5](https://github.com/pagopa/io-app/compare/3.29.0-rc.4...3.29.0-rc.5) (2026-04-22)


### Features

* **IT-Wallet:** [[SIW-4015](https://pagopa.atlassian.net/browse/SIW-4015)] New Credentials UI ([#8027](https://github.com/pagopa/io-app/issues/8027)) ([9505f6e](https://github.com/pagopa/io-app/commit/9505f6ef7875304054364f02c0dd7b265a32cd40))


### Bug Fixes

* [[IOPLT-0000](https://pagopa.atlassian.net/browse/IOPLT-0000)] Fixes metro config missing expo reference ([#8051](https://github.com/pagopa/io-app/issues/8051)) ([ede6b83](https://github.com/pagopa/io-app/commit/ede6b831305f55fa95478dc9de0e4a420f06fd54))

## [3.29.0-rc.4](https://github.com/pagopa/io-app/compare/3.29.0-rc.3...3.29.0-rc.4) (2026-04-21)


### Features

* **IT-Wallet:** [[SIW-4181](https://pagopa.atlassian.net/browse/SIW-4181)] Add flag to display the list of credentials from the catalogue ([#8028](https://github.com/pagopa/io-app/issues/8028)) ([7ec3aff](https://github.com/pagopa/io-app/commit/7ec3affb56ce74b5ec152aeee06229749b21e53d))


### Bug Fixes

* **IT-Wallet:** [[SIW-3282](https://pagopa.atlassian.net/browse/SIW-3282)] Fix back navigation in eID reissuance actions ([#7812](https://github.com/pagopa/io-app/issues/7812)) ([40f10ea](https://github.com/pagopa/io-app/commit/40f10ead2a9368521f5ffbc8c6557190b30c9058))


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Adjust README workflow badge reference ([#8040](https://github.com/pagopa/io-app/issues/8040)) ([8d40e6e](https://github.com/pagopa/io-app/commit/8d40e6e8f32c7acdc9f93995f589d5c0a3512d8c))
* **IT-Wallet:** [[SIW-3468](https://pagopa.atlassian.net/browse/SIW-3468)] Add origin to serialize failure reason to enhance mixpanel tracking on unexpected failures ([#7684](https://github.com/pagopa/io-app/issues/7684)) ([17a5e6a](https://github.com/pagopa/io-app/commit/17a5e6abc207933e1ff07176096dfbd1ee4c17fa))
* [[IEL-411](https://pagopa.atlassian.net/browse/IEL-411)] Updated copy for CIE scan screen on Android ([#8046](https://github.com/pagopa/io-app/issues/8046)) ([8b32c32](https://github.com/pagopa/io-app/commit/8b32c320b05adf74378331591da935ef2e4118b0))

## [3.29.0-rc.3](https://github.com/pagopa/io-app/compare/3.29.0-rc.2...3.29.0-rc.3) (2026-04-20)


### Chores

* [[IEG-2805](https://pagopa.atlassian.net/browse/IEG-2805)] Add emilio-dimari as CODEOWNERS ([#8041](https://github.com/pagopa/io-app/issues/8041)) ([3ff551f](https://github.com/pagopa/io-app/commit/3ff551faf57358ab9ce9613317d31518d50e7d76))
* [[IOPLT-1678](https://pagopa.atlassian.net/browse/IOPLT-1678)] Removes Sentry SDK references and config from code ([#7960](https://github.com/pagopa/io-app/issues/7960)) ([a9ecda9](https://github.com/pagopa/io-app/commit/a9ecda9b3b7a742ae72f075a3cc4b0d5fc15b009))

## [3.29.0-rc.2](https://github.com/pagopa/io-app/compare/3.29.0-rc.1...3.29.0-rc.2) (2026-04-17)


### Features

* **IT-Wallet:** [[SIW-3600](https://pagopa.atlassian.net/browse/SIW-3600)] Add Wallet Unit Attestation with resumable issuance machine ([#7983](https://github.com/pagopa/io-app/issues/7983)) ([7d5484d](https://github.com/pagopa/io-app/commit/7d5484dfcc04fd80d949fbc3995c54f53ae1c025))


### Bug Fixes

* [[IEG-2792](https://pagopa.atlassian.net/browse/IEG-2792)] CGN discount code sheet action position on Android ([#7966](https://github.com/pagopa/io-app/issues/7966)) ([1b2760a](https://github.com/pagopa/io-app/commit/1b2760ac2660206e14d54c7af0fcf37b708d8554))
* [[IOPLT-1779](https://pagopa.atlassian.net/browse/IOPLT-1779)] Fix `codecov` setup ([#8039](https://github.com/pagopa/io-app/issues/8039)) ([00e3da8](https://github.com/pagopa/io-app/commit/00e3da8282bc159e598093e1d59e858f1a425ff2))


### Chores

* [[IEL-357](https://pagopa.atlassian.net/browse/IEL-357)] Improve timeline items accessibility ([#8031](https://github.com/pagopa/io-app/issues/8031)) ([dd825c7](https://github.com/pagopa/io-app/commit/dd825c7b110fa179546aadf02b947e0f8d9c8d1d))
* [[IEL-407](https://pagopa.atlassian.net/browse/IEL-407)] Change copy on AAR screen ([#8011](https://github.com/pagopa/io-app/issues/8011)) ([e2d13ff](https://github.com/pagopa/io-app/commit/e2d13ff79e3afde3f6892a0e291f2c600d7546ed))
* [[IEL-410](https://pagopa.atlassian.net/browse/IEL-410)] Change copy on AAR screen ([#8013](https://github.com/pagopa/io-app/issues/8013)) ([3302b68](https://github.com/pagopa/io-app/commit/3302b681babe5c8ced87ebee78b70fd55fafec5f))
* [[IEL-442](https://pagopa.atlassian.net/browse/IEL-442)] Updated copy for send AAR nfc error ([#8034](https://github.com/pagopa/io-app/issues/8034)) ([81284a7](https://github.com/pagopa/io-app/commit/81284a76403525dab5370ea7c5976dcd7577229b))
* [[IOCOM-3101](https://pagopa.atlassian.net/browse/IOCOM-3101)] io-react-native-http-client version bump ([#8036](https://github.com/pagopa/io-app/issues/8036)) ([3bb2d9d](https://github.com/pagopa/io-app/commit/3bb2d9d8d54fa57dced8d8b3eaea83242542f025))
* [[IOPLT-1758](https://pagopa.atlassian.net/browse/IOPLT-1758)] Update `jest` to `30.x` ([#8001](https://github.com/pagopa/io-app/issues/8001)) ([550d282](https://github.com/pagopa/io-app/commit/550d282675038c6a0c39ed079bdc76ade0721f80))

## [3.29.0-rc.1](https://github.com/pagopa/io-app/compare/3.29.0-rc.0...3.29.0-rc.1) (2026-04-16)


### Features

* [[IEL-452](https://pagopa.atlassian.net/browse/IEL-452)] add local FF to manage L3 login on FCI flow ([#8026](https://github.com/pagopa/io-app/issues/8026)) ([c080100](https://github.com/pagopa/io-app/commit/c080100d03285619bbae57dd11373c8c6775df21))


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] remove duplicated `spec_version` and `verification` from credential object ([#8030](https://github.com/pagopa/io-app/issues/8030)) ([37f0a62](https://github.com/pagopa/io-app/commit/37f0a62f8f66479e910620c63102d6d18a3a4e34))


### Chores

* [[IEL-000](https://pagopa.atlassian.net/browse/IEL-000)] Remove freddi301 from CODEOWNERS ([#8033](https://github.com/pagopa/io-app/issues/8033)) ([8674f96](https://github.com/pagopa/io-app/commit/8674f96917df065128ea280ac3e7b08c7c394a20))
* [[IEL-406](https://pagopa.atlassian.net/browse/IEL-406)] updated Send Aar Delegation Bottomsheet ([#8008](https://github.com/pagopa/io-app/issues/8008)) ([c68bbc7](https://github.com/pagopa/io-app/commit/c68bbc7bcaaa55d0dae6e9a95218f5efd60bd7bc))
* [[IEL-408](https://pagopa.atlassian.net/browse/IEL-408)] updated copy for Insert Cie Can Screen ([#8012](https://github.com/pagopa/io-app/issues/8012)) ([34c0700](https://github.com/pagopa/io-app/commit/34c0700261a9e5714bca8d07d51908e55c0649f9))
* **IT-Wallet:** [[SIW-4061](https://pagopa.atlassian.net/browse/SIW-4061)] Add new credential reissuing bottomsheet and cta analytics ([#7943](https://github.com/pagopa/io-app/issues/7943)) ([a88f2c0](https://github.com/pagopa/io-app/commit/a88f2c083db53ccf494e3ec604b3c598b1a556e4))
* [[IOPLT-1762](https://pagopa.atlassian.net/browse/IOPLT-1762)] Use `setup-composite` to save time on tests via GH actions ([#8009](https://github.com/pagopa/io-app/issues/8009)) ([8b41cba](https://github.com/pagopa/io-app/commit/8b41cbaf9d99903a7185d088883f3f53cf698da1))
* **IT-Wallet:** [[SIW-4062](https://pagopa.atlassian.net/browse/SIW-4062)] Add mtc tracking ([#7948](https://github.com/pagopa/io-app/issues/7948)) ([b1b9c9a](https://github.com/pagopa/io-app/commit/b1b9c9a53e193a2e8fc7d277e7970ce95e7ecee8))

## [3.29.0-rc.0](https://github.com/pagopa/io-app/compare/3.28.0-rc.7...3.29.0-rc.0) (2026-04-15)


### Features

* **IT-Wallet:** [[SIW-2178](https://pagopa.atlassian.net/browse/SIW-2178)] Credentials storage optimization ([#7740](https://github.com/pagopa/io-app/issues/7740)) ([0a1f479](https://github.com/pagopa/io-app/commit/0a1f4795485d79c05a16f02fc5ac0344ee24bb11))
* **IT-Wallet:** [[SIW-4017](https://pagopa.atlassian.net/browse/SIW-4017)] Add IT-Wallet guided tour ([#7985](https://github.com/pagopa/io-app/issues/7985)) ([2c5d325](https://github.com/pagopa/io-app/commit/2c5d3257a60bb35cd0ed3991d7a0925352d80a23)), closes [/#diff-841d5831ca75ec877dd28d89e95f14c2933776c99696511497ba59199a75da34R1-R63](https://github.com/pagopa///issues/diff-841d5831ca75ec877dd28d89e95f14c2933776c99696511497ba59199a75da34R1-R63) [/#diff-a2ad9a4a71e089f537ac3da0703812edc2f4cd01fd536be987559fb114422c52R1-R8](https://github.com/pagopa///issues/diff-a2ad9a4a71e089f537ac3da0703812edc2f4cd01fd536be987559fb114422c52R1-R8) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R36-R41](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R36-R41) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R70](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R70) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R104-R118](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R104-R118) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L136-R155](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L136-R155) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L156-R195](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L156-R195) [/#diff-c77988d92df820ca58fe90c2ec7abf43ebe495c27fae28ca9cd20b3a4e462779L46-R72](https://github.com/pagopa///issues/diff-c77988d92df820ca58fe90c2ec7abf43ebe495c27fae28ca9cd20b3a4e462779L46-R72) [/#diff-c77988d92df820ca58fe90c2ec7abf43ebe495c27fae28ca9cd20b3a4e462779L401-R412](https://github.com/pagopa///issues/diff-c77988d92df820ca58fe90c2ec7abf43ebe495c27fae28ca9cd20b3a4e462779L401-R412) [/#diff-d12c95fed1f8183fc062961dcddf041b54936eb6157928da33d1ff1dd8c92106R8-R18](https://github.com/pagopa///issues/diff-d12c95fed1f8183fc062961dcddf041b54936eb6157928da33d1ff1dd8c92106R8-R18) [/#diff-2fcc7bb11276eef18e0eae8269456d5774e9deb96454e92f53a9e9e642989040R1-R39](https://github.com/pagopa///issues/diff-2fcc7bb11276eef18e0eae8269456d5774e9deb96454e92f53a9e9e642989040R1-R39) [/#diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6R18](https://github.com/pagopa///issues/diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6R18) [/#diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6R64](https://github.com/pagopa///issues/diff-99b8b26eca513046f01a9bc3ffb95e710cdfab222fc96582b4cee396f9f0bea6R64) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L156-R195](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L156-R195) [/#diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446L76-R76](https://github.com/pagopa///issues/diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446L76-R76) [/#diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446L137-L139](https://github.com/pagopa///issues/diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446L137-L139) [/#diff-92a48d67250cb34fcc53d636c64f624308285a87ab2a527d6309c4eab13c9f3aL55-L66](https://github.com/pagopa///issues/diff-92a48d67250cb34fcc53d636c64f624308285a87ab2a527d6309c4eab13c9f3aL55-L66) [/#diff-92a48d67250cb34fcc53d636c64f624308285a87ab2a527d6309c4eab13c9f3aL799-L810](https://github.com/pagopa///issues/diff-92a48d67250cb34fcc53d636c64f624308285a87ab2a527d6309c4eab13c9f3aL799-L810) [/#diff-92a48d67250cb34fcc53d636c64f624308285a87ab2a527d6309c4eab13c9f3aL1338-L1349](https://github.com/pagopa///issues/diff-92a48d67250cb34fcc53d636c64f624308285a87ab2a527d6309c4eab13c9f3aL1338-L1349) [/#diff-a07fa629bdae1755948ea78f379075891284abc350daf16234e0d76e8063a734L1-R1](https://github.com/pagopa///issues/diff-a07fa629bdae1755948ea78f379075891284abc350daf16234e0d76e8063a734L1-R1) [/#diff-a07fa629bdae1755948ea78f379075891284abc350daf16234e0d76e8063a734L110-L139](https://github.com/pagopa///issues/diff-a07fa629bdae1755948ea78f379075891284abc350daf16234e0d76e8063a734L110-L139)
* **IT-Wallet:** [[SIW-4022](https://pagopa.atlassian.net/browse/SIW-4022)] Add mDL expired/invalid bottomsheet static text and double cta ([#7942](https://github.com/pagopa/io-app/issues/7942)) ([6a5ec32](https://github.com/pagopa/io-app/commit/6a5ec3225584e894af63a88f39e3d9e0caab0b68))
* **IT-Wallet:** [[SIW-4064](https://pagopa.atlassian.net/browse/SIW-4064)] Generic error screen ([#7984](https://github.com/pagopa/io-app/issues/7984)) ([b40ee37](https://github.com/pagopa/io-app/commit/b40ee37beb9ab31417302112f0ddf9da6ceddfcf))
* **IT-Wallet:** [[SIW-4129](https://pagopa.atlassian.net/browse/SIW-4129)] Add accessibility support for progress indicator in CIE reading ([#8005](https://github.com/pagopa/io-app/issues/8005)) ([b799471](https://github.com/pagopa/io-app/commit/b799471f4832a66f701b7328936778ef6fdd7409))
* **IT-Wallet:** [[SIW-4145](https://pagopa.atlassian.net/browse/SIW-4145)] Upgrade `io-react-native-iso18013` to `v0.8.0` ([#8004](https://github.com/pagopa/io-app/issues/8004)) ([103a8a8](https://github.com/pagopa/io-app/commit/103a8a8e56975d74ae8bf2daa3ee1d26ba6bc147)), closes [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L2-R16](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L2-R16) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L249-R229](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L249-R229) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L281-R261](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L281-R261) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L359-R425](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L359-R425) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L518-R440](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L518-R440) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L536-R452](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L536-R452) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L552-R468](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L552-R468) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L576-R492](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L576-R492) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L596-R505](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L596-R505) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L605-R514](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L605-R514) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L614-R523](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L614-R523) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L629-R538](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L629-R538) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L647-R556](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L647-R556) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L677-R579](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L677-R579) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L693-R597](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L693-R597) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L50](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L50) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L60-R54](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L60-R54) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L76-L78](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L76-L78) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L87-R73](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L87-R73) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L97-R82](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L97-R82) [/#diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L123-R103](https://github.com/pagopa///issues/diff-7764339c973eab9ea1f513215d1885c56be6f4af477558c8a5da96dcc943f527L123-R103) [/#diff-8ccf7450bc01777dff235fe668c576992e77d872b649e3c348cca1fadfe523e2L1-L11](https://github.com/pagopa///issues/diff-8ccf7450bc01777dff235fe668c576992e77d872b649e3c348cca1fadfe523e2L1-L11) [/#diff-8ccf7450bc01777dff235fe668c576992e77d872b649e3c348cca1fadfe523e2L58-L70](https://github.com/pagopa///issues/diff-8ccf7450bc01777dff235fe668c576992e77d872b649e3c348cca1fadfe523e2L58-L70)


### Bug Fixes

* [[IEL-000](https://pagopa.atlassian.net/browse/IEL-000)] Set LANG and LC_ALL environment variables for Jest setup ([#7999](https://github.com/pagopa/io-app/issues/7999)) ([7fa7f2c](https://github.com/pagopa/io-app/commit/7fa7f2c8baef2dcb73f73b9ad16f54d81c25ad34))
* [[IOPLT-0000](https://pagopa.atlassian.net/browse/IOPLT-0000)] Improve variable references in GH workflows ([#8015](https://github.com/pagopa/io-app/issues/8015)) ([eeae0a9](https://github.com/pagopa/io-app/commit/eeae0a92f6687bfbe0855d14c6ede53682d7fd1e))
* **IT-Wallet:** [[SIW-4065](https://pagopa.atlassian.net/browse/SIW-4065)] Fix upgrade banner incorrectly shown during BE downtime ([#7969](https://github.com/pagopa/io-app/issues/7969)) ([5647f1e](https://github.com/pagopa/io-app/commit/5647f1e63a8b6b21cd07915ed2669b95c1f49088))


### Chores

* [[IOCOM-3089](https://pagopa.atlassian.net/browse/IOCOM-3089)] io-react-native-http-client version bump ([#8017](https://github.com/pagopa/io-app/issues/8017)) ([4e6dd0f](https://github.com/pagopa/io-app/commit/4e6dd0fb05ada5037c8d913d917ca8818aab9489))
* [[IOPLT-1764](https://pagopa.atlassian.net/browse/IOPLT-1764)] Add the new `pulsar` haptic feedback library ([#8016](https://github.com/pagopa/io-app/issues/8016)) ([20621df](https://github.com/pagopa/io-app/commit/20621df7c9b7942319aac87ed6e1bc22c2a3adab))
* [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Bump `io-react-native-iso18013` to version `0.8.1` ([#8025](https://github.com/pagopa/io-app/issues/8025)) ([22fd019](https://github.com/pagopa/io-app/commit/22fd0195d55ff2cc27fc82d65dff91f8eb9a77f6))

## [3.28.0-rc.7](https://github.com/pagopa/io-app/compare/3.28.0-rc.6...3.28.0-rc.7) (2026-04-10)


### Features

* [[IEL-409](https://pagopa.atlassian.net/browse/IEL-409)] Add Cie Can bottomsheet ([#8006](https://github.com/pagopa/io-app/issues/8006)) ([c3ce3ea](https://github.com/pagopa/io-app/commit/c3ce3ea61e9c4dda7d9932e03776070133ba340a))
* [[IOCOM-2965](https://pagopa.atlassian.net/browse/IOCOM-2965)] SEND AAR CIE scanning errors tracking ([#7939](https://github.com/pagopa/io-app/issues/7939)) ([df17508](https://github.com/pagopa/io-app/commit/df17508feb6fc559696cbb3b1511df0ef677de22))


### Chores

* [[IEL-405](https://pagopa.atlassian.net/browse/IEL-405)] change copy ([#8007](https://github.com/pagopa/io-app/issues/8007)) ([df59989](https://github.com/pagopa/io-app/commit/df599899aa9b4bd3350ce63e27989770298a76c1))
* **IT-Wallet:** [[SIW-4085](https://pagopa.atlassian.net/browse/SIW-4085)] Remove automatic retries from fetch requests to Wallet Provider ([#8000](https://github.com/pagopa/io-app/issues/8000)) ([6a3fb99](https://github.com/pagopa/io-app/commit/6a3fb992d26f75930d35fa2f092c6df8ac6d2011))
* [[IEL-221](https://pagopa.atlassian.net/browse/IEL-221)] Rename AAR to Aar ([#7975](https://github.com/pagopa/io-app/issues/7975)) ([f4f9735](https://github.com/pagopa/io-app/commit/f4f973592d91aa1078a274138593d1dab3bda025))
* **IT-Wallet:** [[SIW-3851](https://pagopa.atlassian.net/browse/SIW-3851)] implement CieID identification level tracking to L2 in issuance machine ([#7886](https://github.com/pagopa/io-app/issues/7886)) ([a375712](https://github.com/pagopa/io-app/commit/a375712e80cff3a7ef53bdf293de3ac3bfe515e9))

## [3.28.0-rc.6](https://github.com/pagopa/io-app/compare/3.28.0-rc.5...3.28.0-rc.6) (2026-04-09)


### Bug Fixes

* [[IOPLT-1755](https://pagopa.atlassian.net/browse/IOPLT-1755)] Fix the incorrect toast message on the language selection screen ([#7993](https://github.com/pagopa/io-app/issues/7993)) ([d01de5b](https://github.com/pagopa/io-app/commit/d01de5b6b3fa97cc56908363f1f2b22722b52a86))

## [3.28.0-rc.5](https://github.com/pagopa/io-app/compare/3.28.0-rc.4...3.28.0-rc.5) (2026-04-08)


### Features

* [[IEL-214](https://pagopa.atlassian.net/browse/IEL-214)]added pictogram to SendEngagementComponent ([#7991](https://github.com/pagopa/io-app/issues/7991)) ([b446beb](https://github.com/pagopa/io-app/commit/b446beb1c97f0d52b0f542ab561489d05755086d))


### Bug Fixes

* **IT-Wallet:** [[SIW-4086](https://pagopa.atlassian.net/browse/SIW-4086)] Add support link and close button to HARDWARE_KEY_INVALID failure screens ([#7976](https://github.com/pagopa/io-app/issues/7976)) ([90a8b67](https://github.com/pagopa/io-app/commit/90a8b67e4a44492ea5e43929f6b12cd49b6cafbd))
* **IT-Wallet:** [[SIW-4093](https://pagopa.atlassian.net/browse/SIW-4093)] Add WALLET_ADD_START event for education_degree ([#7996](https://github.com/pagopa/io-app/issues/7996)) ([c42d927](https://github.com/pagopa/io-app/commit/c42d927d2cee473d37dae6750fb41103d98f585f))
* **IT-Wallet:** [[SIW-4121](https://pagopa.atlassian.net/browse/SIW-4121),[SIW-4127](https://pagopa.atlassian.net/browse/SIW-4127),[SIW-4234](https://pagopa.atlassian.net/browse/SIW-4234)] Update recommended badge and icon for Documenti su IO and IT-Wallet ([#7995](https://github.com/pagopa/io-app/issues/7995)) ([4970e17](https://github.com/pagopa/io-app/commit/4970e17ae49c38a2c84dd0bd5d9cd3bd32404f8e))


### Chores

* [[IEL-401](https://pagopa.atlassian.net/browse/IEL-401)] SEND change aar feedback banner color and title ([#7986](https://github.com/pagopa/io-app/issues/7986)) ([39489a3](https://github.com/pagopa/io-app/commit/39489a30100dc6a83f047ad99f7e4d92177201c3))
* [[IOPLT-1739](https://pagopa.atlassian.net/browse/IOPLT-1739)] Migrate to the new `eslint` flat config (v9) ([#7974](https://github.com/pagopa/io-app/issues/7974)) ([edc98d4](https://github.com/pagopa/io-app/commit/edc98d416ac167f058fb7acbdd75aaba67cc921f))

## [3.28.0-rc.4](https://github.com/pagopa/io-app/compare/3.28.0-rc.3...3.28.0-rc.4) (2026-04-07)


### Features

* **IT-Wallet:** [[SIW-3291](https://pagopa.atlassian.net/browse/SIW-3291),[SIW-3292](https://pagopa.atlassian.net/browse/SIW-3292),[SIW-3394](https://pagopa.atlassian.net/browse/SIW-3394)] Implementation of ANIST credentials ([#7872](https://github.com/pagopa/io-app/issues/7872)) ([efabf3f](https://github.com/pagopa/io-app/commit/efabf3f58268f72c017db1164e6373f33e0908d0))
* [[IEL-272](https://pagopa.atlassian.net/browse/IEL-272)] Add credit card announcement for screen readers ([#7979](https://github.com/pagopa/io-app/issues/7979)) ([fe5a010](https://github.com/pagopa/io-app/commit/fe5a010c5858ea416c788ccc5591fe467563b5d5))

## [3.28.0-rc.3](https://github.com/pagopa/io-app/compare/3.28.0-rc.2...3.28.0-rc.3) (2026-04-03)


### Features

* [[IEL-255](https://pagopa.atlassian.net/browse/IEL-255)] Add MP event `IO_UNIVERSAL_APP_LINK` ([#7978](https://github.com/pagopa/io-app/issues/7978)) ([1b6e966](https://github.com/pagopa/io-app/commit/1b6e96663a3b68f15021f57674333f688397406e))
* [[IEL-284](https://pagopa.atlassian.net/browse/IEL-284)] added remaining MP events to the FCI flow  ([#7981](https://github.com/pagopa/io-app/issues/7981)) ([60353d6](https://github.com/pagopa/io-app/commit/60353d6373ea41480153478ec51bdfe034c4cede))
* **IT-Wallet:** [[SIW-4016](https://pagopa.atlassian.net/browse/SIW-4016)] Unique QR Code screen ([#7945](https://github.com/pagopa/io-app/issues/7945)) ([68f8ed8](https://github.com/pagopa/io-app/commit/68f8ed88cf817d1c34cb6d09f5e7dabe31ae1800))


### Bug Fixes

* **IT-Wallet:** [[SIW-4091](https://pagopa.atlassian.net/browse/SIW-4091)] legacy SD-JWT credentials decode ([#7987](https://github.com/pagopa/io-app/issues/7987)) ([bd5415e](https://github.com/pagopa/io-app/commit/bd5415e6e5642f30104655d5a5eabea73c5c9758))


### Chores

* **release:** 3.27.1-rc.0 ([#7990](https://github.com/pagopa/io-app/issues/7990)) ([a15c1ad](https://github.com/pagopa/io-app/commit/a15c1add43fec1136325eee945061c5c75f4a887))
* [[IOAPPX-503](https://pagopa.atlassian.net/browse/IOAPPX-503)] Rename workflows ([#7717](https://github.com/pagopa/io-app/issues/7717)) ([ba72941](https://github.com/pagopa/io-app/commit/ba729410ea1673d787c113d4ffe80eda6afdf91e))

## [3.28.0-rc.2](https://github.com/pagopa/io-app/compare/3.28.0-rc.1...3.28.0-rc.2) (2026-04-02)


### Features

* **IT Wallet:** [[SIW-3955](https://pagopa.atlassian.net/browse/SIW-3955)] new KO no NFC fallback cases ([#7930](https://github.com/pagopa/io-app/issues/7930)) ([28b5352](https://github.com/pagopa/io-app/commit/28b53528d6ef1ba611ee00cd8a2d268c2e8057d7))
* **IT-Wallet:** [[SIW-3984](https://pagopa.atlassian.net/browse/SIW-3984)] Refinement tracking ITW activation flow ([#7982](https://github.com/pagopa/io-app/issues/7982)) ([3927f31](https://github.com/pagopa/io-app/commit/3927f31ca81e0c8c9dfede3aa4f4cf193f7f7fbb))


### Chores

* [[IOCOM-3012](https://pagopa.atlassian.net/browse/IOCOM-3012)] notification platform registration update ([#7968](https://github.com/pagopa/io-app/issues/7968)) ([d54db02](https://github.com/pagopa/io-app/commit/d54db02290f65164b30481767e1a3f9e77a6b86f))
* **IT-Wallet:** [[SIW-3583](https://pagopa.atlassian.net/browse/SIW-3583)] Update identification methods screen UI ([#7971](https://github.com/pagopa/io-app/issues/7971)) ([07fa353](https://github.com/pagopa/io-app/commit/07fa353406856369963db8258c681cdb270f6c2e))
* **IT-Wallet:** [[SIW-3869](https://pagopa.atlassian.net/browse/SIW-3869)] Allow status assertion retry and reissuing of credentials with unknown status ([#7958](https://github.com/pagopa/io-app/issues/7958)) ([952a371](https://github.com/pagopa/io-app/commit/952a37115ad42a576547055add6ad6c29af4f6b5))

## [3.28.0-rc.1](https://github.com/pagopa/io-app/compare/3.28.0-rc.0...3.28.0-rc.1) (2026-04-01)


### Features

* **IT Wallet:** [[SIW-4020](https://pagopa.atlassian.net/browse/SIW-4020),[SIW-4026](https://pagopa.atlassian.net/browse/SIW-4026)] New reactivation banner for ITW ([#7940](https://github.com/pagopa/io-app/issues/7940)) ([c41f481](https://github.com/pagopa/io-app/commit/c41f481fe63c32a7bd70e339d9511521cb4ebca6))


### Chores

* [[IOPID-3874](https://pagopa.atlassian.net/browse/IOPID-3874)] Improve error handling in `handleResponse` utility ([#7970](https://github.com/pagopa/io-app/issues/7970)) ([b7f9282](https://github.com/pagopa/io-app/commit/b7f92827af47ab5484e05c824d3921d83be7a7ad))
* [[IOPLT-1704](https://pagopa.atlassian.net/browse/IOPLT-1704)] Replace the legacy content formatting with the new `IOMarkdownLite` and `IOMarkdown` ([#7946](https://github.com/pagopa/io-app/issues/7946)) ([26fb460](https://github.com/pagopa/io-app/commit/26fb4604b11108e641b5c199013d7757e720e796))

## [3.28.0-rc.0](https://github.com/pagopa/io-app/compare/3.27.0-rc.9...3.28.0-rc.0) (2026-03-31)

## [3.27.1-rc.0](https://github.com/pagopa/io-app/compare/3.27.0-rc.6...3.27.1-rc.0) (2026-04-03)


### Bug Fixes

* **IT-Wallet:** [[SIW-4091](https://pagopa.atlassian.net/browse/SIW-4091)] legacy SD-JWT credentials decode ([#7987](https://github.com/pagopa/io-app/issues/7987)) ([e97ff54](https://github.com/pagopa/io-app/commit/e97ff5443a63e7f2a2e250f4e315c1e41e0b92c4))


### Chores

* [[IOAPPX-503](https://pagopa.atlassian.net/browse/IOAPPX-503)] Rename workflows ([#7717](https://github.com/pagopa/io-app/issues/7717)) ([68b12c3](https://github.com/pagopa/io-app/commit/68b12c3eafdc9d9526dded4699bef07579d24a21))
* update Android versionCode ([0de9530](https://github.com/pagopa/io-app/commit/0de95304d32e47807308fab897c65f8ef4978b91))

## [3.27.0-rc.9](https://github.com/pagopa/io-app/compare/3.27.0-rc.8...3.27.0-rc.9) (2026-03-30)


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Adjust `Podfile` for Xcode 26.4 compatibility ([#7967](https://github.com/pagopa/io-app/issues/7967)) ([5a02ff0](https://github.com/pagopa/io-app/commit/5a02ff0e11cf828435bfec95d26d5b800583aeae))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Pin yarn version ([#7949](https://github.com/pagopa/io-app/issues/7949)) ([4bba558](https://github.com/pagopa/io-app/commit/4bba5582a99d51bd4c19ca5d35c17b808bfc2189))
* **IT-Wallet:** [[SIW-4079](https://pagopa.atlassian.net/browse/SIW-4079)] Allow switching IT-Wallet specs in playground ([#7963](https://github.com/pagopa/io-app/issues/7963)) ([040460e](https://github.com/pagopa/io-app/commit/040460eabc1a77f8174c86771708d4f6fe019992))

## [3.27.0-rc.8](https://github.com/pagopa/io-app/compare/3.27.0-rc.7...3.27.0-rc.8) (2026-03-27)


### Chores

* [[IEL-223](https://pagopa.atlassian.net/browse/IEL-223)] Replaced useIOStore with useIOSelector for SendAARMessageDetailBottomSheetComponent ([#7961](https://github.com/pagopa/io-app/issues/7961)) ([ccc6ae8](https://github.com/pagopa/io-app/commit/ccc6ae8661250e10a08fdfd2f3a7048a77a0516d))
* [[IOPLT-1724](https://pagopa.atlassian.net/browse/IOPLT-1724)] Use `FlatList` instead of `map` to render main icon set ([#7962](https://github.com/pagopa/io-app/issues/7962)) ([dc595e5](https://github.com/pagopa/io-app/commit/dc595e573e0fa2bb571f47010d96554d81832149))

## [3.27.0-rc.7](https://github.com/pagopa/io-app/compare/3.27.0-rc.6...3.27.0-rc.7) (2026-03-26)


### Bug Fixes

* [[IOPLT-1725](https://pagopa.atlassian.net/browse/IOPLT-1725)] Restore assets in the local env of the DS section ([#7964](https://github.com/pagopa/io-app/issues/7964)) ([052ea3f](https://github.com/pagopa/io-app/commit/052ea3fd2e0b7a0dd0997fd782c46864e9d85a51))

## [3.27.0-rc.6](https://github.com/pagopa/io-app/compare/3.27.0-rc.5...3.27.0-rc.6) (2026-03-26)


### Features

* [[IEL-253](https://pagopa.atlassian.net/browse/IEL-253)] add feedback survey banner to SEND notifcation AAR (delegate) flow ([#7956](https://github.com/pagopa/io-app/issues/7956)) ([364ae0d](https://github.com/pagopa/io-app/commit/364ae0d4161069f2030364184c907651806be3c2))

## [3.27.0-rc.5](https://github.com/pagopa/io-app/compare/3.27.0-rc.4...3.27.0-rc.5) (2026-03-25)


### Bug Fixes

* [[IEL-230](https://pagopa.atlassian.net/browse/IEL-230)] Managed bottom margin for AAR message details with pay button hidden ([#7955](https://github.com/pagopa/io-app/issues/7955)) ([5b69736](https://github.com/pagopa/io-app/commit/5b697368a2523ad659287095425cd534a0bf9378))


### Chores

* [[IEL-117](https://pagopa.atlassian.net/browse/IEL-117)] Add new MP tracking on FCI flow ([#7935](https://github.com/pagopa/io-app/issues/7935)) ([39283f4](https://github.com/pagopa/io-app/commit/39283f46cbe5a2fcb57b3172618bb5ed2ae2385a)), closes [/#diff-578d07a01bfa89c6d7133e46f1c8b76ec7e6b1473474eb9e64457f43e69619bdR18-R57](https://github.com/pagopa///issues/diff-578d07a01bfa89c6d7133e46f1c8b76ec7e6b1473474eb9e64457f43e69619bdR18-R57) [/#diff-578d07a01bfa89c6d7133e46f1c8b76ec7e6b1473474eb9e64457f43e69619bdR72-R129](https://github.com/pagopa///issues/diff-578d07a01bfa89c6d7133e46f1c8b76ec7e6b1473474eb9e64457f43e69619bdR72-R129) [/#diff-578d07a01bfa89c6d7133e46f1c8b76ec7e6b1473474eb9e64457f43e69619bdR208-R240](https://github.com/pagopa///issues/diff-578d07a01bfa89c6d7133e46f1c8b76ec7e6b1473474eb9e64457f43e69619bdR208-R240) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17L6-R13](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17L6-R13) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R39](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R39) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R59](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R59) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R70](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R70) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R81](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R81) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R93](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R93) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R105-R110](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R105-R110) [/#diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aL10-R15](https://github.com/pagopa///issues/diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aL10-R15) [/#diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR37](https://github.com/pagopa///issues/diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR37) [/#diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR49](https://github.com/pagopa///issues/diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR49) [/#diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aL62-R73](https://github.com/pagopa///issues/diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aL62-R73) [/#diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR89-R93](https://github.com/pagopa///issues/diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR89-R93) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R39](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R39) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R59](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R59) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R70](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R70) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R81](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R81) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R93](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R93) [/#diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R105-R110](https://github.com/pagopa///issues/diff-1f6aa041d4dbc422755a5225d9dd1455ac29221608f2947e4fe217dcd1fc0b17R105-R110) [/#diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR37](https://github.com/pagopa///issues/diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR37) [/#diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR49](https://github.com/pagopa///issues/diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR49) [/#diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR89-R93](https://github.com/pagopa///issues/diff-85b287c101b3a9870a696d123804753206854f526f15c6f3f53f7708c269524aR89-R93) [/#diff-caa02fa9a2ba17ac3ed7eec32e22df6db3eecb966f617e8e772ba0df27749ba4R28](https://github.com/pagopa///issues/diff-caa02fa9a2ba17ac3ed7eec32e22df6db3eecb966f617e8e772ba0df27749ba4R28) [/#diff-caa02fa9a2ba17ac3ed7eec32e22df6db3eecb966f617e8e772ba0df27749ba4L66-R69](https://github.com/pagopa///issues/diff-caa02fa9a2ba17ac3ed7eec32e22df6db3eecb966f617e8e772ba0df27749ba4L66-R69) [/#diff-caa02fa9a2ba17ac3ed7eec32e22df6db3eecb966f617e8e772ba0df27749ba4L79-R100](https://github.com/pagopa///issues/diff-caa02fa9a2ba17ac3ed7eec32e22df6db3eecb966f617e8e772ba0df27749ba4L79-R100) [/#diff-caa02fa9a2ba17ac3ed7eec32e22df6db3eecb966f617e8e772ba0df27749ba4L97-R117](https://github.com/pagopa///issues/diff-caa02fa9a2ba17ac3ed7eec32e22df6db3eecb966f617e8e772ba0df27749ba4L97-R117) [/#diff-22964a5c3dd572fad596fd7a73380bd73b6dc65bb5708977c3ed9e2e819718b6R38-L39](https://github.com/pagopa///issues/diff-22964a5c3dd572fad596fd7a73380bd73b6dc65bb5708977c3ed9e2e819718b6R38-L39) [/#diff-22964a5c3dd572fad596fd7a73380bd73b6dc65bb5708977c3ed9e2e819718b6L48-R49](https://github.com/pagopa///issues/diff-22964a5c3dd572fad596fd7a73380bd73b6dc65bb5708977c3ed9e2e819718b6L48-R49) [/#diff-22964a5c3dd572fad596fd7a73380bd73b6dc65bb5708977c3ed9e2e819718b6R80-R92](https://github.com/pagopa///issues/diff-22964a5c3dd572fad596fd7a73380bd73b6dc65bb5708977c3ed9e2e819718b6R80-R92) [/#diff-3b5804f9dc57861be248091441b9d0ed0b3a82b6d81d0313c293977dadf1c9e4L55-R69](https://github.com/pagopa///issues/diff-3b5804f9dc57861be248091441b9d0ed0b3a82b6d81d0313c293977dadf1c9e4L55-R69) [/#diff-3b5804f9dc57861be248091441b9d0ed0b3a82b6d81d0313c293977dadf1c9e4R143-R144](https://github.com/pagopa///issues/diff-3b5804f9dc57861be248091441b9d0ed0b3a82b6d81d0313c293977dadf1c9e4R143-R144) [/#diff-631d9265c886b204154c839ec89be5851f616bc9e659b5fdc6fb57f62932397bL13-R14](https://github.com/pagopa///issues/diff-631d9265c886b204154c839ec89be5851f616bc9e659b5fdc6fb57f62932397bL13-R14) [/#diff-631d9265c886b204154c839ec89be5851f616bc9e659b5fdc6fb57f62932397bR36-R39](https://github.com/pagopa///issues/diff-631d9265c886b204154c839ec89be5851f616bc9e659b5fdc6fb57f62932397bR36-R39)
* [[IOPLT-1547](https://pagopa.atlassian.net/browse/IOPLT-1547)] Switch the endpoint of CDN to the new domain ([#7944](https://github.com/pagopa/io-app/issues/7944)) ([7de4c26](https://github.com/pagopa/io-app/commit/7de4c26e2ec00264ec7de0946a235da05414fd02))

## [3.27.0-rc.4](https://github.com/pagopa/io-app/compare/3.27.0-rc.3...3.27.0-rc.4) (2026-03-23)

## [3.27.0-rc.3](https://github.com/pagopa/io-app/compare/3.27.0-rc.2...3.27.0-rc.3) (2026-03-23)


### Features

* **IT Wallet:** [[SIW-3953](https://pagopa.atlassian.net/browse/SIW-3953)] new KO no CIE fallback cases ([#7919](https://github.com/pagopa/io-app/issues/7919)) ([7a61b4b](https://github.com/pagopa/io-app/commit/7a61b4bac2a48a3e514332eadba396c2c8b933ad))


### Bug Fixes

* **IT-Wallet:** [[SIW-4014](https://pagopa.atlassian.net/browse/SIW-4014)] Handle cta in `ItwRemoteAuthResponseScreen` ([#7937](https://github.com/pagopa/io-app/issues/7937)) ([b227116](https://github.com/pagopa/io-app/commit/b2271164a431659e619847a65803c79ac8797fbe))


### Chores

* [[IOPLT-0000](https://pagopa.atlassian.net/browse/IOPLT-0000)] Removes not necessary android permission for expo-screen-capture and patches to fix iOS black screen blocking UI ([#7952](https://github.com/pagopa/io-app/issues/7952)) ([12bf27e](https://github.com/pagopa/io-app/commit/12bf27eed53a2841d4ef0ddb67fe7b4aba76f6ad))

## [3.27.0-rc.2](https://github.com/pagopa/io-app/compare/3.27.0-rc.1...3.27.0-rc.2) (2026-03-20)


### Features

* [[IOPLT-1572](https://pagopa.atlassian.net/browse/IOPLT-1572)] Adds expo-modules support and install expo-screen-capture ([#7840](https://github.com/pagopa/io-app/issues/7840)) ([ac74742](https://github.com/pagopa/io-app/commit/ac74742afdda720d913fda3f1519984adc0dcd2b))


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Update session manager version ([#7947](https://github.com/pagopa/io-app/issues/7947)) ([865e16c](https://github.com/pagopa/io-app/commit/865e16c69ce1edfc14585b5e26940eaf2e616fd1))

## [3.27.0-rc.1](https://github.com/pagopa/io-app/compare/3.27.0-rc.0...3.27.0-rc.1) (2026-03-18)


### Features

* [[IOCOM-2995](https://pagopa.atlassian.net/browse/IOCOM-2995)] SEND AAR TTL errors tracking ([#7938](https://github.com/pagopa/io-app/issues/7938)) ([fd699f9](https://github.com/pagopa/io-app/commit/fd699f94b851f34404db44f053e770bf60e11903))

## [3.27.0-rc.0](https://github.com/pagopa/io-app/compare/3.26.0-rc.2...3.27.0-rc.0) (2026-03-17)


### Features

* [[IOCOM-2969](https://pagopa.atlassian.net/browse/IOCOM-2969)] SEND AAR TTL error screens ([#7897](https://github.com/pagopa/io-app/issues/7897)) ([64a5bba](https://github.com/pagopa/io-app/commit/64a5bba741cb1628519513778fc1f9a04bee5eb2))
* [[IOCOM-3038](https://pagopa.atlassian.net/browse/IOCOM-3038)] SEND AAR flow tracking refactor ([#7936](https://github.com/pagopa/io-app/issues/7936)) ([d8da09a](https://github.com/pagopa/io-app/commit/d8da09a74bf8b06ec92284f3d3ebd26dad437808))
* [[IOPLT-1555](https://pagopa.atlassian.net/browse/IOPLT-1555)] Properly handles app language selection and persistence ([#7817](https://github.com/pagopa/io-app/issues/7817)) ([cd307b8](https://github.com/pagopa/io-app/commit/cd307b88470d59c2c7a084cfda7efd8afa777600))
* **IT-Wallet:** [[SIW-3854](https://pagopa.atlassian.net/browse/SIW-3854)] Add cta for expired/invalid mDL ([#7894](https://github.com/pagopa/io-app/issues/7894)) ([9b40c44](https://github.com/pagopa/io-app/commit/9b40c44c4481bdb88d81b078fe15bd898fdb8011))


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Adjust bottom-sheet spacing ([#7927](https://github.com/pagopa/io-app/issues/7927)) ([1546b8f](https://github.com/pagopa/io-app/commit/1546b8f57299b61172f94db9427fe91df32d40bc))
* [[IOPLT-1661](https://pagopa.atlassian.net/browse/IOPLT-1661)] Update `react-native-bottom-sheet` and relative patch ([#7914](https://github.com/pagopa/io-app/issues/7914)) ([949f9d5](https://github.com/pagopa/io-app/commit/949f9d5b7b39ebbf17ac7d19051356f192b40c19))
* [[IOPLT-1689](https://pagopa.atlassian.net/browse/IOPLT-1689)] Remove duplicated values from locales ([#7934](https://github.com/pagopa/io-app/issues/7934)) ([2b0dbc3](https://github.com/pagopa/io-app/commit/2b0dbc32040f920d43f0b1cbd8b75eba2860d59f))
* [[SIW-3986](https://pagopa.atlassian.net/browse/SIW-3986)] Introduce support for multiple IT-Wallet specs versions ([#7926](https://github.com/pagopa/io-app/issues/7926)) ([9371f6b](https://github.com/pagopa/io-app/commit/9371f6b179e22ba80c84a52bb791f9df2a3541c6))

## [3.26.0-rc.2](https://github.com/pagopa/io-app/compare/3.26.0-rc.1...3.26.0-rc.2) (2026-03-12)


### Chores

* [[IOPLT-1458](https://pagopa.atlassian.net/browse/IOPLT-1458)] Disables connectivity check on background app state ([#7675](https://github.com/pagopa/io-app/issues/7675)) ([23fb2f6](https://github.com/pagopa/io-app/commit/23fb2f6ce614e59db83afd38b1cfd9b328d334cc))
* [[IOPLT-1684](https://pagopa.atlassian.net/browse/IOPLT-1684)] Removes unused locales from translation files ([#7929](https://github.com/pagopa/io-app/issues/7929)) ([6a21301](https://github.com/pagopa/io-app/commit/6a213011410ce453c969ccc273cd77639f6b4299))

## [3.26.0-rc.1](https://github.com/pagopa/io-app/compare/3.26.0-rc.0...3.26.0-rc.1) (2026-03-11)


### Bug Fixes

* **IT-Wallet:** [[SIW-4013](https://pagopa.atlassian.net/browse/SIW-4013)] Add check to display frequency header exclusively for the L3 reissuance flow ([#7931](https://github.com/pagopa/io-app/issues/7931)) ([b464817](https://github.com/pagopa/io-app/commit/b464817cbac59337f2da3aa542ef6e776f57688c))


### Chores

* [[IOPLT-1688](https://pagopa.atlassian.net/browse/IOPLT-1688)] Add `eslint-plugin-i18next` to avoid not-localized hardcoded strings ([#7932](https://github.com/pagopa/io-app/issues/7932)) ([fb8d36a](https://github.com/pagopa/io-app/commit/fb8d36aaa8b088d681953ab1d48945d4ce62e773))

## [3.26.0-rc.0](https://github.com/pagopa/io-app/compare/3.25.0-rc.5...3.26.0-rc.0) (2026-03-11)


### Features

* **IT-Wallet:** [[SIW-3965](https://pagopa.atlassian.net/browse/SIW-3965)] Add `credential_type` property to remote presentation tracking  ([#7923](https://github.com/pagopa/io-app/issues/7923)) ([00374ca](https://github.com/pagopa/io-app/commit/00374ca7c702f61bde7a0b51a01cc0f3ecc77eff))
* [[IOPLT-0000](https://pagopa.atlassian.net/browse/IOPLT-0000)] DS search component bar ([#7920](https://github.com/pagopa/io-app/issues/7920)) ([a253e88](https://github.com/pagopa/io-app/commit/a253e889c269f5bf139bfd8ef18de463d79a6586))
* **IT Wallet:** [[SIW-3947](https://pagopa.atlassian.net/browse/SIW-3947)] new L3 onboarding screen ([#7885](https://github.com/pagopa/io-app/issues/7885)) ([02f5ff8](https://github.com/pagopa/io-app/commit/02f5ff80be712c613e60f0c589df26269583ad18))
* **IT-Wallet:** [[SIW-3919](https://pagopa.atlassian.net/browse/SIW-3919)] add hardware key invalid error handling ([#7908](https://github.com/pagopa/io-app/issues/7908)) ([2fbe474](https://github.com/pagopa/io-app/commit/2fbe4745d21b217ca987af5457f820b753d1825b))
* [[IOPLT-1607](https://pagopa.atlassian.net/browse/IOPLT-1607)] Adds new OS banner dismission on available messages home banner ([#7896](https://github.com/pagopa/io-app/issues/7896)) ([4687421](https://github.com/pagopa/io-app/commit/4687421c673e6796b3cdbcfd8ab69b11a63e8d03)), closes [pagopa/io-services-metadata#1152](https://github.com/pagopa/io-services-metadata/issues/1152)


### Bug Fixes

* [[IEL-132](https://pagopa.atlassian.net/browse/IEL-132)] fci support category ([#7912](https://github.com/pagopa/io-app/issues/7912)) ([cb27add](https://github.com/pagopa/io-app/commit/cb27addcacf7595c6506b96d092e76759b471d47))
* [[IEL-170](https://pagopa.atlassian.net/browse/IEL-170)] Check valid document response for sign_challenge ([#7915](https://github.com/pagopa/io-app/issues/7915)) ([a2e3d9f](https://github.com/pagopa/io-app/commit/a2e3d9f8efa6ff3bf8da05c29d396cb43a6bb8f4))
* **IT-Wallet:** [[SIW-3848](https://pagopa.atlassian.net/browse/SIW-3848)] Separate tracking select identification mode methods for L3 issuance ([#7873](https://github.com/pagopa/io-app/issues/7873)) ([dec158e](https://github.com/pagopa/io-app/commit/dec158e829c7b9cf581c012fd0c5fc4fa20ce49c))
* **IT-Wallet:** [[SIW-3959](https://pagopa.atlassian.net/browse/SIW-3959)] Reset wallet on wallet instance status not found ([#7898](https://github.com/pagopa/io-app/issues/7898)) ([0f305fb](https://github.com/pagopa/io-app/commit/0f305fb34150a73029bf4f8fc63183f0ed1fa9ad))
* **IT-Wallet:** [[SIW-3997](https://pagopa.atlassian.net/browse/SIW-3997)] Recover from invalid DCAppAttest key during wallet instance attestation ([#7917](https://github.com/pagopa/io-app/issues/7917)) ([e524f15](https://github.com/pagopa/io-app/commit/e524f15b15a339f3f45e0a29fa3ae0912b41d407))
* **IT-Wallet:** [[SIW-4008](https://pagopa.atlassian.net/browse/SIW-4008)] Adjust views spacing in L3 Onboarding screen ([#7921](https://github.com/pagopa/io-app/issues/7921)) ([0fddced](https://github.com/pagopa/io-app/commit/0fddcedd6c8a73d8c656e8914d15a1ebbdfb6639))
* **IT-Wallet:** [[SIW-4012](https://pagopa.atlassian.net/browse/SIW-4012)] fix MDOC credential issuance on IT-Wallet activation ([#7925](https://github.com/pagopa/io-app/issues/7925)) ([b795e1d](https://github.com/pagopa/io-app/commit/b795e1d08228ffb3ac9d8483732dbf71ca7077e5))
* **itw:** [[SIW-3989](https://pagopa.atlassian.net/browse/SIW-3989)] fix missing ITW Zendesk metadata and extract shared primitive ([#7918](https://github.com/pagopa/io-app/issues/7918)) ([97e0871](https://github.com/pagopa/io-app/commit/97e087137af49935105abfc204d5f453e397dfaa))
* [[IOCOM-2990](https://pagopa.atlassian.net/browse/IOCOM-2990)] SEND AAR CIE error/tracking misalignment ([#7880](https://github.com/pagopa/io-app/issues/7880)) ([9e779c8](https://github.com/pagopa/io-app/commit/9e779c81fa5645cff51f60f41a2b96ce96f4a6e9))
* [[IOPLT-1656](https://pagopa.atlassian.net/browse/IOPLT-1656)] Fixes bold texts not showing on IOMarkdown rendering on Android ([#7913](https://github.com/pagopa/io-app/issues/7913)) ([8ffb67b](https://github.com/pagopa/io-app/commit/8ffb67bfd8de5ec5362ee12c9909a2a4efddc53c))


### Chores

* [[IOPLT-1658](https://pagopa.atlassian.net/browse/IOPLT-1658)] Refactors TranslationKeys and Locales typedef ([#7928](https://github.com/pagopa/io-app/issues/7928)) ([1102875](https://github.com/pagopa/io-app/commit/1102875543ef0985b0b2e9bf31710f360df526f6))
* **release:** 3.25.0-rc.7 ([#7924](https://github.com/pagopa/io-app/issues/7924)) ([17e6e09](https://github.com/pagopa/io-app/commit/17e6e096fca00542bcc100b2e0049c9611e78412))
* [[IOPID-000](https://pagopa.atlassian.net/browse/IOPID-000)] Update label for `CameraPermissionView` component ([#7922](https://github.com/pagopa/io-app/issues/7922)) ([c42d0f4](https://github.com/pagopa/io-app/commit/c42d0f4e0a5d97bb98db90fceb5cbe9df93aa11f))
* [[IOPID-3782](https://pagopa.atlassian.net/browse/IOPID-3782)] Update default ToS version to 5.4 ([#7904](https://github.com/pagopa/io-app/issues/7904)) ([774eab1](https://github.com/pagopa/io-app/commit/774eab10e22f4688987f7b3b8d5d966d051d05a7))
* [[IOPLT-1657](https://pagopa.atlassian.net/browse/IOPLT-1657)] Temporary disables OTA updates on app locales ([#7907](https://github.com/pagopa/io-app/issues/7907)) ([aca19d0](https://github.com/pagopa/io-app/commit/aca19d08f9277e7ba4b85ba857baaec5e2d9a0b9))
* [[IOPLT-1667](https://pagopa.atlassian.net/browse/IOPLT-1667)] Update `io-app-design-system` to `6.0.5` ([#7910](https://github.com/pagopa/io-app/issues/7910)) ([a942d02](https://github.com/pagopa/io-app/commit/a942d020bbe27af440b4f73a06159647bdc1f0a5))

## [3.25.0-rc.7](https://github.com/pagopa/io-app/compare/3.25.0-rc.6...3.25.0-rc.7) (2026-03-09)


### Chores

* [[IOPLT-1657](https://pagopa.atlassian.net/browse/IOPLT-1657)] Temporary disables OTA updates on app locales ([#7907](https://github.com/pagopa/io-app/issues/7907)) ([223f5b5](https://github.com/pagopa/io-app/commit/223f5b5adf9c4f468551832a0e0f5c9c469c9315))

## [3.25.0-rc.6](https://github.com/pagopa/io-app/compare/3.25.0-rc.3...3.25.0-rc.6) (2026-03-09)


### Chores

* **release:** 3.25.0-rc.5 ([fead9e3](https://github.com/pagopa/io-app/commit/fead9e305a84fa2f9b4380f919eaa58a353277d2))
* [[IOPID-000](https://pagopa.atlassian.net/browse/IOPID-000)] Update label for `CameraPermissionView` component ([#7922](https://github.com/pagopa/io-app/issues/7922)) ([177f799](https://github.com/pagopa/io-app/commit/177f7999fb5cc8488335df362506f8305f3b699a))

## [3.25.0-rc.5](https://github.com/pagopa/io-app/compare/3.25.0-rc.4...3.25.0-rc.5) (2026-03-02)


### Bug Fixes

* **IT-Wallet:** [[SIW-3936](https://pagopa.atlassian.net/browse/SIW-3936)] Update tracking for users without CIE card in L3 upgrade flow ([#7901](https://github.com/pagopa/io-app/issues/7901)) ([623f895](https://github.com/pagopa/io-app/commit/623f8950d2123e2b64ecd19b6097db635f6932be))


### Chores

* [[IOPLT-1636](https://pagopa.atlassian.net/browse/IOPLT-1636)] Adds tracking information for ingress_timeout when versionInfo is not loaded ([#7906](https://github.com/pagopa/io-app/issues/7906)) ([f0fad8f](https://github.com/pagopa/io-app/commit/f0fad8f38bc25804be3502a34cb7c85df088f282))
* [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Bump io-react-native-cie to v1.3.5-rc.2 ([#7905](https://github.com/pagopa/io-app/issues/7905)) ([93cfeab](https://github.com/pagopa/io-app/commit/93cfeab65fa5d7601a41a94c7a0bba1c83ee5c01))
* **IT-Wallet:** [[SIW-3938](https://pagopa.atlassian.net/browse/SIW-3938)] Update ITW_ID_method assignment during PID issuance for analytics tracking ([#7889](https://github.com/pagopa/io-app/issues/7889)) ([7fefc54](https://github.com/pagopa/io-app/commit/7fefc54d6f1893275305bd89b803d0a2515c0b36))

## [3.25.0-rc.4](https://github.com/pagopa/io-app/compare/3.25.0-rc.3...3.25.0-rc.4) (2026-03-02)


### Chores

* [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Bump io-react-native-cie to v1.3.5-rc.1 ([#7903](https://github.com/pagopa/io-app/issues/7903)) ([6bc3dc5](https://github.com/pagopa/io-app/commit/6bc3dc5ff0b88ca96e722277f2d4299c93466791))

## [3.25.0-rc.3](https://github.com/pagopa/io-app/compare/3.25.0-rc.2...3.25.0-rc.3) (2026-02-26)


### Features

* [[IOPLT-1609](https://pagopa.atlassian.net/browse/IOPLT-1609)] Add the new `GuidedTour` to create a multi-step tour ([#7866](https://github.com/pagopa/io-app/issues/7866)) ([491c55b](https://github.com/pagopa/io-app/commit/491c55b8ad15479c3aa72ff98abe365f8dc922c0))


### Bug Fixes

* [[IOPID-3776](https://pagopa.atlassian.net/browse/IOPID-3776)] Resolve login issue after logout caused by versionInfo check ([#7899](https://github.com/pagopa/io-app/issues/7899)) ([f0b0f8c](https://github.com/pagopa/io-app/commit/f0b0f8c063737c1ecefe7e9893f241ae7ba5c8bf))
* **IT-Wallet:** [[SIW-3935](https://pagopa.atlassian.net/browse/SIW-3935)] Fix pixelation, centering and flip flicker on skeuomorphic card ([#7891](https://github.com/pagopa/io-app/issues/7891)) ([786d464](https://github.com/pagopa/io-app/commit/786d464d0467143a48bce1aa23eb38c373860b36))


### Chores

* **IT-Wallet:** [[SIW-3961](https://pagopa.atlassian.net/browse/SIW-3961)] Skip status assertion for expired JWTs ([#7887](https://github.com/pagopa/io-app/issues/7887)) ([ba4dcdf](https://github.com/pagopa/io-app/commit/ba4dcdfccc3668df5ccef9e77adfbaf67da408e6)), closes [/#diff-2c4d7ce41c7ab3a00e1babf88236acc32c065e2f2d2d77f2705cd661b436d257R21-R33](https://github.com/pagopa///issues/diff-2c4d7ce41c7ab3a00e1babf88236acc32c065e2f2d2d77f2705cd661b436d257R21-R33) [/#diff-2c4d7ce41c7ab3a00e1babf88236acc32c065e2f2d2d77f2705cd661b436d257L36-L37](https://github.com/pagopa///issues/diff-2c4d7ce41c7ab3a00e1babf88236acc32c065e2f2d2d77f2705cd661b436d257L36-L37) [/#diff-2c4d7ce41c7ab3a00e1babf88236acc32c065e2f2d2d77f2705cd661b436d257L53-L54](https://github.com/pagopa///issues/diff-2c4d7ce41c7ab3a00e1babf88236acc32c065e2f2d2d77f2705cd661b436d257L53-L54) [/#diff-2c4d7ce41c7ab3a00e1babf88236acc32c065e2f2d2d77f2705cd661b436d257L70-L71](https://github.com/pagopa///issues/diff-2c4d7ce41c7ab3a00e1babf88236acc32c065e2f2d2d77f2705cd661b436d257L70-L71)
* [[IOPLT-1644](https://pagopa.atlassian.net/browse/IOPLT-1644)] Adopt new `reanimated` declarative APIs for `AnimatedCameraMarker` animation ([#7893](https://github.com/pagopa/io-app/issues/7893)) ([647e615](https://github.com/pagopa/io-app/commit/647e615a382e97d4c2faead82b97c628f48b239f))

## [3.25.0-rc.2](https://github.com/pagopa/io-app/compare/3.25.0-rc.1...3.25.0-rc.2) (2026-02-24)


### Features

* **IT-Wallet:** [[SIW-3867](https://pagopa.atlassian.net/browse/SIW-3867)] Adds HCE support detection to NFC utilities and UI ([#7849](https://github.com/pagopa/io-app/issues/7849)) ([b2a7aff](https://github.com/pagopa/io-app/commit/b2a7aff29ef5dee69dcb54c141c173c3f87f3443)), closes [/#diff-64cdb5aa487d7245be71565d666e82d0b112e5c9054cd881d46849a1161385bcL14-R14](https://github.com/pagopa///issues/diff-64cdb5aa487d7245be71565d666e82d0b112e5c9054cd881d46849a1161385bcL14-R14) [/#diff-64cdb5aa487d7245be71565d666e82d0b112e5c9054cd881d46849a1161385bcL29-R29](https://github.com/pagopa///issues/diff-64cdb5aa487d7245be71565d666e82d0b112e5c9054cd881d46849a1161385bcL29-R29) [/#diff-bbd7d33224ff60195e508acdea642d232b907e1511bb81319315f398d0cd9482L8-R8](https://github.com/pagopa///issues/diff-bbd7d33224ff60195e508acdea642d232b907e1511bb81319315f398d0cd9482L8-R8) [/#diff-c5a0c95553c4b31aa62b4699e577655d7c97dc5bd289fa32983a00c2078c0910L7-R9](https://github.com/pagopa///issues/diff-c5a0c95553c4b31aa62b4699e577655d7c97dc5bd289fa32983a00c2078c0910L7-R9) [/#diff-c02811efedb8e9cb7aaad10d12d84d885d5bc72aee42653fb21a479b8a6d20ebL28-R30](https://github.com/pagopa///issues/diff-c02811efedb8e9cb7aaad10d12d84d885d5bc72aee42653fb21a479b8a6d20ebL28-R30) [/#diff-c02811efedb8e9cb7aaad10d12d84d885d5bc72aee42653fb21a479b8a6d20ebL49-R62](https://github.com/pagopa///issues/diff-c02811efedb8e9cb7aaad10d12d84d885d5bc72aee42653fb21a479b8a6d20ebL49-R62) [/#diff-3433055def6a3df880e2b655fd3db03699e378242a4d3714ec421c8df37cc06aL5-R5](https://github.com/pagopa///issues/diff-3433055def6a3df880e2b655fd3db03699e378242a4d3714ec421c8df37cc06aL5-R5) [/#diff-3433055def6a3df880e2b655fd3db03699e378242a4d3714ec421c8df37cc06aL39-R42](https://github.com/pagopa///issues/diff-3433055def6a3df880e2b655fd3db03699e378242a4d3714ec421c8df37cc06aL39-R42) [/#diff-3433055def6a3df880e2b655fd3db03699e378242a4d3714ec421c8df37cc06aR61-R73](https://github.com/pagopa///issues/diff-3433055def6a3df880e2b655fd3db03699e378242a4d3714ec421c8df37cc06aR61-R73) [/#diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31L23-R23](https://github.com/pagopa///issues/diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31L23-R23) [/#diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31L82-R82](https://github.com/pagopa///issues/diff-1679e0f2fa3191277b8e23ec38dd7abbe0543d528050a026d1580c242239ee31L82-R82) [/#diff-6598de841c61ddba0641f1d460ef91602257e3e3b6ae1b7e0cb18e7d3b4f0ac6R7-R54](https://github.com/pagopa///issues/diff-6598de841c61ddba0641f1d460ef91602257e3e3b6ae1b7e0cb18e7d3b4f0ac6R7-R54) [/#diff-6598de841c61ddba0641f1d460ef91602257e3e3b6ae1b7e0cb18e7d3b4f0ac6R110](https://github.com/pagopa///issues/diff-6598de841c61ddba0641f1d460ef91602257e3e3b6ae1b7e0cb18e7d3b4f0ac6R110)


### Bug Fixes

* [[IEL-93](https://pagopa.atlassian.net/browse/IEL-93)] Reload signature data on Fci flow retry ([#7868](https://github.com/pagopa/io-app/issues/7868)) ([08b2102](https://github.com/pagopa/io-app/commit/08b21025a8eb04583bb755b4360dfd6f65f51a41))
* [[IOCOM-2999](https://pagopa.atlassian.net/browse/IOCOM-2999)] SEND AAR details android back button edge case ([#7883](https://github.com/pagopa/io-app/issues/7883)) ([c18cca0](https://github.com/pagopa/io-app/commit/c18cca0ca7760f4329140c01bfded727f91d33d8))


### Chores

* **IT-Wallet:** [[SIW-3754](https://pagopa.atlassian.net/browse/SIW-3754)] Bump CIE SDK version + CIE Playgrounds refactoring ([#7863](https://github.com/pagopa/io-app/issues/7863)) ([67217ae](https://github.com/pagopa/io-app/commit/67217aedd03677966504975a99597d92ae66b384)), closes [/#diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L9-R9](https://github.com/pagopa///issues/diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L9-R9) [/#diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L194-R188](https://github.com/pagopa///issues/diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L194-R188) [/#diff-266f5a0d436e918b4c6a8ce655ece9527fb76226fbfb44f7f2d16bf1069b269aL38-L49](https://github.com/pagopa///issues/diff-266f5a0d436e918b4c6a8ce655ece9527fb76226fbfb44f7f2d16bf1069b269aL38-L49) [/#diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594L6-L8](https://github.com/pagopa///issues/diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594L6-L8) [/#diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594L42-L48](https://github.com/pagopa///issues/diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594L42-L48) [/#diff-24586d98f58c5bf73f2b4ebca29ef8054b5b412715908bcde0696b2ad61c20b9R1-R76](https://github.com/pagopa///issues/diff-24586d98f58c5bf73f2b4ebca29ef8054b5b412715908bcde0696b2ad61c20b9R1-R76) [/#diff-26f27f3febed039655f9d29b73543577335a0651cd45148bc2d98b731877aa68R1-R12](https://github.com/pagopa///issues/diff-26f27f3febed039655f9d29b73543577335a0651cd45148bc2d98b731877aa68R1-R12) [/#diff-8ec170f857dc1d944062782dce52f7f281db1f223a01281e9177cc9eac2ea1fdR1-R10](https://github.com/pagopa///issues/diff-8ec170f857dc1d944062782dce52f7f281db1f223a01281e9177cc9eac2ea1fdR1-R10) [/#diff-4de2e00cec46b685293e2428c73a769f075888b6c109df62fc408698d9b8a5a3L385-L397](https://github.com/pagopa///issues/diff-4de2e00cec46b685293e2428c73a769f075888b6c109df62fc408698d9b8a5a3L385-L397) [/#diff-3cbe9ab9a2ab9e89c6b737e8e89c568728ee48f7d5613d750a69d40c4a9cff9cL1-L148](https://github.com/pagopa///issues/diff-3cbe9ab9a2ab9e89c6b737e8e89c568728ee48f7d5613d750a69d40c4a9cff9cL1-L148) [/#diff-2a666c6a38fc28f29a99f0d60b469387430fd5a4e227e0068e2b87ed0d9183e2R1-R103](https://github.com/pagopa///issues/diff-2a666c6a38fc28f29a99f0d60b469387430fd5a4e227e0068e2b87ed0d9183e2R1-R103) [/#diff-084dc935110db6d3af9202dbcd485d896d3e5c9317d80ed3c29eeb47bdc19be0L4-R26](https://github.com/pagopa///issues/diff-084dc935110db6d3af9202dbcd485d896d3e5c9317d80ed3c29eeb47bdc19be0L4-R26) [/#diff-084dc935110db6d3af9202dbcd485d896d3e5c9317d80ed3c29eeb47bdc19be0L85-R89](https://github.com/pagopa///issues/diff-084dc935110db6d3af9202dbcd485d896d3e5c9317d80ed3c29eeb47bdc19be0L85-R89) [/#diff-50c664e64127cabea37cfededf6ed88efd0307a0a7c73b88c514bb98c4a067acL39-R40](https://github.com/pagopa///issues/diff-50c664e64127cabea37cfededf6ed88efd0307a0a7c73b88c514bb98c4a067acL39-R40) [/#diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519L64-R64](https://github.com/pagopa///issues/diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519L64-R64)
* **IT-Wallet:** [[SIW-3849](https://pagopa.atlassian.net/browse/SIW-3849)] Add source to avoid sending mixpanel method tracking on notfound bottomsheet ([#7867](https://github.com/pagopa/io-app/issues/7867)) ([f513653](https://github.com/pagopa/io-app/commit/f51365373c2d5a3efee189b59a20337186585843))

## [3.25.0-rc.1](https://github.com/pagopa/io-app/compare/3.25.0-rc.0...3.25.0-rc.1) (2026-02-23)


### Features

* **IT-Wallet:** [[SIW-3855](https://pagopa.atlassian.net/browse/SIW-3855)] Enrich credential's metadata with `verification` claim and Wallet's spec version ([#7838](https://github.com/pagopa/io-app/issues/7838)) ([631c6a1](https://github.com/pagopa/io-app/commit/631c6a1ea8a6b5607992a5574ae743f6f0917da8)), closes [/#diff-a8de9723adbb6196cc33300f3b0260ff270e8e57eb4c55bbd1f4050c239235eeR26-R29](https://github.com/pagopa///issues/diff-a8de9723adbb6196cc33300f3b0260ff270e8e57eb4c55bbd1f4050c239235eeR26-R29) [/#diff-a8de9723adbb6196cc33300f3b0260ff270e8e57eb4c55bbd1f4050c239235eeL56-R53](https://github.com/pagopa///issues/diff-a8de9723adbb6196cc33300f3b0260ff270e8e57eb4c55bbd1f4050c239235eeL56-R53) [/#diff-a8de9723adbb6196cc33300f3b0260ff270e8e57eb4c55bbd1f4050c239235eeL82-L107](https://github.com/pagopa///issues/diff-a8de9723adbb6196cc33300f3b0260ff270e8e57eb4c55bbd1f4050c239235eeL82-L107) [/#diff-a873fdea74242c389308a731d5c65efbc4ade8cc0431289b12b7b42d7ee6ea6eL69-R76](https://github.com/pagopa///issues/diff-a873fdea74242c389308a731d5c65efbc4ade8cc0431289b12b7b42d7ee6ea6eL69-R76) [/#diff-9025fadd5f1a880e9b4dbfdec18fb3521e932ff4c09b5cb401da0c33c8fe3bd6R128-R129](https://github.com/pagopa///issues/diff-9025fadd5f1a880e9b4dbfdec18fb3521e932ff4c09b5cb401da0c33c8fe3bd6R128-R129) [/#diff-1978cbc9af25f6680bf8051b1cb976a01dac3be4b58c4ab38ccf2cbcd72697f8L280-R284](https://github.com/pagopa///issues/diff-1978cbc9af25f6680bf8051b1cb976a01dac3be4b58c4ab38ccf2cbcd72697f8L280-R284) [/#diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3L208-R216](https://github.com/pagopa///issues/diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3L208-R216) [/#diff-1978cbc9af25f6680bf8051b1cb976a01dac3be4b58c4ab38ccf2cbcd72697f8L280-R284](https://github.com/pagopa///issues/diff-1978cbc9af25f6680bf8051b1cb976a01dac3be4b58c4ab38ccf2cbcd72697f8L280-R284) [/#diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3L208-R216](https://github.com/pagopa///issues/diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3L208-R216) [/#diff-a0aaac11f684832cabbfd58aa1b0fe858d12481d6a6e54d7d8f1daba231385e2L2-R9](https://github.com/pagopa///issues/diff-a0aaac11f684832cabbfd58aa1b0fe858d12481d6a6e54d7d8f1daba231385e2L2-R9) [/#diff-b906f59b1894bb6692485770be29f66880ed599af81de3e0a9aa2a276cbc6546L18-R23](https://github.com/pagopa///issues/diff-b906f59b1894bb6692485770be29f66880ed599af81de3e0a9aa2a276cbc6546L18-R23) [/#diff-b906f59b1894bb6692485770be29f66880ed599af81de3e0a9aa2a276cbc6546L78-R83](https://github.com/pagopa///issues/diff-b906f59b1894bb6692485770be29f66880ed599af81de3e0a9aa2a276cbc6546L78-R83)


### Bug Fixes

* [[IOCOM-3000](https://pagopa.atlassian.net/browse/IOCOM-3000)] message details F24 attachment bottomsheet missing navigation reference ([#7884](https://github.com/pagopa/io-app/issues/7884)) ([b33e0c7](https://github.com/pagopa/io-app/commit/b33e0c7cfc076061789d388f0c4b25f78a31463d))


### Chores

* [[IOPLT-1634](https://pagopa.atlassian.net/browse/IOPLT-1634)] Remove the Italian strings from English translations ([#7882](https://github.com/pagopa/io-app/issues/7882)) ([6efaa7e](https://github.com/pagopa/io-app/commit/6efaa7e280c13c419932ba7894ef244a1d303ec7))

## [3.25.0-rc.0](https://github.com/pagopa/io-app/compare/3.24.0-rc.4...3.25.0-rc.0) (2026-02-23)


### Features

* [[IEL-48](https://pagopa.atlassian.net/browse/IEL-48),[IEL-51](https://pagopa.atlassian.net/browse/IEL-51)] update feedback messages ([#7881](https://github.com/pagopa/io-app/issues/7881)) ([a51a851](https://github.com/pagopa/io-app/commit/a51a851517b498d72428e9c714d76449d2367858))
* [[IOCOM-2972](https://pagopa.atlassian.net/browse/IOCOM-2972)] SEND AAR delegation flow entry alert UI update  ([#7871](https://github.com/pagopa/io-app/issues/7871)) ([23019e1](https://github.com/pagopa/io-app/commit/23019e15807f5898437128cadfb4d82c0b98644a))
* [[IOCOM-2985](https://pagopa.atlassian.net/browse/IOCOM-2985)] SEND AAR  message details attachment TTL error alert ([#7875](https://github.com/pagopa/io-app/issues/7875)) ([12d85cb](https://github.com/pagopa/io-app/commit/12d85cb9b9c0d6755d1db6c03a9de506fef8e513))
* [[IOPLT-1317](https://pagopa.atlassian.net/browse/IOPLT-1317)] Retrieve app locales from remote CDN ([#7848](https://github.com/pagopa/io-app/issues/7848)) ([a0fa5dd](https://github.com/pagopa/io-app/commit/a0fa5dd1d7edc7957d6954403deee4f1a986a312)), closes [pagopa/io-dev-api-server#573](https://github.com/pagopa/io-dev-api-server/issues/573)


### Bug Fixes

* [[IEL-114](https://pagopa.atlassian.net/browse/IEL-114)] Fix double call to `/validated-document` endpoint ([#7879](https://github.com/pagopa/io-app/issues/7879)) ([f800623](https://github.com/pagopa/io-app/commit/f80062334d73a10a68caf4b05b159ba713ccfe47))
* [[IOPID-3758](https://pagopa.atlassian.net/browse/IOPID-3758)] Prevent unnecessary `BIOMETRIC_ERROR` tracking in Mixpanel ([#7876](https://github.com/pagopa/io-app/issues/7876)) ([b7e27d8](https://github.com/pagopa/io-app/commit/b7e27d8796374a4fa42b5dd0311e8b41898aac57)), closes [/#diff-f1b567fd9a43d3ac2b5ea0042e3fd85db7cf41c709d5c68c26a96f7845973098R43-R48](https://github.com/pagopa///issues/diff-f1b567fd9a43d3ac2b5ea0042e3fd85db7cf41c709d5c68c26a96f7845973098R43-R48) [/#diff-f1b567fd9a43d3ac2b5ea0042e3fd85db7cf41c709d5c68c26a96f7845973098L59-R67](https://github.com/pagopa///issues/diff-f1b567fd9a43d3ac2b5ea0042e3fd85db7cf41c709d5c68c26a96f7845973098L59-R67) [/#diff-feb511c97b2f03233931c90ef8a81e78f5b7061e815835702f50c9d490bf6f91L72-R72](https://github.com/pagopa///issues/diff-feb511c97b2f03233931c90ef8a81e78f5b7061e815835702f50c9d490bf6f91L72-R72) [/#diff-8d3b0d85ef48affcc92fc2765f98c2b641b575b384b9bf2afc19d7212b816b8fL67-R67](https://github.com/pagopa///issues/diff-8d3b0d85ef48affcc92fc2765f98c2b641b575b384b9bf2afc19d7212b816b8fL67-R67) [/#diff-067a8dd47bd528cf48a5bedaf8a995fc046e4cb277ad28b922bc646be0920c7aL5-R5](https://github.com/pagopa///issues/diff-067a8dd47bd528cf48a5bedaf8a995fc046e4cb277ad28b922bc646be0920c7aL5-R5) [/#diff-067a8dd47bd528cf48a5bedaf8a995fc046e4cb277ad28b922bc646be0920c7aL23-R23](https://github.com/pagopa///issues/diff-067a8dd47bd528cf48a5bedaf8a995fc046e4cb277ad28b922bc646be0920c7aL23-R23) [/#diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L15-R15](https://github.com/pagopa///issues/diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L15-R15) [/#diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L60-R60](https://github.com/pagopa///issues/diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L60-R60) [/#diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L72-R72](https://github.com/pagopa///issues/diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L72-R72) [/#diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L86-R86](https://github.com/pagopa///issues/diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L86-R86) [/#diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L100-R100](https://github.com/pagopa///issues/diff-a73ad47e1c88b35b9a0ae450a6d5a6dce1561915b901f9b3b7aa2e251a95b7c6L100-R100)
* **IT-Wallet:** [[SIW-3921](https://pagopa.atlassian.net/browse/SIW-3921)] Add correct back handling to CIE card instructions screens (L2+) ([#7869](https://github.com/pagopa/io-app/issues/7869)) ([ad69409](https://github.com/pagopa/io-app/commit/ad69409a292b9cf0925ef37d9f95d5c00707c065)), closes [/#diff-61b4dff6b9b64ade00a44bbcdb772abfa61c551bd674d6808c72a97494cc3173R2-R28](https://github.com/pagopa///issues/diff-61b4dff6b9b64ade00a44bbcdb772abfa61c551bd674d6808c72a97494cc3173R2-R28) [/#diff-61b4dff6b9b64ade00a44bbcdb772abfa61c551bd674d6808c72a97494cc3173R45](https://github.com/pagopa///issues/diff-61b4dff6b9b64ade00a44bbcdb772abfa61c551bd674d6808c72a97494cc3173R45) [/#diff-6c80fa0054ece2defae0d56b7ef8dfbff10c2906d75e5f5b343ca0efeb59e40fR21-L47](https://github.com/pagopa///issues/diff-6c80fa0054ece2defae0d56b7ef8dfbff10c2906d75e5f5b343ca0efeb59e40fR21-L47) [/#diff-fe04bc2435b503724112dd1ba437d5d6b7c025e5017ee119888d9726b9a6d542L920-R921](https://github.com/pagopa///issues/diff-fe04bc2435b503724112dd1ba437d5d6b7c025e5017ee119888d9726b9a6d542L920-R921) [/#diff-fe04bc2435b503724112dd1ba437d5d6b7c025e5017ee119888d9726b9a6d542R933-R935](https://github.com/pagopa///issues/diff-fe04bc2435b503724112dd1ba437d5d6b7c025e5017ee119888d9726b9a6d542R933-R935)
* [[IEL-55](https://pagopa.atlassian.net/browse/IEL-55)]: Add missing title to sign clauses screen ([#7858](https://github.com/pagopa/io-app/issues/7858)) ([91b6e6d](https://github.com/pagopa/io-app/commit/91b6e6d02679c1809f11ad753638ed5f66dfe815))
* **IT-Wallet:** [[SIW-3922](https://pagopa.atlassian.net/browse/SIW-3922)] Fix method selection screen crashing on reissuance flow ([#7870](https://github.com/pagopa/io-app/issues/7870)) ([149e9e9](https://github.com/pagopa/io-app/commit/149e9e9fab8825384a1ce18479afd75905c05a6f))


### Chores

* [[IEL-113](https://pagopa.atlassian.net/browse/IEL-113)] Add bottomsheet on back no first document screen ([#7878](https://github.com/pagopa/io-app/issues/7878)) ([149141d](https://github.com/pagopa/io-app/commit/149141d558cd33edd7cca5a246f4781d75b7a032))
* [[IOPID-3754](https://pagopa.atlassian.net/browse/IOPID-3754)] Remove branded type ([#7877](https://github.com/pagopa/io-app/issues/7877)) ([36cbf79](https://github.com/pagopa/io-app/commit/36cbf79a94fbe0678712a9b1125ee29a929c440c)), closes [/#diff-ac04d289df4b924fd0e2cee9ddaa414ad33332daf86424260ab533c21a284193L49](https://github.com/pagopa///issues/diff-ac04d289df4b924fd0e2cee9ddaa414ad33332daf86424260ab533c21a284193L49) [/#diff-ac04d289df4b924fd0e2cee9ddaa414ad33332daf86424260ab533c21a284193L113-R112](https://github.com/pagopa///issues/diff-ac04d289df4b924fd0e2cee9ddaa414ad33332daf86424260ab533c21a284193L113-R112) [/#diff-ac04d289df4b924fd0e2cee9ddaa414ad33332daf86424260ab533c21a284193L345-R344](https://github.com/pagopa///issues/diff-ac04d289df4b924fd0e2cee9ddaa414ad33332daf86424260ab533c21a284193L345-R344) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L3](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L3) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L31-R30](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L31-R30) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L40-R39](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L40-R39) [/#diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050L20](https://github.com/pagopa///issues/diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050L20) [/#diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050L36-R35](https://github.com/pagopa///issues/diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050L36-R35) [/#diff-c6641369fa10a8dff8da4c10f42e9eb1f27e95b2f2b55fb6f5e74eae2e1c282aL2-R5](https://github.com/pagopa///issues/diff-c6641369fa10a8dff8da4c10f42e9eb1f27e95b2f2b55fb6f5e74eae2e1c282aL2-R5) [/#diff-c6641369fa10a8dff8da4c10f42e9eb1f27e95b2f2b55fb6f5e74eae2e1c282aL32-R31](https://github.com/pagopa///issues/diff-c6641369fa10a8dff8da4c10f42e9eb1f27e95b2f2b55fb6f5e74eae2e1c282aL32-R31) [/#diff-c6641369fa10a8dff8da4c10f42e9eb1f27e95b2f2b55fb6f5e74eae2e1c282aL47-R46](https://github.com/pagopa///issues/diff-c6641369fa10a8dff8da4c10f42e9eb1f27e95b2f2b55fb6f5e74eae2e1c282aL47-R46) [/#diff-7db38e71e3f814e10fc2a535835b290e0b9868fbae57d86287973eda9e03ddc8L15](https://github.com/pagopa///issues/diff-7db38e71e3f814e10fc2a535835b290e0b9868fbae57d86287973eda9e03ddc8L15) [/#diff-7db38e71e3f814e10fc2a535835b290e0b9868fbae57d86287973eda9e03ddc8L107-R106](https://github.com/pagopa///issues/diff-7db38e71e3f814e10fc2a535835b290e0b9868fbae57d86287973eda9e03ddc8L107-R106) [/#diff-23311d5bb2c1988b0bb073cf607754d85ae386e646a4243269396be34bd5eaefL19-R24](https://github.com/pagopa///issues/diff-23311d5bb2c1988b0bb073cf607754d85ae386e646a4243269396be34bd5eaefL19-R24) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L1](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L1) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L59-R58](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L59-R58) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L86-R85](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L86-R85) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L119-R118](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L119-R118) [/#diff-948a5f487728c606a50438fe8ca1d5e2bb559d624af94af430482f77794bc2e5L23-R25](https://github.com/pagopa///issues/diff-948a5f487728c606a50438fe8ca1d5e2bb559d624af94af430482f77794bc2e5L23-R25) [/#diff-0c7d648c29d4b7bbffe9da2d2caf187621947cbf24ecb003da52f43f006ad7f0L18](https://github.com/pagopa///issues/diff-0c7d648c29d4b7bbffe9da2d2caf187621947cbf24ecb003da52f43f006ad7f0L18) [/#diff-0c7d648c29d4b7bbffe9da2d2caf187621947cbf24ecb003da52f43f006ad7f0L31-R30](https://github.com/pagopa///issues/diff-0c7d648c29d4b7bbffe9da2d2caf187621947cbf24ecb003da52f43f006ad7f0L31-R30) [/#diff-d76c81913d8faa7cff22f5e04181a70f97ef2bae7f7e6ef8631ef1fec70767afL3-L7](https://github.com/pagopa///issues/diff-d76c81913d8faa7cff22f5e04181a70f97ef2bae7f7e6ef8631ef1fec70767afL3-L7) [/#diff-d76c81913d8faa7cff22f5e04181a70f97ef2bae7f7e6ef8631ef1fec70767afL21-R39](https://github.com/pagopa///issues/diff-d76c81913d8faa7cff22f5e04181a70f97ef2bae7f7e6ef8631ef1fec70767afL21-R39) [/#diff-d76c81913d8faa7cff22f5e04181a70f97ef2bae7f7e6ef8631ef1fec70767afL60-R58](https://github.com/pagopa///issues/diff-d76c81913d8faa7cff22f5e04181a70f97ef2bae7f7e6ef8631ef1fec70767afL60-R58) [/#diff-d76c81913d8faa7cff22f5e04181a70f97ef2bae7f7e6ef8631ef1fec70767afL151-R157](https://github.com/pagopa///issues/diff-d76c81913d8faa7cff22f5e04181a70f97ef2bae7f7e6ef8631ef1fec70767afL151-R157) [/#diff-e5b73291fb15adfaf5300ede688626eae4faac0bc73a404e07d1eef8e450b526L18](https://github.com/pagopa///issues/diff-e5b73291fb15adfaf5300ede688626eae4faac0bc73a404e07d1eef8e450b526L18) [/#diff-e5b73291fb15adfaf5300ede688626eae4faac0bc73a404e07d1eef8e450b526L56-L60](https://github.com/pagopa///issues/diff-e5b73291fb15adfaf5300ede688626eae4faac0bc73a404e07d1eef8e450b526L56-L60) [/#diff-e5b73291fb15adfaf5300ede688626eae4faac0bc73a404e07d1eef8e450b526L92-L95](https://github.com/pagopa///issues/diff-e5b73291fb15adfaf5300ede688626eae4faac0bc73a404e07d1eef8e450b526L92-L95) [/#diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L16](https://github.com/pagopa///issues/diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L16) [/#diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L180-R179](https://github.com/pagopa///issues/diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L180-R179) [/#diff-0c058287772cc12261d6e96149712d0798a5c96133aaf882851adc6f8bd6e1f0L25](https://github.com/pagopa///issues/diff-0c058287772cc12261d6e96149712d0798a5c96133aaf882851adc6f8bd6e1f0L25) [/#diff-0c058287772cc12261d6e96149712d0798a5c96133aaf882851adc6f8bd6e1f0L198-R197](https://github.com/pagopa///issues/diff-0c058287772cc12261d6e96149712d0798a5c96133aaf882851adc6f8bd6e1f0L198-R197)
* [[IOPLT-1540](https://pagopa.atlassian.net/browse/IOPLT-1540)] Update `reanimated` to `4.x` ([#7836](https://github.com/pagopa/io-app/issues/7836)) ([53bf2a2](https://github.com/pagopa/io-app/commit/53bf2a2e41df3c36c8036da9e2626850bca5628e))
* **release:** 3.24.1-rc.0 ([615af8f](https://github.com/pagopa/io-app/commit/615af8f5db4bc7acd27bc451b3b5df656dee4c65))

### [3.24.1-rc.0](https://github.com/pagopa/io-app/compare/3.24.0-rc.4...3.24.1-rc.0) (2026-02-16)


### Bug Fixes

* **IT-Wallet:** [[SIW-3922](https://pagopa.atlassian.net/browse/SIW-3922)] Fix method selection screen crashing on reissuance flow ([#7870](https://github.com/pagopa/io-app/issues/7870)) ([6bbfde5](https://github.com/pagopa/io-app/commit/6bbfde5bac8d79b7ddc654fcb05c0e09b955aa76))

## [3.24.0-rc.4](https://github.com/pagopa/io-app/compare/3.24.0-rc.3...3.24.0-rc.4) (2026-02-12)


### Features

* [[IOCOM-2939](https://pagopa.atlassian.net/browse/IOCOM-2939)] SEND lollipop-lambda playground ([#7845](https://github.com/pagopa/io-app/issues/7845)) ([f451f69](https://github.com/pagopa/io-app/commit/f451f6979fca94ad62776bd698e77ab8a3334cf3))
* **IT Wallet:** [[SIW-2992](https://pagopa.atlassian.net/browse/SIW-2992)] Remote management of the IPZS privacy URL ([#7853](https://github.com/pagopa/io-app/issues/7853)) ([d4fe7df](https://github.com/pagopa/io-app/commit/d4fe7dfe371193fdd25187c3e3ff22c79dfa9f00))
* **IT Wallet:** [[SIW-3844](https://pagopa.atlassian.net/browse/SIW-3844),[SIW-3845](https://pagopa.atlassian.net/browse/SIW-3845)] Update copies in WI activation ([#7864](https://github.com/pagopa/io-app/issues/7864)) ([d0624cd](https://github.com/pagopa/io-app/commit/d0624cd38a0372c42a7ceae13262312e7fa04f5f))


### Bug Fixes

* [[IOPID-3738](https://pagopa.atlassian.net/browse/IOPID-3738)] Adjust list bottom padding to prevent navigation bar overlap ([#7865](https://github.com/pagopa/io-app/issues/7865)) ([e95d1aa](https://github.com/pagopa/io-app/commit/e95d1aa7ce14a10c96d5c0b960348c7d174114ee)), closes [/#diff-c4fd99f2a490e089161c025fc4b66909f09237a2b48a9a0074a1de6f4b48dd61R131-R134](https://github.com/pagopa///issues/diff-c4fd99f2a490e089161c025fc4b66909f09237a2b48a9a0074a1de6f4b48dd61R131-R134) [/#diff-1ee89d3e0af6594fb5618ea568c4bb28955946f8a56658051245b7dbf81ca02bL202-R206](https://github.com/pagopa///issues/diff-1ee89d3e0af6594fb5618ea568c4bb28955946f8a56658051245b7dbf81ca02bL202-R206) [/#diff-e6cd99af3eb52e146c573278e022ab72192ed1b3705ee1b947dc58a61e08231fR241-R242](https://github.com/pagopa///issues/diff-e6cd99af3eb52e146c573278e022ab72192ed1b3705ee1b947dc58a61e08231fR241-R242) [/#diff-1ee89d3e0af6594fb5618ea568c4bb28955946f8a56658051245b7dbf81ca02bR13](https://github.com/pagopa///issues/diff-1ee89d3e0af6594fb5618ea568c4bb28955946f8a56658051245b7dbf81ca02bR13) [/#diff-1ee89d3e0af6594fb5618ea568c4bb28955946f8a56658051245b7dbf81ca02bR52](https://github.com/pagopa///issues/diff-1ee89d3e0af6594fb5618ea568c4bb28955946f8a56658051245b7dbf81ca02bR52)


### Chores

* [[IEL-54](https://pagopa.atlassian.net/browse/IEL-54)] Adjusted pdf vertical positioning ([#7861](https://github.com/pagopa/io-app/issues/7861)) ([a853401](https://github.com/pagopa/io-app/commit/a853401fb0dc4e6fab0b98470a13006f5060cc2c)), closes [/github.com/pagopa/io-app/pull/7861/changes#diff-22a00a9883d0bdf296564791d8745fc2354d0cf4f0e42fe1a3dc85e9211bc988R66](https://github.com/pagopa//github.com/pagopa/io-app/pull/7861/changes/issues/diff-22a00a9883d0bdf296564791d8745fc2354d0cf4f0e42fe1a3dc85e9211bc988R66)
* **IT-Wallet:** [[SIW-3850](https://pagopa.atlassian.net/browse/SIW-3850)] Align cie bottomsheet mixpanel tracking ([#7856](https://github.com/pagopa/io-app/issues/7856)) ([61892e7](https://github.com/pagopa/io-app/commit/61892e70825e160f900506dc44fe5f5fdd2d391b))

## [3.24.0-rc.3](https://github.com/pagopa/io-app/compare/3.24.0-rc.2...3.24.0-rc.3) (2026-02-11)


### Features

* [[IOPLT-1438](https://pagopa.atlassian.net/browse/IOPLT-1438)] App should stop startup if the version is not supported ([#7745](https://github.com/pagopa/io-app/issues/7745)) ([25c9c73](https://github.com/pagopa/io-app/commit/25c9c734af6486fa2a4137a4161eac5de78b622e))


### Bug Fixes

* **IT Wallet:** [[SIW-3552](https://pagopa.atlassian.net/browse/SIW-3552),[SIW-3651](https://pagopa.atlassian.net/browse/SIW-3651)] A11y issues while reading CIE ([#7806](https://github.com/pagopa/io-app/issues/7806)) ([a991ba4](https://github.com/pagopa/io-app/commit/a991ba490f2edc601bf961c09be8aa53a6dde108))
* **IT-Wallet:** [[SIW-3660](https://pagopa.atlassian.net/browse/SIW-3660)] Add credential upgrade failure persist handling in IT wallet ([#7814](https://github.com/pagopa/io-app/issues/7814)) ([5d448e1](https://github.com/pagopa/io-app/commit/5d448e11ff7ccd7cc8651536b1e05aad5d83fb10))

## [3.24.0-rc.2](https://github.com/pagopa/io-app/compare/3.24.0-rc.1...3.24.0-rc.2) (2026-02-11)


### Features

* [[IOCOM-2898](https://pagopa.atlassian.net/browse/IOCOM-2898)] aar cie errors zendesk connection ([#7843](https://github.com/pagopa/io-app/issues/7843)) ([d91e90c](https://github.com/pagopa/io-app/commit/d91e90c45011255b6e3167cb0c25703ce002f119))
* **IT-Wallet:** [[SIW-3721](https://pagopa.atlassian.net/browse/SIW-3721)] Add dark mode for new brand identity ([#7830](https://github.com/pagopa/io-app/issues/7830)) ([c405003](https://github.com/pagopa/io-app/commit/c405003f4cfdf2eaea4bcfe04cd4ac24269e9960)), closes [/#diff-88874b309bec6fbdd047548ea4134c113200d85c4652177c4952ff3ce44e0d63R1-R9](https://github.com/pagopa///issues/diff-88874b309bec6fbdd047548ea4134c113200d85c4652177c4952ff3ce44e0d63R1-R9) [/#diff-882f6135c83acf51ade1ac557c0243980ae393344e8cff4b5361c5e677b73fb9R1-R9](https://github.com/pagopa///issues/diff-882f6135c83acf51ade1ac557c0243980ae393344e8cff4b5361c5e677b73fb9R1-R9) [/#diff-58ad4e95bf385939a603dccaa832acf89e548bedf0cb43fd8427f55eed808047L4-R11](https://github.com/pagopa///issues/diff-58ad4e95bf385939a603dccaa832acf89e548bedf0cb43fd8427f55eed808047L4-R11) [/#diff-3c3b0b7a84d22a998d6db4e87d46270ebeafef50c96cbb413b12aa60fdcc5f03L9-R11](https://github.com/pagopa///issues/diff-3c3b0b7a84d22a998d6db4e87d46270ebeafef50c96cbb413b12aa60fdcc5f03L9-R11) [/#diff-3c3b0b7a84d22a998d6db4e87d46270ebeafef50c96cbb413b12aa60fdcc5f03L35-R35](https://github.com/pagopa///issues/diff-3c3b0b7a84d22a998d6db4e87d46270ebeafef50c96cbb413b12aa60fdcc5f03L35-R35) [/#diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446L14-R14](https://github.com/pagopa///issues/diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446L14-R14) [/#diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446L92-R92](https://github.com/pagopa///issues/diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446L92-R92) [/#diff-a19e69a4f68f88997dadbf7b905bafc4eea3886137d1b41c48bcf3b937543005L1-R31](https://github.com/pagopa///issues/diff-a19e69a4f68f88997dadbf7b905bafc4eea3886137d1b41c48bcf3b937543005L1-R31) [/#diff-a19e69a4f68f88997dadbf7b905bafc4eea3886137d1b41c48bcf3b937543005L26-R47](https://github.com/pagopa///issues/diff-a19e69a4f68f88997dadbf7b905bafc4eea3886137d1b41c48bcf3b937543005L26-R47) [/#diff-a19e69a4f68f88997dadbf7b905bafc4eea3886137d1b41c48bcf3b937543005L42-L49](https://github.com/pagopa///issues/diff-a19e69a4f68f88997dadbf7b905bafc4eea3886137d1b41c48bcf3b937543005L42-L49)
* **IT-Wallet:** [[SIW-3746](https://pagopa.atlassian.net/browse/SIW-3746)] Handle credential issuance deeplinks ([#7809](https://github.com/pagopa/io-app/issues/7809)) ([e8c1cee](https://github.com/pagopa/io-app/commit/e8c1cee3baca2ce25ed1cb38a0034ac85e1c30d0)), closes [/#diff-7035387241f9ffc0b47fcce3652c0d69a6138a4c39a5f82ad7ddb23cd96d454eR1-R31](https://github.com/pagopa///issues/diff-7035387241f9ffc0b47fcce3652c0d69a6138a4c39a5f82ad7ddb23cd96d454eR1-R31) [/#diff-106d92e2b59742e223efffe69b9cc1089dc506b8a63272f9f13d7c9a2b32ee3eR1-R51](https://github.com/pagopa///issues/diff-106d92e2b59742e223efffe69b9cc1089dc506b8a63272f9f13d7c9a2b32ee3eR1-R51) [/#diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aL8-R10](https://github.com/pagopa///issues/diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aL8-R10) [/#diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aR28-R37](https://github.com/pagopa///issues/diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aR28-R37) [/#diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aR119-R145](https://github.com/pagopa///issues/diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aR119-R145) [/#diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aL133-R156](https://github.com/pagopa///issues/diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aL133-R156) [/#diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aL293-L303](https://github.com/pagopa///issues/diff-b603c59a571ef157de2c8e64cf76db5edce8872819f84cb357cb44c92e97c12aL293-L303) [/#diff-e545693a4bcf59582d71eb1e1659cf0c830abdc0c26ce39164b2dfda15ce78aeR5](https://github.com/pagopa///issues/diff-e545693a4bcf59582d71eb1e1659cf0c830abdc0c26ce39164b2dfda15ce78aeR5) [/#diff-e545693a4bcf59582d71eb1e1659cf0c830abdc0c26ce39164b2dfda15ce78aeR19-R24](https://github.com/pagopa///issues/diff-e545693a4bcf59582d71eb1e1659cf0c830abdc0c26ce39164b2dfda15ce78aeR19-R24) [/#diff-e545693a4bcf59582d71eb1e1659cf0c830abdc0c26ce39164b2dfda15ce78aeL69-L71](https://github.com/pagopa///issues/diff-e545693a4bcf59582d71eb1e1659cf0c830abdc0c26ce39164b2dfda15ce78aeL69-L71) [/#diff-b03bda69819b848edd18763e45f3643fddc394674e05c36fdb32e43fd55b0d62R10-R16](https://github.com/pagopa///issues/diff-b03bda69819b848edd18763e45f3643fddc394674e05c36fdb32e43fd55b0d62R10-R16) [/#diff-b03bda69819b848edd18763e45f3643fddc394674e05c36fdb32e43fd55b0d62L65-R72](https://github.com/pagopa///issues/diff-b03bda69819b848edd18763e45f3643fddc394674e05c36fdb32e43fd55b0d62L65-R72) [/#diff-891e35978c15dc8e04ac5f313d29e0623beba8bef31bf5e4a10bf39231d480ceL3-R54](https://github.com/pagopa///issues/diff-891e35978c15dc8e04ac5f313d29e0623beba8bef31bf5e4a10bf39231d480ceL3-R54) [/#diff-891e35978c15dc8e04ac5f313d29e0623beba8bef31bf5e4a10bf39231d480ceR63-R73](https://github.com/pagopa///issues/diff-891e35978c15dc8e04ac5f313d29e0623beba8bef31bf5e4a10bf39231d480ceR63-R73)


### Bug Fixes

* [[IOPID-3734](https://pagopa.atlassian.net/browse/IOPID-3734)] Update `reason` property of the `LOGIN_FAILURE` event ([#7855](https://github.com/pagopa/io-app/issues/7855)) ([2797ac6](https://github.com/pagopa/io-app/commit/2797ac6f919a6a92dc34e9d3df590427bb7b326f)), closes [/#diff-e5b73291fb15adfaf5300ede688626eae4faac0bc73a404e07d1eef8e450b526L112-R112](https://github.com/pagopa///issues/diff-e5b73291fb15adfaf5300ede688626eae4faac0bc73a404e07d1eef8e450b526L112-R112) [/#diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L120-R120](https://github.com/pagopa///issues/diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L120-R120) [/#diff-0c058287772cc12261d6e96149712d0798a5c96133aaf882851adc6f8bd6e1f0L170-R170](https://github.com/pagopa///issues/diff-0c058287772cc12261d6e96149712d0798a5c96133aaf882851adc6f8bd6e1f0L170-R170) [/#diff-a7cb9faa93c9049f1f761c1bd7fe3a01a91f2f2cdf389cff683115a26219e666L246-R246](https://github.com/pagopa///issues/diff-a7cb9faa93c9049f1f761c1bd7fe3a01a91f2f2cdf389cff683115a26219e666L246-R246) [/#diff-a7cb9faa93c9049f1f761c1bd7fe3a01a91f2f2cdf389cff683115a26219e666R255-R261](https://github.com/pagopa///issues/diff-a7cb9faa93c9049f1f761c1bd7fe3a01a91f2f2cdf389cff683115a26219e666R255-R261)
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Android `Toast` component position ([#7854](https://github.com/pagopa/io-app/issues/7854)) ([040be60](https://github.com/pagopa/io-app/commit/040be608b7b505fb342b3c1ba2fdcc2bc1ae536f))
* **IT Wallet:** [[SIW-3649](https://pagopa.atlassian.net/browse/SIW-3649)] A11y issue link not reachable ([#7821](https://github.com/pagopa/io-app/issues/7821)) ([e03c09a](https://github.com/pagopa/io-app/commit/e03c09a4c392e86d38125f4a01d608c5e2cee69d))
* [[IEG-2587](https://pagopa.atlassian.net/browse/IEG-2587)] Adjust Mixpanel event trigger on contextual onboarding ([#7846](https://github.com/pagopa/io-app/issues/7846)) ([aad947b](https://github.com/pagopa/io-app/commit/aad947b03fd12a283dbe2f078e2d4818cd9707ce))


### Chores

* **IT Wallet:** [[SIW-3654](https://pagopa.atlassian.net/browse/SIW-3654)] Add accessibility label for error code in support modal ([#7827](https://github.com/pagopa/io-app/issues/7827)) ([b5988a9](https://github.com/pagopa/io-app/commit/b5988a9b06224ed00f2dd8cfc92f665852594938))
* [[IOBP-000](https://pagopa.atlassian.net/browse/IOBP-000)] Update biz event tag ([#7859](https://github.com/pagopa/io-app/issues/7859)) ([d2a897c](https://github.com/pagopa/io-app/commit/d2a897c6f2bdc41b444d7c3454d8f23a5bde7ee2))
* **IT-Wallet:** [[SIW-3572](https://pagopa.atlassian.net/browse/SIW-3572)] Tracking events in ITW settings screen ([#7847](https://github.com/pagopa/io-app/issues/7847)) ([14e1af4](https://github.com/pagopa/io-app/commit/14e1af4a6dc4f8b54456abdba89ac34a369dceac))
* **IT-Wallet:** [[SIW-3746](https://pagopa.atlassian.net/browse/SIW-3746)] Add unit tests for [#7809](https://github.com/pagopa/io-app/issues/7809) ([#7851](https://github.com/pagopa/io-app/issues/7851)) ([70a0a07](https://github.com/pagopa/io-app/commit/70a0a07af4552eb4575467b896b106c347df2bdd))
* **IT-Wallet:** [[SIW-3875](https://pagopa.atlassian.net/browse/SIW-3875)] Update Wallet Provider base URL ([#7852](https://github.com/pagopa/io-app/issues/7852)) ([92fd8f6](https://github.com/pagopa/io-app/commit/92fd8f6014e126538cb65595ce79b0bea77c4f9d))

## [3.24.0-rc.1](https://github.com/pagopa/io-app/compare/3.24.0-rc.0...3.24.0-rc.1) (2026-02-09)


### Bug Fixes

* [[IEL-29](https://pagopa.atlassian.net/browse/IEL-29)] state handling when navigating between FCI documents ([#7834](https://github.com/pagopa/io-app/issues/7834)) ([982f9d7](https://github.com/pagopa/io-app/commit/982f9d7d7fe4761932066c14dfbf2589c416cc9c))
* [[IOPID-3731](https://pagopa.atlassian.net/browse/IOPID-3731)] update CIE card reader screen to support dark mode ([#7841](https://github.com/pagopa/io-app/issues/7841)) ([c2f4d0c](https://github.com/pagopa/io-app/commit/c2f4d0c8305b4661e451bf57d55d9aa91e3e8b72))


### Chores

* [[IOPLT-1522](https://pagopa.atlassian.net/browse/IOPLT-1522)] Add dark mode support to CGN card ([#7783](https://github.com/pagopa/io-app/issues/7783)) ([9e71aad](https://github.com/pagopa/io-app/commit/9e71aadc23d2bd1851c04ac2900cb91402ebbdbd))
* **IT-Wallet:** [[SIW-3348](https://pagopa.atlassian.net/browse/SIW-3348)] Update claim visualization for remote and proximity presentation ([#7797](https://github.com/pagopa/io-app/issues/7797)) ([f1ffe62](https://github.com/pagopa/io-app/commit/f1ffe626c5d02f4e959b0d9d23e8a821ed653ec5))
* [[IOPLT-1395](https://pagopa.atlassian.net/browse/IOPLT-1395)] Replace CGN `WebView` with custom animation made with RN `skia` ([#7775](https://github.com/pagopa/io-app/issues/7775)) ([1c09bc8](https://github.com/pagopa/io-app/commit/1c09bc839adee56007f480b6d684151bd70eeec2))

## [3.24.0-rc.0](https://github.com/pagopa/io-app/compare/3.23.0-rc.6...3.24.0-rc.0) (2026-02-05)


### Features

* **AAR:** [[IOCOM-2754](https://pagopa.atlassian.net/browse/IOCOM-2754)] CIE errors tracking strategy - part 2 ([#7823](https://github.com/pagopa/io-app/issues/7823)) ([fccb08e](https://github.com/pagopa/io-app/commit/fccb08ef0d545ac0db5d03e3eb7839720d47c6a8))
* **IT Wallet:** [[SIW-3648](https://pagopa.atlassian.net/browse/SIW-3648)] Sd-JWT Library migration ([#7784](https://github.com/pagopa/io-app/issues/7784)) ([cb1f27b](https://github.com/pagopa/io-app/commit/cb1f27b352d5558bc0edcbbe31d14e3c70f09196))
* **IT-Wallet:** [[SIW-3436](https://pagopa.atlassian.net/browse/SIW-3436)] Remove ITW_ID_REQUEST_TIMEOUT ([#7832](https://github.com/pagopa/io-app/issues/7832)) ([5bcc978](https://github.com/pagopa/io-app/commit/5bcc978594ebbd2d1a12eae0b938dfa5d3d5bab3))
* [[IOCOM-2885](https://pagopa.atlassian.net/browse/IOCOM-2885)] CIE card reading tracking strategy ([#7804](https://github.com/pagopa/io-app/issues/7804)) ([f497a50](https://github.com/pagopa/io-app/commit/f497a50a735a430d04955764e056cc98167024d2))
* [[IOCOM-2886](https://pagopa.atlassian.net/browse/IOCOM-2886)] NFC activation screen tracking strategy ([#7805](https://github.com/pagopa/io-app/issues/7805)) ([a461ace](https://github.com/pagopa/io-app/commit/a461ace878ea47a7f0b5ea5517f413908b990b6f))
* [[IOCOM-2917](https://pagopa.atlassian.net/browse/IOCOM-2917)] "cancel" handling in SEND AAR CIE flow ([#7822](https://github.com/pagopa/io-app/issues/7822)) ([fc7c736](https://github.com/pagopa/io-app/commit/fc7c736c4b5f53e8a24310e209c11bd26463b6f2))
* **IT-wallet:** [[SIW-3540](https://pagopa.atlassian.net/browse/SIW-3540)]  Identification mode selection reissuance screen redesign  ([#7723](https://github.com/pagopa/io-app/issues/7723)) ([474f5e3](https://github.com/pagopa/io-app/commit/474f5e3432ef2e8bc6e86f9974ef4a2158c95ec0))
* [[IOCOM-2887](https://pagopa.atlassian.net/browse/IOCOM-2887)] CIE errors tracking strategy - part 1 ([#7808](https://github.com/pagopa/io-app/issues/7808)) ([0874a36](https://github.com/pagopa/io-app/commit/0874a363b6873efb9219095f73cca3752ba75126))
* **IT-Wallet:** [[SIW-3306](https://pagopa.atlassian.net/browse/SIW-3306)] Add engagement banners to wallet home screen ([#7708](https://github.com/pagopa/io-app/issues/7708)) ([1d056ae](https://github.com/pagopa/io-app/commit/1d056ae81789b8b25b5a90a81d4c80f18db22add)), closes [/#diff-78ef605e4216d516a9eaabead1c119985b9a58f4b826846dc3ad0066e2c9c01aL1-L331](https://github.com/pagopa///issues/diff-78ef605e4216d516a9eaabead1c119985b9a58f4b826846dc3ad0066e2c9c01aL1-L331) [/#diff-3ea5bf4f69eb57a817f47e76cfec196438cc678b3db326bf0cd9aa4c853b176bL1-L58](https://github.com/pagopa///issues/diff-3ea5bf4f69eb57a817f47e76cfec196438cc678b3db326bf0cd9aa4c853b176bL1-L58) [/#diff-e1791c5a0f01c81139a1fb882e441e24d9981985bf873b4066356d920474c961L1-L37](https://github.com/pagopa///issues/diff-e1791c5a0f01c81139a1fb882e441e24d9981985bf873b4066356d920474c961L1-L37) [/#diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927L6-R11](https://github.com/pagopa///issues/diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927L6-R11) [/#diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927L30-R30](https://github.com/pagopa///issues/diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927L30-R30) [/#diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927L42-R41](https://github.com/pagopa///issues/diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927L42-R41) [/#diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927R78-R79](https://github.com/pagopa///issues/diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927R78-R79) [/#diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927L102](https://github.com/pagopa///issues/diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927L102) [/#diff-39a664f654baa97fea4a158cb9fe0bd0975bc8f4fb6bff057ddf82c42feb3633L29-R32](https://github.com/pagopa///issues/diff-39a664f654baa97fea4a158cb9fe0bd0975bc8f4fb6bff057ddf82c42feb3633L29-R32) [/#diff-e8881ca5dfaa618b9cd9ada38a7f5fc6c7a4d6a66682fc4a173e1fa2c72639d4R30](https://github.com/pagopa///issues/diff-e8881ca5dfaa618b9cd9ada38a7f5fc6c7a4d6a66682fc4a173e1fa2c72639d4R30) [/#diff-e8881ca5dfaa618b9cd9ada38a7f5fc6c7a4d6a66682fc4a173e1fa2c72639d4L47](https://github.com/pagopa///issues/diff-e8881ca5dfaa618b9cd9ada38a7f5fc6c7a4d6a66682fc4a173e1fa2c72639d4L47) [/#diff-5ef88d6608b0edd6ba9ae848361ec8c624c806f4ccf8ee9d3188dea6e46ab3edL3-R5](https://github.com/pagopa///issues/diff-5ef88d6608b0edd6ba9ae848361ec8c624c806f4ccf8ee9d3188dea6e46ab3edL3-R5) [/#diff-5ef88d6608b0edd6ba9ae848361ec8c624c806f4ccf8ee9d3188dea6e46ab3edR50](https://github.com/pagopa///issues/diff-5ef88d6608b0edd6ba9ae848361ec8c624c806f4ccf8ee9d3188dea6e46ab3edR50) [/#diff-5ef88d6608b0edd6ba9ae848361ec8c624c806f4ccf8ee9d3188dea6e46ab3edR62](https://github.com/pagopa///issues/diff-5ef88d6608b0edd6ba9ae848361ec8c624c806f4ccf8ee9d3188dea6e46ab3edR62)
* **IT-Wallet:** [[SIW-3574](https://pagopa.atlassian.net/browse/SIW-3574)] Add IT-Wallet discovery banner to inbox screen ([#7769](https://github.com/pagopa/io-app/issues/7769)) ([614d658](https://github.com/pagopa/io-app/commit/614d6580c0b31ea518331579abd3147a44175e03))


### Bug Fixes

* [[IOBP-2552](https://pagopa.atlassian.net/browse/IOBP-2552)] Update receipt list after hiding ([#7813](https://github.com/pagopa/io-app/issues/7813)) ([7406bbb](https://github.com/pagopa/io-app/commit/7406bbbe6081299c74a0f7c404dda0d1b0098f5f))
* **IT Wallet:** [[SIW-3726](https://pagopa.atlassian.net/browse/SIW-3726)] Update NFC pictogram for IT-Wallet Card Reading Step ([#7835](https://github.com/pagopa/io-app/issues/7835)) ([8c3bf69](https://github.com/pagopa/io-app/commit/8c3bf69ab3acbe6d42254bcadedfae067c9b8807))
* [[IEL-34](https://pagopa.atlassian.net/browse/IEL-34)] Replaced broken strict equality checks for signature fields. ([#7825](https://github.com/pagopa/io-app/issues/7825)) ([93b59e0](https://github.com/pagopa/io-app/commit/93b59e0ecf6a8230e91e7ac90310c491e23fa943))
* [[IEL-43](https://pagopa.atlassian.net/browse/IEL-43)] Unable to proceed from the QTSP TOS screen ([#7826](https://github.com/pagopa/io-app/issues/7826)) ([812c2f6](https://github.com/pagopa/io-app/commit/812c2f6404369910c9b9ac3e10df4bc396291a2f))
* [[IOCOM-2927](https://pagopa.atlassian.net/browse/IOCOM-2927)] SEND AAR flow replace-only refactor ([#7819](https://github.com/pagopa/io-app/issues/7819)) ([4ca57d9](https://github.com/pagopa/io-app/commit/4ca57d922605dd7f35c71cf62428e5edeb68f191))


### Chores

* **release:** 3.23.1-rc.0 ([#7839](https://github.com/pagopa/io-app/issues/7839)) ([9d9b101](https://github.com/pagopa/io-app/commit/9d9b1011e13646301182d5b1f9d2e1c088f3ab0b))
* [[IOBP-2497](https://pagopa.atlassian.net/browse/IOBP-2497)] Receipt download error details ([#7824](https://github.com/pagopa/io-app/issues/7824)) ([86b22e8](https://github.com/pagopa/io-app/commit/86b22e8348697ac082c7c99cb027e1d52364257f))
* [[IOBP-2558](https://pagopa.atlassian.net/browse/IOBP-2558)] Add Mixpanel `reason` property at receipt PDF download error ([#7833](https://github.com/pagopa/io-app/issues/7833)) ([e6d5901](https://github.com/pagopa/io-app/commit/e6d5901efe4631f888f12cdcc1abc87b4344f0ef))
* [[IOPLT-1589](https://pagopa.atlassian.net/browse/IOPLT-1589)] Upgrades react-native-blob-util to latest version ([#7829](https://github.com/pagopa/io-app/issues/7829)) ([abc7a90](https://github.com/pagopa/io-app/commit/abc7a9052cf2c9c8e10681cf373aaf5510dbf1bf))
* **IT-Wallet:** [[SIW-3637](https://pagopa.atlassian.net/browse/SIW-3637)] Tracking IT-Wallet engagement banner ([#7831](https://github.com/pagopa/io-app/issues/7831)) ([97b8a2f](https://github.com/pagopa/io-app/commit/97b8a2f60aac164105cbccac2e30758adadd87f8))
* [[IOPID-3716](https://pagopa.atlassian.net/browse/IOPID-3716)] Internal refactoring and code cleanup ([#7815](https://github.com/pagopa/io-app/issues/7815)) ([85316cc](https://github.com/pagopa/io-app/commit/85316cccd7c2769d7aed1b27fb1dbd7e7de6d1ef))

### [3.23.1-rc.0](https://github.com/pagopa/io-app/compare/3.23.0-rc.7...3.23.1-rc.0) (2026-02-04)

## [3.23.0-rc.7](https://github.com/pagopa/io-app/compare/3.23.0-rc.6...3.23.0-rc.7) (2026-02-04)


### Chores

* [[IOPLT-1589](https://pagopa.atlassian.net/browse/IOPLT-1589)] Upgrades react-native-blob-util to latest version ([955895a](https://github.com/pagopa/io-app/commit/955895a0f907998c3c3aee0eb6781265902dedbb))

## [3.23.0-rc.6](https://github.com/pagopa/io-app/compare/3.23.0-rc.5...3.23.0-rc.6) (2026-01-29)


### Features

* **IT-Wallet:** [[SIW-3737](https://pagopa.atlassian.net/browse/SIW-3737)] Add Android NFC Antenna info via native APIs ([#7799](https://github.com/pagopa/io-app/issues/7799)) ([0d78d5d](https://github.com/pagopa/io-app/commit/0d78d5d65bef1ebc82f45858d4f4a5285cacb841)), closes [/#diff-ce43b4673ba550f9e636ac63b5ddce3915726b8b0fed75be58c7e724022d4f3fR1-R42](https://github.com/pagopa///issues/diff-ce43b4673ba550f9e636ac63b5ddce3915726b8b0fed75be58c7e724022d4f3fR1-R42) [/#diff-e4595726ee81e30e5a4e3c1e2cba628530b0c2936935a818dae9734fdc59b055R1-R14](https://github.com/pagopa///issues/diff-e4595726ee81e30e5a4e3c1e2cba628530b0c2936935a818dae9734fdc59b055R1-R14) [/#diff-266f5a0d436e918b4c6a8ce655ece9527fb76226fbfb44f7f2d16bf1069b269aR50](https://github.com/pagopa///issues/diff-266f5a0d436e918b4c6a8ce655ece9527fb76226fbfb44f7f2d16bf1069b269aR50) [/#diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R49](https://github.com/pagopa///issues/diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R49) [/#diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261R226-R229](https://github.com/pagopa///issues/diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261R226-R229) [/#diff-4de2e00cec46b685293e2428c73a769f075888b6c109df62fc408698d9b8a5a3R398-R404](https://github.com/pagopa///issues/diff-4de2e00cec46b685293e2428c73a769f075888b6c109df62fc408698d9b8a5a3R398-R404)


### Chores

* [[IOBP-000](https://pagopa.atlassian.net/browse/IOBP-000)] Revert "refactor: [[IOBP-2403](https://pagopa.atlassian.net/browse/IOBP-2403),[IOBP-2496](https://pagopa.atlassian.net/browse/IOBP-2496),[IOBP-2535](https://pagopa.atlassian.net/browse/IOBP-2535)] Enable `cart` receipt download" ([#7816](https://github.com/pagopa/io-app/issues/7816)) ([2effdae](https://github.com/pagopa/io-app/commit/2effdaeb13fb779707fda5e3797f1d4d99499685)), closes [pagopa/io-app#7796](https://github.com/pagopa/io-app/issues/7796)

## [3.23.0-rc.5](https://github.com/pagopa/io-app/compare/3.23.0-rc.4...3.23.0-rc.5) (2026-01-28)


### Features

* [[IOPLT-1113](https://pagopa.atlassian.net/browse/IOPLT-1113)] Add a revamped static screen to allow locale settings to be decoupled ([#7811](https://github.com/pagopa/io-app/issues/7811)) ([0ebf85b](https://github.com/pagopa/io-app/commit/0ebf85b19995574571e3b2f2e25f6a3a40200384))
* **IT-Wallet:** [[SIW-3681](https://pagopa.atlassian.net/browse/SIW-3681)] Update of revocation alert copy ([#7810](https://github.com/pagopa/io-app/issues/7810)) ([d29cfd5](https://github.com/pagopa/io-app/commit/d29cfd58941baa7aa479181b61023a9e34cce14a))


### Chores

* [[IOPLT-1518](https://pagopa.atlassian.net/browse/IOPLT-1518)] Change theme default from `light` to `auto` ([#7794](https://github.com/pagopa/io-app/issues/7794)) ([fc1e3c3](https://github.com/pagopa/io-app/commit/fc1e3c32b3bd29a3858d48223d9ede4889d41f22))

## [3.23.0-rc.4](https://github.com/pagopa/io-app/compare/3.23.0-rc.3...3.23.0-rc.4) (2026-01-26)


### Features

* [[IOCOM-2881](https://pagopa.atlassian.net/browse/IOCOM-2881)] Add NFC not supported screen tracking strategy ([#7789](https://github.com/pagopa/io-app/issues/7789)) ([4627112](https://github.com/pagopa/io-app/commit/46271122883f42cd10b04a9d52703d30b80f9d04))
* [[IOCOM-2882](https://pagopa.atlassian.net/browse/IOCOM-2882)] Add "CIE CAN educational" screen tracking strategy ([#7795](https://github.com/pagopa/io-app/issues/7795)) ([3d683cf](https://github.com/pagopa/io-app/commit/3d683cfabdd214794da697e27242c8ef0179f5f6))
* [[IOCOM-2883](https://pagopa.atlassian.net/browse/IOCOM-2883)] Add AAR flow closing alert tracking strategy ([#7798](https://github.com/pagopa/io-app/issues/7798)) ([7a917fc](https://github.com/pagopa/io-app/commit/7a917fcfe94ee62cefbb14d0fc58177459f1dc98))
* [[IOCOM-2884](https://pagopa.atlassian.net/browse/IOCOM-2884)] Add "CIE CAN insertion" and "CIE scanning educational" screens tracking strategy ([#7801](https://github.com/pagopa/io-app/issues/7801)) ([1d883ae](https://github.com/pagopa/io-app/commit/1d883aeeb297aa96d1f75919b4a272de9814da9d))


### Bug Fixes

* [[IOPAE-2355](https://pagopa.atlassian.net/browse/IOPAE-2355)] Fix SecureStorage import ([#7803](https://github.com/pagopa/io-app/issues/7803)) ([08599b0](https://github.com/pagopa/io-app/commit/08599b091bb16624f4d9b0f3c097412c0d14d145))

## [3.23.0-rc.3](https://github.com/pagopa/io-app/compare/3.23.0-rc.2...3.23.0-rc.3) (2026-01-23)


### Features

* [[IOCOM-2752](https://pagopa.atlassian.net/browse/IOCOM-2752)] AAR CIE reading flow error screens ([#7790](https://github.com/pagopa/io-app/issues/7790)) ([2664bec](https://github.com/pagopa/io-app/commit/2664bec08b3847e69ff0023873b04961b8ab23be))
* [[IOPAE-2347](https://pagopa.atlassian.net/browse/IOPAE-2347)] Persist favorite services using secure storage ([#7787](https://github.com/pagopa/io-app/issues/7787)) ([9b6f56f](https://github.com/pagopa/io-app/commit/9b6f56f189c6cbf6aafa0c6fe2d8d030a9baeadd)), closes [/#diff-bd5b8c264ce5b47178c8cec2d04a518e3af3ae6391da856c308ac11b935b7710L10-R10](https://github.com/pagopa///issues/diff-bd5b8c264ce5b47178c8cec2d04a518e3af3ae6391da856c308ac11b935b7710L10-R10) [/#diff-bd5b8c264ce5b47178c8cec2d04a518e3af3ae6391da856c308ac11b935b7710L71-R71](https://github.com/pagopa///issues/diff-bd5b8c264ce5b47178c8cec2d04a518e3af3ae6391da856c308ac11b935b7710L71-R71) [/#diff-96589091ff4db7ce36d2c86b878c695d00ae5782a1723a99fa6144b5227fadf0L5-R5](https://github.com/pagopa///issues/diff-96589091ff4db7ce36d2c86b878c695d00ae5782a1723a99fa6144b5227fadf0L5-R5) [/#diff-96589091ff4db7ce36d2c86b878c695d00ae5782a1723a99fa6144b5227fadf0L70-R70](https://github.com/pagopa///issues/diff-96589091ff4db7ce36d2c86b878c695d00ae5782a1723a99fa6144b5227fadf0L70-R70) [/#diff-1fc3470dbeed4979798ae272aaff02aa911f94b1a5af5a87916fa3081a6ff899L11-R11](https://github.com/pagopa///issues/diff-1fc3470dbeed4979798ae272aaff02aa911f94b1a5af5a87916fa3081a6ff899L11-R11) [/#diff-1fc3470dbeed4979798ae272aaff02aa911f94b1a5af5a87916fa3081a6ff899L102-R102](https://github.com/pagopa///issues/diff-1fc3470dbeed4979798ae272aaff02aa911f94b1a5af5a87916fa3081a6ff899L102-R102) [/#diff-d9ba088d2c5d8d45d12ef550f7a036f32702da7603845f749b22771140fecddfR13-R15](https://github.com/pagopa///issues/diff-d9ba088d2c5d8d45d12ef550f7a036f32702da7603845f749b22771140fecddfR13-R15) [/#diff-d9ba088d2c5d8d45d12ef550f7a036f32702da7603845f749b22771140fecddfL61-R67](https://github.com/pagopa///issues/diff-d9ba088d2c5d8d45d12ef550f7a036f32702da7603845f749b22771140fecddfL61-R67) [/#diff-a8beafc0ce4ef65a0986769157c861b83c66c6079686d28b075b717ce41d6d5dL1-R3](https://github.com/pagopa///issues/diff-a8beafc0ce4ef65a0986769157c861b83c66c6079686d28b075b717ce41d6d5dL1-R3) [/#diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL1-R1](https://github.com/pagopa///issues/diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL1-R1) [/#diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL15-R15](https://github.com/pagopa///issues/diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL15-R15) [/#diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL30-R30](https://github.com/pagopa///issues/diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL30-R30) [/#diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL47-R47](https://github.com/pagopa///issues/diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL47-R47) [/#diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL62-R62](https://github.com/pagopa///issues/diff-694a95ccd9d641753c4bb289520fddfd1e618913113675424c6e19936318b82fL62-R62) [/#diff-578dbac32299fa6f0a96a2b64d8f3519fdb0e83d0817a0cc4693117613020b1eL17-L20](https://github.com/pagopa///issues/diff-578dbac32299fa6f0a96a2b64d8f3519fdb0e83d0817a0cc4693117613020b1eL17-L20) [/#diff-578dbac32299fa6f0a96a2b64d8f3519fdb0e83d0817a0cc4693117613020b1eR28-R31](https://github.com/pagopa///issues/diff-578dbac32299fa6f0a96a2b64d8f3519fdb0e83d0817a0cc4693117613020b1eR28-R31)


### Bug Fixes

* **IT-Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Fix CIE read when SR is active ([#7800](https://github.com/pagopa/io-app/issues/7800)) ([5fd314a](https://github.com/pagopa/io-app/commit/5fd314ad20ecc92a842194531059f41045f33f9d))
* **IT-Wallet:** [[SIW-3519](https://pagopa.atlassian.net/browse/SIW-3519)] Fix back navigation across IT Wallet issuance flows ([#7760](https://github.com/pagopa/io-app/issues/7760)) ([5003971](https://github.com/pagopa/io-app/commit/5003971b548b68e666fdc09c1beac0430c383397))

## [3.23.0-rc.2](https://github.com/pagopa/io-app/compare/3.23.0-rc.1...3.23.0-rc.2) (2026-01-22)


### Features

* [[IOCOM-2880](https://pagopa.atlassian.net/browse/IOCOM-2880),[IOCOM-2892](https://pagopa.atlassian.net/browse/IOCOM-2892)] Add SEND notification opening tracking strategy ([#7780](https://github.com/pagopa/io-app/issues/7780)) ([07aab8f](https://github.com/pagopa/io-app/commit/07aab8fb219c53c75ad35d22359daadc3e013bfc))


### Bug Fixes

* [[IOPLT-1530](https://pagopa.atlassian.net/browse/IOPLT-1530)] Fix the wrong bounded box of the `AnimatedPictogram` components ([#7793](https://github.com/pagopa/io-app/issues/7793)) ([f61c3dc](https://github.com/pagopa/io-app/commit/f61c3dcd74035a17a8753fc10babe4a87dd4b4b8))


### Chores

* **IT-Wallet:** [[SIW-3039](https://pagopa.atlassian.net/browse/SIW-3039)] Remove operationType from credential issuance and upgrade flows ([#7767](https://github.com/pagopa/io-app/issues/7767)) ([41bc910](https://github.com/pagopa/io-app/commit/41bc910401932dfbaa588292051648779338123d))
* **IT-Wallet:** [[SIW-3546](https://pagopa.atlassian.net/browse/SIW-3546)] Add/update MixPanel issuance-related events ([#7785](https://github.com/pagopa/io-app/issues/7785)) ([2006bae](https://github.com/pagopa/io-app/commit/2006bae4522cc46900fe993ef6e93f2ca8fd5835))

## [3.23.0-rc.1](https://github.com/pagopa/io-app/compare/3.23.0-rc.0...3.23.0-rc.1) (2026-01-21)


### Features

* [[IOBP-2472](https://pagopa.atlassian.net/browse/IOBP-2472),[IOBP-2483](https://pagopa.atlassian.net/browse/IOBP-2483)] Update expired payment method from payment method details screen ([#7757](https://github.com/pagopa/io-app/issues/7757)) ([f3347ae](https://github.com/pagopa/io-app/commit/f3347ae3d29f031ccb52959f535153c6f9a61cf5))


### Bug Fixes

* [[IOCOM-2856](https://pagopa.atlassian.net/browse/IOCOM-2856)] Adjust `terminateFlow` behavior ([#7772](https://github.com/pagopa/io-app/issues/7772)) ([44850ab](https://github.com/pagopa/io-app/commit/44850ab017904ad226795c69a074995a2ca8b51e))


### Chores

* [[IOPLT-1526](https://pagopa.atlassian.net/browse/IOPLT-1526)] Remove not necessary jobs on android release ([#7788](https://github.com/pagopa/io-app/issues/7788)) ([f9f1590](https://github.com/pagopa/io-app/commit/f9f1590160f810e040cc21eab81d30ba2f8c4087))

## [3.23.0-rc.0](https://github.com/pagopa/io-app/compare/3.22.0-rc.15...3.23.0-rc.0) (2026-01-20)


### Features

* **IT-wallet:** [[SIW-3659](https://pagopa.atlassian.net/browse/SIW-3659)] Add middle screen for updating documents in L2+ flow ([#7781](https://github.com/pagopa/io-app/issues/7781)) ([8a14e3f](https://github.com/pagopa/io-app/commit/8a14e3fea00b7383a62481adf8d51b7cdc076fac))
* [[IOPLT-1383](https://pagopa.atlassian.net/browse/IOPLT-1383)] Enables Fabric React Native architecture  ([#7728](https://github.com/pagopa/io-app/issues/7728)) ([494b05b](https://github.com/pagopa/io-app/commit/494b05b8a7894123b9978470c572cdd318d493ec))
* **IT-wallet:** [[SIW-3539](https://pagopa.atlassian.net/browse/SIW-3539)] Add missing screens in L2+ flow ([#7731](https://github.com/pagopa/io-app/issues/7731)) ([7e64e86](https://github.com/pagopa/io-app/commit/7e64e861b973199851be557b82e6b163bf2a699f))
* [[IOCOM-2865](https://pagopa.atlassian.net/browse/IOCOM-2865)] Add AAR field to CIE+SEND playground ([#7754](https://github.com/pagopa/io-app/issues/7754)) ([249ebce](https://github.com/pagopa/io-app/commit/249ebce78a167a54a2adc3344a757b195cfde9f6))
* [[IOPAE-2304](https://pagopa.atlassian.net/browse/IOPAE-2304)] Add tracking for favourites services ([#7736](https://github.com/pagopa/io-app/issues/7736)) ([052f8e0](https://github.com/pagopa/io-app/commit/052f8e0634c41b4eb0e727a98432001ad639a882))


### Bug Fixes

* [[IOBP-2413](https://pagopa.atlassian.net/browse/IOBP-2413)] Accessibility Labels with values ([#7773](https://github.com/pagopa/io-app/issues/7773)) ([3f569af](https://github.com/pagopa/io-app/commit/3f569affdf930fcf62e8ad2371602dcd6f855b8d))
* [[IOBP-2451](https://pagopa.atlassian.net/browse/IOBP-2451)] prevent content selection with bottomSheet Open ([#7776](https://github.com/pagopa/io-app/issues/7776)) ([9182911](https://github.com/pagopa/io-app/commit/91829118242b1ac51445ec41025dbc1a2d8999ae))


### Chores

* [[IOBP-2401](https://pagopa.atlassian.net/browse/IOBP-2401)] Removed `initiativeName` from analytics ([#7786](https://github.com/pagopa/io-app/issues/7786)) ([0023d38](https://github.com/pagopa/io-app/commit/0023d388dc9671f0831d8eb8e2ca80a3ed7b6b94))
* [[IOBP-2482](https://pagopa.atlassian.net/browse/IOBP-2482)] Update wallet card onboarded success toast locales ([#7768](https://github.com/pagopa/io-app/issues/7768)) ([dcde1c6](https://github.com/pagopa/io-app/commit/dcde1c66830ae6e4965abbab4807393c667441b2))
* **IT-Wallet:** [[SIW-3452](https://pagopa.atlassian.net/browse/SIW-3452)] Add eID status check on ready banner selector ([#7771](https://github.com/pagopa/io-app/issues/7771)) ([897c79d](https://github.com/pagopa/io-app/commit/897c79dd87e307f875b22d7bd600af85f97c74e5))
* **IT-Wallet:** [[SIW-3680](https://pagopa.atlassian.net/browse/SIW-3680)] Updates `io-react-native-cie` to `v1.3.2` ([#7782](https://github.com/pagopa/io-app/issues/7782)) ([e62abe0](https://github.com/pagopa/io-app/commit/e62abe05f5b06a0c41fceee7190052632aebec87))
* [[IOBP-2522](https://pagopa.atlassian.net/browse/IOBP-2522)] Add missing `is_onboarded` Mixpanel prop at  `WalletPaymentOutcomeScreen` ([#7778](https://github.com/pagopa/io-app/issues/7778)) ([3abc150](https://github.com/pagopa/io-app/commit/3abc150533336469866c51b820f63ea100322b75))
* **IT-Wallet:** [[SIW-3563](https://pagopa.atlassian.net/browse/SIW-3563)] Refactor IT-Wallet analytics tracking by domain ([#7741](https://github.com/pagopa/io-app/issues/7741)) ([7311f78](https://github.com/pagopa/io-app/commit/7311f78ef28c12bd607ec7e32168bf5d06463a4c))

## [3.22.0-rc.15](https://github.com/pagopa/io-app/compare/3.22.0-rc.14...3.22.0-rc.15) (2026-01-15)


### Bug Fixes

* [[IOBP-2485](https://pagopa.atlassian.net/browse/IOBP-2485)] clear webViewPayload state ([#7770](https://github.com/pagopa/io-app/issues/7770)) ([b9bfd11](https://github.com/pagopa/io-app/commit/b9bfd1106201d6d1f52889450289ef1ea3d37736))

## [3.22.0-rc.14](https://github.com/pagopa/io-app/compare/3.22.0-rc.13...3.22.0-rc.14) (2026-01-14)


### Bug Fixes

* [[IOBP-2431](https://pagopa.atlassian.net/browse/IOBP-2431)] Remove outdated payment cards from wallet store ([#7749](https://github.com/pagopa/io-app/issues/7749)) ([b5bc8d8](https://github.com/pagopa/io-app/commit/b5bc8d8f98376e42e9213a28e5297a8e807943be))
* [[IOBP-2480](https://pagopa.atlassian.net/browse/IOBP-2480)] Set unique transaction receipt list item key value ([#7764](https://github.com/pagopa/io-app/issues/7764)) ([9e83f27](https://github.com/pagopa/io-app/commit/9e83f279a65c900fda2bb9e18d6bf21d802c96e6))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Android WebView edge to edge margin adjustment ([#7758](https://github.com/pagopa/io-app/issues/7758)) ([1485a9b](https://github.com/pagopa/io-app/commit/1485a9bb1923a9ab3c4bc50a436f2795ba751633))


### Chores

* [[IOPAE-2346](https://pagopa.atlassian.net/browse/IOPAE-2346)] Add copy-to-clipboard support for service id in service details ([#7766](https://github.com/pagopa/io-app/issues/7766)) ([4c2d2fa](https://github.com/pagopa/io-app/commit/4c2d2fab554993ee1c6ee763a9f1fc386a0a0c30))
* **IT Wallet:** [[SIW-2438](https://pagopa.atlassian.net/browse/SIW-2438)] Decouple IT-Wallet profile and super properties from global analytics ([#7721](https://github.com/pagopa/io-app/issues/7721)) ([d4e199b](https://github.com/pagopa/io-app/commit/d4e199b30aa921f6247d5db0d560a3bd5f59f108))
* [[IOBP-2478](https://pagopa.atlassian.net/browse/IOBP-2478)] Update walletv3 openAPI definitions ([#7761](https://github.com/pagopa/io-app/issues/7761)) ([136db39](https://github.com/pagopa/io-app/commit/136db399d8533f42d8b059c717dae2f703e953da))
* [[IOPAE-2333](https://pagopa.atlassian.net/browse/IOPAE-2333)] Update favourite service after fetching service details ([#7765](https://github.com/pagopa/io-app/issues/7765)) ([a2afa11](https://github.com/pagopa/io-app/commit/a2afa11ff95eae7ec1159a8906de7eb3bbf3367e)), closes [/#diff-d0f626eff7a2bb8a6b26232d1e42d40624b6cb768a1aacdc10262d55b9e2b2c3R1-R37](https://github.com/pagopa///issues/diff-d0f626eff7a2bb8a6b26232d1e42d40624b6cb768a1aacdc10262d55b9e2b2c3R1-R37) [/#diff-27f805baeb301348a21f612a383b8ae2f3987563efc95a0b369b9ecb5c9e5729R4-R10](https://github.com/pagopa///issues/diff-27f805baeb301348a21f612a383b8ae2f3987563efc95a0b369b9ecb5c9e5729R4-R10) [/#diff-d9ba088d2c5d8d45d12ef550f7a036f32702da7603845f749b22771140fecddfL35-R35](https://github.com/pagopa///issues/diff-d9ba088d2c5d8d45d12ef550f7a036f32702da7603845f749b22771140fecddfL35-R35) [/#diff-68d8e0fe599512482d33585b90190b03050ce9ecfd76ee087395659db0a00c21L53-R54](https://github.com/pagopa///issues/diff-68d8e0fe599512482d33585b90190b03050ce9ecfd76ee087395659db0a00c21L53-R54) [/#diff-77297fc63206b84a10114c869c950d59efef44baf323392de51bb666d4aa0b0aR1-R48](https://github.com/pagopa///issues/diff-77297fc63206b84a10114c869c950d59efef44baf323392de51bb666d4aa0b0aR1-R48) [/#diff-7766e671067f5d4003cb01826de6069e79170ebd40e3d66ecca417bde15bd8cbL11-R44](https://github.com/pagopa///issues/diff-7766e671067f5d4003cb01826de6069e79170ebd40e3d66ecca417bde15bd8cbL11-R44) [/#diff-1d154ee9aa1cfe6c03de082524bc0c86b505a08a2858fa487cbc70b432d7a203L11-R32](https://github.com/pagopa///issues/diff-1d154ee9aa1cfe6c03de082524bc0c86b505a08a2858fa487cbc70b432d7a203L11-R32) [/#diff-1d154ee9aa1cfe6c03de082524bc0c86b505a08a2858fa487cbc70b432d7a203L33-R53](https://github.com/pagopa///issues/diff-1d154ee9aa1cfe6c03de082524bc0c86b505a08a2858fa487cbc70b432d7a203L33-R53) [/#diff-1d154ee9aa1cfe6c03de082524bc0c86b505a08a2858fa487cbc70b432d7a203L57-R65](https://github.com/pagopa///issues/diff-1d154ee9aa1cfe6c03de082524bc0c86b505a08a2858fa487cbc70b432d7a203L57-R65) [/#diff-1d154ee9aa1cfe6c03de082524bc0c86b505a08a2858fa487cbc70b432d7a203L74-R85](https://github.com/pagopa///issues/diff-1d154ee9aa1cfe6c03de082524bc0c86b505a08a2858fa487cbc70b432d7a203L74-R85) [/#diff-23e5d9512db991fac5d5351f1d8dc5cf40e3afa32b5e962957330210152309b1R1-R69](https://github.com/pagopa///issues/diff-23e5d9512db991fac5d5351f1d8dc5cf40e3afa32b5e962957330210152309b1R1-R69)

## [3.22.0-rc.13](https://github.com/pagopa/io-app/compare/3.22.0-rc.12...3.22.0-rc.13) (2026-01-13)


### Bug Fixes

* **IT-Wallet:** [[SIW-3625](https://pagopa.atlassian.net/browse/SIW-3625)] Track ITW_UX_SUCCESS in the Simplified Activation Flow ([#7762](https://github.com/pagopa/io-app/issues/7762)) ([6318a45](https://github.com/pagopa/io-app/commit/6318a452949d74fc9846cc55fd1ba8a0718662bd))


### Chores

* [[IOBP-000](https://pagopa.atlassian.net/browse/IOBP-000)] Add [@soixdev91](https://github.com/soixdev91) as codeowner ([#7759](https://github.com/pagopa/io-app/issues/7759)) ([184d907](https://github.com/pagopa/io-app/commit/184d9071cb7510bc008cdef072701a0328cb5113))
* [[IOBP-2234](https://pagopa.atlassian.net/browse/IOBP-2234)] Add payment card contextual onboarding events ([#7748](https://github.com/pagopa/io-app/issues/7748)) ([9c97211](https://github.com/pagopa/io-app/commit/9c97211e1202ef029b1c6fe21e935bbb4950b8ed))
* [[IOBP-2418](https://pagopa.atlassian.net/browse/IOBP-2418)] Ignore element element under the scan bottomsheet ([#7752](https://github.com/pagopa/io-app/issues/7752)) ([5bd73fb](https://github.com/pagopa/io-app/commit/5bd73fbe14b2f21b7b0785bb7bb07b056171c952))
* [[IOBP-2429](https://pagopa.atlassian.net/browse/IOBP-2429)] Add missing payment card `WALLET_PAYMENT_METHOD_DETAIL` event ([#7747](https://github.com/pagopa/io-app/issues/7747)) ([77ae04b](https://github.com/pagopa/io-app/commit/77ae04babc7c7ba855566c4b6f6d88b16df9c42d))

## [3.22.0-rc.12](https://github.com/pagopa/io-app/compare/3.22.0-rc.11...3.22.0-rc.12) (2026-01-12)


### Bug Fixes

* **IT-Wallet:** [[SIW-3644](https://pagopa.atlassian.net/browse/SIW-3644)] Fix margins in IT-Wallet credentials details screens ([#7755](https://github.com/pagopa/io-app/issues/7755)) ([f3636fa](https://github.com/pagopa/io-app/commit/f3636fab2c63a5cf9b8ccec6360bb915143ab108))


### Chores

* **IT-Wallet:** [[SIW-3283](https://pagopa.atlassian.net/browse/SIW-3283)] Add new federation event KO in eID flow ([#7659](https://github.com/pagopa/io-app/issues/7659)) ([117c35e](https://github.com/pagopa/io-app/commit/117c35e959f25b8bf2145e914b379009459c3f20))

## [3.22.0-rc.11](https://github.com/pagopa/io-app/compare/3.22.0-rc.10...3.22.0-rc.11) (2026-01-09)


### Bug Fixes

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Fixes the missing safearea space on LandingScreen ([#7751](https://github.com/pagopa/io-app/issues/7751)) ([1631bd8](https://github.com/pagopa/io-app/commit/1631bd83c75dbf637d8fe0b184505fc519e1ebcd))
* [[IOPLT-0000](https://pagopa.atlassian.net/browse/IOPLT-0000)] Fixes drift on plist file ([#7750](https://github.com/pagopa/io-app/issues/7750)) ([1fe226f](https://github.com/pagopa/io-app/commit/1fe226fa2ae3daaa1622f83a64c1779ec0d4fedd))


### Chores

* **DS:** [[IOCOM-2863](https://pagopa.atlassian.net/browse/IOCOM-2863)] Improve Design System OTPInput section ([#7753](https://github.com/pagopa/io-app/issues/7753)) ([57b8d03](https://github.com/pagopa/io-app/commit/57b8d038d32370776a4229fb35fb0436e48fcb5d))
* [[IOPLT-1420](https://pagopa.atlassian.net/browse/IOPLT-1420)] Remove deprecated `SafeAreaView` imported from `react-native` ([#7623](https://github.com/pagopa/io-app/issues/7623)) ([5ddf434](https://github.com/pagopa/io-app/commit/5ddf43477440ce525c013b24d859e012d5b0776f))
* **IT-Wallet:** [[SIW-3588](https://pagopa.atlassian.net/browse/SIW-3588)] Update IT-Wallet discovery screen  ([#7746](https://github.com/pagopa/io-app/issues/7746)) ([969945d](https://github.com/pagopa/io-app/commit/969945dc73a19a68acdae6bb716eb03ae2be2362))
* [[IOAPPX-463](https://pagopa.atlassian.net/browse/IOAPPX-463)] Enable full support for edge-to-edge navigation on Android ([#6602](https://github.com/pagopa/io-app/issues/6602)) ([6c35d5d](https://github.com/pagopa/io-app/commit/6c35d5dfca4ed83c32adb15577618ba6187d7de8))
* [[IOPID-3373](https://pagopa.atlassian.net/browse/IOPID-3373)] remove `Tooltip` on `LandingScreen` ([#7732](https://github.com/pagopa/io-app/issues/7732)) ([0584e11](https://github.com/pagopa/io-app/commit/0584e1190b766d1064993011b5874eb9b7bdb1d6)), closes [/#diff-de1a9b8339ce69ba5fcbd760f4b7bb464fcfbc340d6679a3e045ceae01fde3feL389-L395](https://github.com/pagopa///issues/diff-de1a9b8339ce69ba5fcbd760f4b7bb464fcfbc340d6679a3e045ceae01fde3feL389-L395) [/#diff-de1a9b8339ce69ba5fcbd760f4b7bb464fcfbc340d6679a3e045ceae01fde3feL405](https://github.com/pagopa///issues/diff-de1a9b8339ce69ba5fcbd760f4b7bb464fcfbc340d6679a3e045ceae01fde3feL405) [/#diff-d25d5e9fd97febac4faf6fceee9f5a366114483d87fe27507be55b2a9837b766L1389-L1391](https://github.com/pagopa///issues/diff-d25d5e9fd97febac4faf6fceee9f5a366114483d87fe27507be55b2a9837b766L1389-L1391) [/#diff-d25d5e9fd97febac4faf6fceee9f5a366114483d87fe27507be55b2a9837b766L1578](https://github.com/pagopa///issues/diff-d25d5e9fd97febac4faf6fceee9f5a366114483d87fe27507be55b2a9837b766L1578)
* [[IOPLT-1500](https://pagopa.atlassian.net/browse/IOPLT-1500)] Removes Trial System APIs and playground ([#7744](https://github.com/pagopa/io-app/issues/7744)) ([6344cfb](https://github.com/pagopa/io-app/commit/6344cfb9d67d9af4df3e2ee979b243b3d4d8f7d9))

## [3.22.0-rc.10](https://github.com/pagopa/io-app/compare/3.22.0-rc.9...3.22.0-rc.10) (2026-01-07)

## [3.22.0-rc.9](https://github.com/pagopa/io-app/compare/3.22.0-rc.8...3.22.0-rc.9) (2026-01-07)


### Features

* **IT-Wallet:** [[SIW-3576](https://pagopa.atlassian.net/browse/SIW-3576)] Implement engagement banner with new brand identity ([#7735](https://github.com/pagopa/io-app/issues/7735)) ([00703c7](https://github.com/pagopa/io-app/commit/00703c76ca649bae54fea15c34f0c3c8034cf66f)), closes [/#diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927R1-R124](https://github.com/pagopa///issues/diff-38a7e6fe7714c387e556ec8ec17d64b28c56a41ec80aa8065c0c85fea6919927R1-R124) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R95-R128](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R95-R128) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R252-L266](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R252-L266) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L174-L218](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L174-L218) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R252-L266](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R252-L266) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L33-R33](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L33-R33) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L46-R46](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L46-R46) [/#diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eL20-R20](https://github.com/pagopa///issues/diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eL20-R20) [/#diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eL33-R33](https://github.com/pagopa///issues/diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eL33-R33) [/#diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eL68-R68](https://github.com/pagopa///issues/diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eL68-R68) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L212-R212](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L212-R212) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R157-L163](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R157-L163) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L181-L191](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9L181-L191) [/#diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbL10-L23](https://github.com/pagopa///issues/diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbL10-L23) [/#diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbR359-R361](https://github.com/pagopa///issues/diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbR359-R361) [/#diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbL372-L385](https://github.com/pagopa///issues/diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbL372-L385) [/#diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbR721-R723](https://github.com/pagopa///issues/diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbR721-R723) [/#diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbL734-L747](https://github.com/pagopa///issues/diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbL734-L747) [/#diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbR1083-R1085](https://github.com/pagopa///issues/diff-e9017302a63da88e20abc2502835cd2ede29cb75f4da4000274d98ef26706edbR1083-R1085) [/#diff-bbf61778b7e6fd95c0098bbfea521d2e4c1b93b59016a48e970cea09304900cbL313-R318](https://github.com/pagopa///issues/diff-bbf61778b7e6fd95c0098bbfea521d2e4c1b93b59016a48e970cea09304900cbL313-R318) [/#diff-cc5db72181f3a4ce52b921db37ada1a5be28203ed378be33776e3a3b62953b65R59-R61](https://github.com/pagopa///issues/diff-cc5db72181f3a4ce52b921db37ada1a5be28203ed378be33776e3a3b62953b65R59-R61) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L3-R16](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6L3-R16) [/#diff-cc5db72181f3a4ce52b921db37ada1a5be28203ed378be33776e3a3b62953b65L7-R7](https://github.com/pagopa///issues/diff-cc5db72181f3a4ce52b921db37ada1a5be28203ed378be33776e3a3b62953b65L7-R7) [/#diff-bbf61778b7e6fd95c0098bbfea521d2e4c1b93b59016a48e970cea09304900cbR11](https://github.com/pagopa///issues/diff-bbf61778b7e6fd95c0098bbfea521d2e4c1b93b59016a48e970cea09304900cbR11)


### Bug Fixes

* [[IOPLT-1502](https://pagopa.atlassian.net/browse/IOPLT-1502)] Fixes android crash reason on new react-native-screenshot-prevent patch ([#7743](https://github.com/pagopa/io-app/issues/7743)) ([36b2e28](https://github.com/pagopa/io-app/commit/36b2e28601756cea0f6f74897edf302914811ec2))
* **IT-Wallet:** [[SIW-3585](https://pagopa.atlassian.net/browse/SIW-3585)] Stop listening NFC on CIE read error ([#7737](https://github.com/pagopa/io-app/issues/7737)) ([8dcd559](https://github.com/pagopa/io-app/commit/8dcd559aaf4fbca311ffc33e20a19da748a8de28))
* [[IOBP-2384](https://pagopa.atlassian.net/browse/IOBP-2384)] CGN card details header wrong focus ([#7734](https://github.com/pagopa/io-app/issues/7734)) ([104e8fe](https://github.com/pagopa/io-app/commit/104e8fe6fb8547db4de66a0391578ae8fb3ed75d))


### Chores

* **IT-Wallet:** [[SIW-3388](https://pagopa.atlassian.net/browse/SIW-3388)] Add Mixpanel events tracking for L2+ identification ([#7733](https://github.com/pagopa/io-app/issues/7733)) ([be918da](https://github.com/pagopa/io-app/commit/be918dad10a8c0e6c748dba1de28faee3698f3bc))
* [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Add RiccardoMolinari95 to codeowners ([#7742](https://github.com/pagopa/io-app/issues/7742)) ([ee88924](https://github.com/pagopa/io-app/commit/ee889241dc9535ed4ba45b3823d01a72fbb2d7a2))

## [3.22.0-rc.8](https://github.com/pagopa/io-app/compare/3.22.0-rc.7...3.22.0-rc.8) (2026-01-05)


### Chores

* **IT-Wallet:** [[SIW-3581](https://pagopa.atlassian.net/browse/SIW-3581)] Update "Da aggiornare" badge logic based on credential issuance date ([#7739](https://github.com/pagopa/io-app/issues/7739)) ([9b4b095](https://github.com/pagopa/io-app/commit/9b4b09557f837dd7af3ba0026e2b258242933564))

## [3.22.0-rc.7](https://github.com/pagopa/io-app/compare/3.22.0-rc.6...3.22.0-rc.7) (2025-12-19)


### Features

* **AAR:** [[IOCOM-2750](https://pagopa.atlassian.net/browse/IOCOM-2750)][Android] NFC activation screen ([#7718](https://github.com/pagopa/io-app/issues/7718)) ([e9162cc](https://github.com/pagopa/io-app/commit/e9162ccc89f6d3fa5ed796fd83fbd1bc555d5c7f))

## [3.22.0-rc.6](https://github.com/pagopa/io-app/compare/3.22.0-rc.5...3.22.0-rc.6) (2025-12-19)


### Chores

* [[IOPLT-1370](https://pagopa.atlassian.net/browse/IOPLT-1370)] Upgrades react-native to 0.81 ([#7563](https://github.com/pagopa/io-app/issues/7563)) ([de20c38](https://github.com/pagopa/io-app/commit/de20c3892d1d4c8661d715cfffe68740b278eb41)), closes [pagopa/io-react-native-login-utils#25](https://github.com/pagopa/io-react-native-login-utils/issues/25) [pagopa/io-cie-sdk#58](https://github.com/pagopa/io-cie-sdk/issues/58) [pagopa/io-react-native-cie#10](https://github.com/pagopa/io-react-native-cie/issues/10) [pagopa/io-react-native-cieid#13](https://github.com/pagopa/io-react-native-cieid/issues/13)
* [[IOPLT-1421](https://pagopa.atlassian.net/browse/IOPLT-1421)] Patch react-native-screenshot-prevent to properly handle react-native new arch on android. ([#7639](https://github.com/pagopa/io-app/issues/7639)) ([dae2f5f](https://github.com/pagopa/io-app/commit/dae2f5f0f277175ef33b2d72244522a69d18513e))

## [3.22.0-rc.5](https://github.com/pagopa/io-app/compare/3.22.0-rc.4...3.22.0-rc.5) (2025-12-18)


### Bug Fixes

* **IT-Wallet:** [[SIW-3557](https://pagopa.atlassian.net/browse/SIW-3557)] Fix wallet's placeholders system regression ([#7719](https://github.com/pagopa/io-app/issues/7719)) ([8718cbc](https://github.com/pagopa/io-app/commit/8718cbcc7f401d938f6d76ddeeeadb2e4962e86b)), closes [/#diff-8a5b2f3967d681b976fe673762bd1061f5b430130c880c1195b76af06362cf31R140](https://github.com/pagopa///issues/diff-8a5b2f3967d681b976fe673762bd1061f5b430130c880c1195b76af06362cf31R140) [/#diff-8a5b2f3967d681b976fe673762bd1061f5b430130c880c1195b76af06362cf31R613-R615](https://github.com/pagopa///issues/diff-8a5b2f3967d681b976fe673762bd1061f5b430130c880c1195b76af06362cf31R613-R615)
* **IT-Wallet:** [[SIW-3558](https://pagopa.atlassian.net/browse/SIW-3558)] Fix action dispatch for storing auth level during eID issuance ([#7720](https://github.com/pagopa/io-app/issues/7720)) ([784a36d](https://github.com/pagopa/io-app/commit/784a36d395c7cbd05fdcd368cadbeb0a3c54d600))
* **IT-Wallet:** [[SIW-3560](https://pagopa.atlassian.net/browse/SIW-3560)] Fix regression in "Documenti su IO" wallet empty state ([#7722](https://github.com/pagopa/io-app/issues/7722)) ([6d3864c](https://github.com/pagopa/io-app/commit/6d3864c98004e3ff3b6343b1f8bdf2dc62b01220)), closes [/#diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL54-R56](https://github.com/pagopa///issues/diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL54-R56) [/#diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL68-L89](https://github.com/pagopa///issues/diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL68-L89)


### Chores

* **IT Wallet:** [[SIW-2839](https://pagopa.atlassian.net/browse/SIW-2839)] Remove MDL async flow logic ([#7503](https://github.com/pagopa/io-app/issues/7503)) ([e90effc](https://github.com/pagopa/io-app/commit/e90effcc0f968c38a63638ca058a9b27e874cd58))
* **IT Wallet:** [[SIW-3470](https://pagopa.atlassian.net/browse/SIW-3470)] Handle loading/errors in Credentials Catalogue fetch ([#7693](https://github.com/pagopa/io-app/issues/7693)) ([085601a](https://github.com/pagopa/io-app/commit/085601aca18424e8e724885620aa47e5676919fa))
* **IT-Wallet:** [[SIW-3250](https://pagopa.atlassian.net/browse/SIW-3250)] Add itw_flow property in KO pid activation flow ([#7625](https://github.com/pagopa/io-app/issues/7625)) ([e11df8d](https://github.com/pagopa/io-app/commit/e11df8df34ebbeb63a141e7f33d6b7fb8dc1d895))
* [[IOPAE-2324](https://pagopa.atlassian.net/browse/IOPAE-2324)] Favourite services copy update ([#7724](https://github.com/pagopa/io-app/issues/7724)) ([67806ab](https://github.com/pagopa/io-app/commit/67806ab848aedd2db679cadb2ec9696ef6bed9cb))
* **release:** 3.21.1-rc.0 ([5bd800a](https://github.com/pagopa/io-app/commit/5bd800ae8754248a32d10bab51207140c7e14a37))

## [3.22.0-rc.4](https://github.com/pagopa/io-app/compare/3.22.0-rc.3...3.22.0-rc.4) (2025-12-16)


### Features

* [[IOBP-324](https://pagopa.atlassian.net/browse/IOBP-324),[IOBP-315](https://pagopa.atlassian.net/browse/IOBP-315)] add card contextual onboarding payment ([#7679](https://github.com/pagopa/io-app/issues/7679)) ([8ef6575](https://github.com/pagopa/io-app/commit/8ef6575af5d847b1c5e82663e38182d67a44c149))
* [[IOPAE-2301](https://pagopa.atlassian.net/browse/IOPAE-2301)] Add sorting for favorite services ([#7714](https://github.com/pagopa/io-app/issues/7714)) ([d3542d8](https://github.com/pagopa/io-app/commit/d3542d84c3eec8161c5414294398a22b26bd9530))


### Bug Fixes

* [[IOBP-2390](https://pagopa.atlassian.net/browse/IOBP-2390)] CGN header announcement category name ([#7713](https://github.com/pagopa/io-app/issues/7713)) ([4dd917f](https://github.com/pagopa/io-app/commit/4dd917f0de2d1ad1aed54da60f0dbf73365fd2ac))


### Chores

* **IT-Wallet:** [[SIW-3312](https://pagopa.atlassian.net/browse/SIW-3312)] Add credential introduction mixpanel tracking ([#7707](https://github.com/pagopa/io-app/issues/7707)) ([d3fef73](https://github.com/pagopa/io-app/commit/d3fef73bd824c288b122b605769c95e6fe09adf9))

## [3.22.0-rc.3](https://github.com/pagopa/io-app/compare/3.22.0-rc.2...3.22.0-rc.3) (2025-12-15)


### Features

* [[IOCOM-2848](https://pagopa.atlassian.net/browse/IOCOM-2848)] DS version bump + AAR delegation screen bottomSheet pictogram update ([#7700](https://github.com/pagopa/io-app/issues/7700)) ([385c804](https://github.com/pagopa/io-app/commit/385c804878cde734e6242c566a10ac453f4a29c8))
* [[IOPAE-2305](https://pagopa.atlassian.net/browse/IOPAE-2305),[IOPAE-2316](https://pagopa.atlassian.net/browse/IOPAE-2316)] add favourite services list and remove item screen ([#7709](https://github.com/pagopa/io-app/issues/7709)) ([551479d](https://github.com/pagopa/io-app/commit/551479d476578eaf37b9ef1a6c02d82451635eb3))
* **AAR:** [[IOCOM-2753](https://pagopa.atlassian.net/browse/IOCOM-2753)] Add mandate validation step ([#7688](https://github.com/pagopa/io-app/issues/7688)) ([980c265](https://github.com/pagopa/io-app/commit/980c265f74f2d075517ce5873f7dd233c45163d8))
* **IT Wallet:** [[SIW-3460](https://pagopa.atlassian.net/browse/SIW-3460),[SIW-3508](https://pagopa.atlassian.net/browse/SIW-3508)] Improvement in case of status assertion errors ([#7690](https://github.com/pagopa/io-app/issues/7690)) ([13d2655](https://github.com/pagopa/io-app/commit/13d26559f3b1811b43fc3fcfe05932cadbd03b00))
* **IT-Wallet:** [[SIW-3304](https://pagopa.atlassian.net/browse/SIW-3304)] New wallet's empty state with IT-Wallet branding ([#7626](https://github.com/pagopa/io-app/issues/7626)) ([96dc38f](https://github.com/pagopa/io-app/commit/96dc38f8ca901694e30d82dc37050641b1b23291)), closes [/#diff-4a3dc5be85a6ce348890e7c6887e5c092d0ce6ff290714b4005a96a8ebaad5b3R28-R60](https://github.com/pagopa///issues/diff-4a3dc5be85a6ce348890e7c6887e5c092d0ce6ff290714b4005a96a8ebaad5b3R28-R60) [/#diff-4a3dc5be85a6ce348890e7c6887e5c092d0ce6ff290714b4005a96a8ebaad5b3R72](https://github.com/pagopa///issues/diff-4a3dc5be85a6ce348890e7c6887e5c092d0ce6ff290714b4005a96a8ebaad5b3R72) [/#diff-58ad4e95bf385939a603dccaa832acf89e548bedf0cb43fd8427f55eed808047R1-R22](https://github.com/pagopa///issues/diff-58ad4e95bf385939a603dccaa832acf89e548bedf0cb43fd8427f55eed808047R1-R22) [/#diff-bbf61778b7e6fd95c0098bbfea521d2e4c1b93b59016a48e970cea09304900cbR28](https://github.com/pagopa///issues/diff-bbf61778b7e6fd95c0098bbfea521d2e4c1b93b59016a48e970cea09304900cbR28) [/#diff-bbf61778b7e6fd95c0098bbfea521d2e4c1b93b59016a48e970cea09304900cbR313](https://github.com/pagopa///issues/diff-bbf61778b7e6fd95c0098bbfea521d2e4c1b93b59016a48e970cea09304900cbR313) [/#diff-cc5db72181f3a4ce52b921db37ada1a5be28203ed378be33776e3a3b62953b65R17](https://github.com/pagopa///issues/diff-cc5db72181f3a4ce52b921db37ada1a5be28203ed378be33776e3a3b62953b65R17) [/#diff-cc5db72181f3a4ce52b921db37ada1a5be28203ed378be33776e3a3b62953b65L55-R60](https://github.com/pagopa///issues/diff-cc5db72181f3a4ce52b921db37ada1a5be28203ed378be33776e3a3b62953b65L55-R60) [/#diff-8fdc0e267a6e4e09390e8250d1e4fe861e5ed5e9473afa17d6b4cbcaa8f46f8eR3232-R3237](https://github.com/pagopa///issues/diff-8fdc0e267a6e4e09390e8250d1e4fe861e5ed5e9473afa17d6b4cbcaa8f46f8eR3232-R3237) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R4279-R4286](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R4279-R4286) [/#diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7L4270-L4271](https://github.com/pagopa///issues/diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7L4270-L4271) [/#diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effR12-R21](https://github.com/pagopa///issues/diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effR12-R21) [/#diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL34-R37](https://github.com/pagopa///issues/diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL34-R37) [/#diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL45-L48](https://github.com/pagopa///issues/diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL45-L48) [/#diff-ae2d53190f1cd2014864fb63764b1108e3abc41a4e9b42682764c92f85fd0536L116-R123](https://github.com/pagopa///issues/diff-ae2d53190f1cd2014864fb63764b1108e3abc41a4e9b42682764c92f85fd0536L116-R123) [/#diff-ae2d53190f1cd2014864fb63764b1108e3abc41a4e9b42682764c92f85fd0536L138-R145](https://github.com/pagopa///issues/diff-ae2d53190f1cd2014864fb63764b1108e3abc41a4e9b42682764c92f85fd0536L138-R145) [/#diff-ae2d53190f1cd2014864fb63764b1108e3abc41a4e9b42682764c92f85fd0536L202-L226](https://github.com/pagopa///issues/diff-ae2d53190f1cd2014864fb63764b1108e3abc41a4e9b42682764c92f85fd0536L202-L226) [/#diff-42ccea70c05bd6d1ac36be249a9fa0415aed55be0ca814ab2a91eea019ad014aL2-L20](https://github.com/pagopa///issues/diff-42ccea70c05bd6d1ac36be249a9fa0415aed55be0ca814ab2a91eea019ad014aL2-L20) [/#diff-42ccea70c05bd6d1ac36be249a9fa0415aed55be0ca814ab2a91eea019ad014aL94](https://github.com/pagopa///issues/diff-42ccea70c05bd6d1ac36be249a9fa0415aed55be0ca814ab2a91eea019ad014aL94) [/#diff-42ccea70c05bd6d1ac36be249a9fa0415aed55be0ca814ab2a91eea019ad014aL109-L125](https://github.com/pagopa///issues/diff-42ccea70c05bd6d1ac36be249a9fa0415aed55be0ca814ab2a91eea019ad014aL109-L125)


### Bug Fixes

* **IT Wallet:** [[SIW-3505](https://pagopa.atlassian.net/browse/SIW-3505)] Make Android CIE read screen scrollable ([#7706](https://github.com/pagopa/io-app/issues/7706)) ([9e4bdd5](https://github.com/pagopa/io-app/commit/9e4bdd5518d21bca2e315f1a20bb2e880f095137))


### Chores

* cleanup CHANGELOG.md starting from version 3.0.0-rc.0 ([#7710](https://github.com/pagopa/io-app/issues/7710)) ([15fd7b3](https://github.com/pagopa/io-app/commit/15fd7b3b2f78565a9feee4d6573ec362bfac6652))

## [3.22.0-rc.2](https://github.com/pagopa/io-app/compare/3.22.0-rc.1...3.22.0-rc.2) (2025-12-12)


### Features

* **AAR:** [[IOCOM-2749](https://pagopa.atlassian.net/browse/IOCOM-2749)] CIE scanning educational screen ([#7705](https://github.com/pagopa/io-app/issues/7705)) ([ac38f3e](https://github.com/pagopa/io-app/commit/ac38f3ee82ed07ebd2137356d67b2f34d1930943))
* [[IOPAE-2315](https://pagopa.atlassian.net/browse/IOPAE-2315)] Add Empty State to Favourite Services ([#7701](https://github.com/pagopa/io-app/issues/7701)) ([67f41cb](https://github.com/pagopa/io-app/commit/67f41cb7ae10e43d1b5f9ad5206f22fe3cf2ef53))


### Bug Fixes

* **IT-Wallet:** [[SIW-3468](https://pagopa.atlassian.net/browse/SIW-3468)] Fix limit reached screen source for mixpanel event ([#7697](https://github.com/pagopa/io-app/issues/7697)) ([681c1d4](https://github.com/pagopa/io-app/commit/681c1d46fd61e1a8c879f536d778f1ff8e4176ca))


### Chores

* [[IOPLT-1459](https://pagopa.atlassian.net/browse/IOPLT-1459)] Enable the animated pictogram on instances of `OperationResultScreenContent` by default ([#7694](https://github.com/pagopa/io-app/issues/7694)) ([972f33c](https://github.com/pagopa/io-app/commit/972f33cd838e6ddb1761ed0068311cef3151d669))
* [[IOPLT-1489](https://pagopa.atlassian.net/browse/IOPLT-1489)] Refactor `LoadingScreenContent` ([#7703](https://github.com/pagopa/io-app/issues/7703)) ([8cab9f9](https://github.com/pagopa/io-app/commit/8cab9f93193a9d053a90b26f12f03ad20c1b6082))

## [3.22.0-rc.1](https://github.com/pagopa/io-app/compare/3.22.0-rc.0...3.22.0-rc.1) (2025-12-11)


### Features

* **IT Wallet:** [[SIW-3507](https://pagopa.atlassian.net/browse/SIW-3507)] Update the number of users on the discovery page.  ([#7696](https://github.com/pagopa/io-app/issues/7696)) ([6fe2c96](https://github.com/pagopa/io-app/commit/6fe2c964a50e47583336fe354ec084e6fba7287a))
* **IT-Wallet:** [[SIW-3417](https://pagopa.atlassian.net/browse/SIW-3417)] Activate IT-Wallet starting from add document ([#7663](https://github.com/pagopa/io-app/issues/7663)) ([47798bc](https://github.com/pagopa/io-app/commit/47798bc3be5bd790a4f35effb87c7e730364059c))


### Bug Fixes

* [[IOCOM-2833](https://pagopa.atlassian.net/browse/IOCOM-2833)] No message Id field in more info bottom sheet ([#7698](https://github.com/pagopa/io-app/issues/7698)) ([0a5f19f](https://github.com/pagopa/io-app/commit/0a5f19fc32331b44c96e09d2fd379a7162874399))


### Chores

* **Cross:** [[IOXXX-000](https://pagopa.atlassian.net/browse/IOXXX-000)] remove unused file `File.swift` ([#7699](https://github.com/pagopa/io-app/issues/7699)) ([3b0f3c3](https://github.com/pagopa/io-app/commit/3b0f3c34650cf6c8593af365bb5ffe84731b4c33))

## [3.22.0-rc.0](https://github.com/pagopa/io-app/compare/3.21.0-rc.7...3.22.0-rc.0) (2025-12-10)


### Features

* [[IOCOM-2654](https://pagopa.atlassian.net/browse/IOCOM-2654),[IOCOM-2755](https://pagopa.atlassian.net/browse/IOCOM-2755)] No alert on AAR timeline ([#7463](https://github.com/pagopa/io-app/issues/7463)) ([4e1318a](https://github.com/pagopa/io-app/commit/4e1318a8c203dafc5754e88581a11694031d2732))
* [[IOCOM-2746](https://pagopa.atlassian.net/browse/IOCOM-2746)] SEND AAR delegation request first step ([#7682](https://github.com/pagopa/io-app/issues/7682)) ([0b67e6f](https://github.com/pagopa/io-app/commit/0b67e6f4f907698164fe50add960f85521a0df29))
* [[IOCOM-2802](https://pagopa.atlassian.net/browse/IOCOM-2802)] SEND CIE playground ([#7678](https://github.com/pagopa/io-app/issues/7678)) ([e2cbaed](https://github.com/pagopa/io-app/commit/e2cbaed72b0db788d1cbd6f21f61544e1a9f553e))
* [[IOPAE-2302](https://pagopa.atlassian.net/browse/IOPAE-2302)] Add actions, reducer and saga for favourite services ([#7677](https://github.com/pagopa/io-app/issues/7677)) ([58a20b7](https://github.com/pagopa/io-app/commit/58a20b7028788048693b4d8a10b84ce6563d07da))
* [[IOPAE-2314](https://pagopa.atlassian.net/browse/IOPAE-2314)] favourite services dummy screen and link to it ([#7685](https://github.com/pagopa/io-app/issues/7685)) ([0229335](https://github.com/pagopa/io-app/commit/022933510ba591253c8f2206949e5fee4ca9a8d8))
* **AAR:** [[IOCOM-2748](https://pagopa.atlassian.net/browse/IOCOM-2748)] Add CAN insertion screen ([#7671](https://github.com/pagopa/io-app/issues/7671)) ([827acac](https://github.com/pagopa/io-app/commit/827acac6975a8316538867783848a1c48d20820c))
* **IT Wallet:** [[SIW-3241](https://pagopa.atlassian.net/browse/SIW-3241)] Integration with the credentials catalogue for the field "Origine dei dati" ([#7652](https://github.com/pagopa/io-app/issues/7652)) ([6652835](https://github.com/pagopa/io-app/commit/6652835877ea1277e018621780ae080c830e99ec))
* **IT-Wallet:** [[SIW-3300](https://pagopa.atlassian.net/browse/SIW-3300)] Qualtrics survey Mixpanel tracking ([#7687](https://github.com/pagopa/io-app/issues/7687)) ([163c2b1](https://github.com/pagopa/io-app/commit/163c2b104d85d143775e6ef6133ee4bd1de9bd23))
* [[IOPAE-2303](https://pagopa.atlassian.net/browse/IOPAE-2303)] Add favourite service action to service detail screen ([#7683](https://github.com/pagopa/io-app/issues/7683)) ([355bbff](https://github.com/pagopa/io-app/commit/355bbffe9dbf434a69a4104af185213233c89905))


### Bug Fixes

* [[IOBP-2166](https://pagopa.atlassian.net/browse/IOBP-2166)] Prevent multiple wallet API calls at startup saga ([#7588](https://github.com/pagopa/io-app/issues/7588)) ([26a3415](https://github.com/pagopa/io-app/commit/26a3415b262b335f8772f1bf73c86e2d5db746b8))
* [[IOCOM-2852](https://pagopa.atlassian.net/browse/IOCOM-2852)] Proper SEND specs ([#7695](https://github.com/pagopa/io-app/issues/7695)) ([0a6673c](https://github.com/pagopa/io-app/commit/0a6673c74b38db181e54a0fd1ba9b661ae0a7ad8))
* [[IOPID-3601](https://pagopa.atlassian.net/browse/IOPID-3601)] analytics tracking for login expiration banner interactions ([#7692](https://github.com/pagopa/io-app/issues/7692)) ([cfdc574](https://github.com/pagopa/io-app/commit/cfdc57442dfd8992854dcbb2e40e34980fb2c515)), closes [/#diff-e338df20c965d36ec0d28a804a44786c0db3c66db989223fbca2f61925af1665L47-R53](https://github.com/pagopa///issues/diff-e338df20c965d36ec0d28a804a44786c0db3c66db989223fbca2f61925af1665L47-R53) [/#diff-e338df20c965d36ec0d28a804a44786c0db3c66db989223fbca2f61925af1665R64-R68](https://github.com/pagopa///issues/diff-e338df20c965d36ec0d28a804a44786c0db3c66db989223fbca2f61925af1665R64-R68) [/#diff-e338df20c965d36ec0d28a804a44786c0db3c66db989223fbca2f61925af1665L72-R89](https://github.com/pagopa///issues/diff-e338df20c965d36ec0d28a804a44786c0db3c66db989223fbca2f61925af1665L72-R89) [/#diff-1d7cd20f380526401439cad247a6618dd7d3bfdaed0e1c29fe378a94a5f90feeL33-R33](https://github.com/pagopa///issues/diff-1d7cd20f380526401439cad247a6618dd7d3bfdaed0e1c29fe378a94a5f90feeL33-R33) [/#diff-1d7cd20f380526401439cad247a6618dd7d3bfdaed0e1c29fe378a94a5f90feeL49-R49](https://github.com/pagopa///issues/diff-1d7cd20f380526401439cad247a6618dd7d3bfdaed0e1c29fe378a94a5f90feeL49-R49)


### Chores

* [[IOPID-3448](https://pagopa.atlassian.net/browse/IOPID-3448)] add /logout API on ASL errors ([#7662](https://github.com/pagopa/io-app/issues/7662)) ([06a8006](https://github.com/pagopa/io-app/commit/06a8006d6e589ad35320b1e276b2716f78b4616d)), closes [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R54-R61](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R54-R61) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R83-R84](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R83-R84) [/#diff-f98b3df6650c9de3679f7866d9b737c1462effb73835c3d2f22d635c72180d7fL28-R28](https://github.com/pagopa///issues/diff-f98b3df6650c9de3679f7866d9b737c1462effb73835c3d2f22d635c72180d7fL28-R28) [/#diff-f98b3df6650c9de3679f7866d9b737c1462effb73835c3d2f22d635c72180d7fL114-R114](https://github.com/pagopa///issues/diff-f98b3df6650c9de3679f7866d9b737c1462effb73835c3d2f22d635c72180d7fL114-R114) [/#diff-f056dfa34b01b6acc5b6fa49a0f86047308bf2438f68c2223fd151d14411a693L6-L11](https://github.com/pagopa///issues/diff-f056dfa34b01b6acc5b6fa49a0f86047308bf2438f68c2223fd151d14411a693L6-L11) [/#diff-f056dfa34b01b6acc5b6fa49a0f86047308bf2438f68c2223fd151d14411a693L65-R67](https://github.com/pagopa///issues/diff-f056dfa34b01b6acc5b6fa49a0f86047308bf2438f68c2223fd151d14411a693L65-R67) [/#diff-c5cf10f4f91f5d0b163072e079a5b79d3347c072318b10159ff1f00f58f07588R7-R8](https://github.com/pagopa///issues/diff-c5cf10f4f91f5d0b163072e079a5b79d3347c072318b10159ff1f00f58f07588R7-R8) [/#diff-c5cf10f4f91f5d0b163072e079a5b79d3347c072318b10159ff1f00f58f07588R20](https://github.com/pagopa///issues/diff-c5cf10f4f91f5d0b163072e079a5b79d3347c072318b10159ff1f00f58f07588R20) [/#diff-b1200e386394135deda96da01216c560bcb2140fdf433034b948f55aad621877L3-R12](https://github.com/pagopa///issues/diff-b1200e386394135deda96da01216c560bcb2140fdf433034b948f55aad621877L3-R12) [/#diff-8ae536898e67d19b3d0746135b63e747cc3b2af485fa7e340722dd4ff2447badL48-R49](https://github.com/pagopa///issues/diff-8ae536898e67d19b3d0746135b63e747cc3b2af485fa7e340722dd4ff2447badL48-R49) [/#diff-8ae536898e67d19b3d0746135b63e747cc3b2af485fa7e340722dd4ff2447badL120-R118](https://github.com/pagopa///issues/diff-8ae536898e67d19b3d0746135b63e747cc3b2af485fa7e340722dd4ff2447badL120-R118) [/#diff-8ae536898e67d19b3d0746135b63e747cc3b2af485fa7e340722dd4ff2447badL173-R171](https://github.com/pagopa///issues/diff-8ae536898e67d19b3d0746135b63e747cc3b2af485fa7e340722dd4ff2447badL173-R171)
* **IT-Wallet:** [[SIW-3509](https://pagopa.atlassian.net/browse/SIW-3509)] Adjust EID machine transition logic for L2+ issuance ([#7689](https://github.com/pagopa/io-app/issues/7689)) ([5e65800](https://github.com/pagopa/io-app/commit/5e658006c87a0211e9a61411713acc1c7e838768))
* [[IOPLT-1434](https://pagopa.atlassian.net/browse/IOPLT-1434)] Add dark mode version of the `waiting` animated pictogram ([#7681](https://github.com/pagopa/io-app/issues/7681)) ([0729edc](https://github.com/pagopa/io-app/commit/0729edc19f40da9247302015186f59fe0b5246da))


### [3.21.1-rc.0](https://github.com/pagopa/io-app/compare/3.21.0-rc.7...3.21.1-rc.0) (2025-12-17)


### Bug Fixes

* **IT-Wallet:** [[SIW-3558](https://pagopa.atlassian.net/browse/SIW-3558)] Fix action dispatch for storing auth level during eID issuance ([#7720](https://github.com/pagopa/io-app/issues/7720)) ([8fdaa8e](https://github.com/pagopa/io-app/commit/8fdaa8ed366e4126e11437381e3f539b602ae617))


### Chores

* bump android versionCode ([9f8d71a](https://github.com/pagopa/io-app/commit/9f8d71a7d724e1fe1a8e9f894773706147b5f478))
* **release:** 3.21.1-rc.0 ([b91a2cb](https://github.com/pagopa/io-app/commit/b91a2cb1ca17a17ef4295eaaadf4f02993ec0b08))

## [3.21.0-rc.7](https://github.com/pagopa/io-app/compare/3.21.0-rc.6...3.21.0-rc.7) (2025-12-04)


### Features

* [[IOCOM-2747](https://pagopa.atlassian.net/browse/IOCOM-2747)] AAR phase 3 - CAN Educational Screen ([#7665](https://github.com/pagopa/io-app/issues/7665)) ([b480a66](https://github.com/pagopa/io-app/commit/b480a6615094cc7b6ceaf436891cead44ab05cdd))
* **IT Wallet:** [[SIW-3471](https://pagopa.atlassian.net/browse/SIW-3471)] Modify TYP copy in cases where the EID has already been renewed ([#7670](https://github.com/pagopa/io-app/issues/7670)) ([adfaf35](https://github.com/pagopa/io-app/commit/adfaf35daba28bb3df5b0a28628659ccec0cca10))
* **IT-Wallet:** [[SIW-3045](https://pagopa.atlassian.net/browse/SIW-3045)] Add L2+ PID issuance flow with MRTD PoP ([#7647](https://github.com/pagopa/io-app/issues/7647)) ([a981cac](https://github.com/pagopa/io-app/commit/a981cac68bd44c2ac0d5ed48adfefee5f38da397)), closes [/#diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3R28](https://github.com/pagopa///issues/diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3R28) [/#diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3R39-L50](https://github.com/pagopa///issues/diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3R39-L50) [/#diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3R67-R69](https://github.com/pagopa///issues/diff-2cd6d88d7a0a5ffab205730094379c0e1c542e964874a0edf5a5d60416e295c3R67-R69) [/#diff-aac82824191e7fddf4b8b79ddee9b8b13896340cea331ff4f4f2e6ea90335170L31-R30](https://github.com/pagopa///issues/diff-aac82824191e7fddf4b8b79ddee9b8b13896340cea331ff4f4f2e6ea90335170L31-R30) [/#diff-ad0b45dc86f8c2a0249744d4413aef7b7d8667579124c2c7d156067e8c474304L21-R35](https://github.com/pagopa///issues/diff-ad0b45dc86f8c2a0249744d4413aef7b7d8667579124c2c7d156067e8c474304L21-R35) [/#diff-9c4c2ef6526484c9cf6023ef5875cd7d05a72c0a0bc331bb30305c47f1fafee8L2-R65](https://github.com/pagopa///issues/diff-9c4c2ef6526484c9cf6023ef5875cd7d05a72c0a0bc331bb30305c47f1fafee8L2-R65) [/#diff-4f759b936530a9db89be53e8df2c20c5e69713067abb07ce762fce6d0dcc64ddL227-R229](https://github.com/pagopa///issues/diff-4f759b936530a9db89be53e8df2c20c5e69713067abb07ce762fce6d0dcc64ddL227-R229)


### Bug Fixes

* **IT-Wallet:** [[SIW-3453](https://pagopa.atlassian.net/browse/SIW-3453)] Prevent wallet reset on wallet attestation failure ([#7674](https://github.com/pagopa/io-app/issues/7674)) ([e517b0c](https://github.com/pagopa/io-app/commit/e517b0cf61011baf251d3ed3b16d448e2d6556f9))
* [[IOBP-2337](https://pagopa.atlassian.net/browse/IOBP-2337)] Track CDC_STATUS on wallet load ([#7676](https://github.com/pagopa/io-app/issues/7676)) ([052410d](https://github.com/pagopa/io-app/commit/052410d02aa28769062aa4c1acfc5664475717a8))


### Chores

* [[IOPLT-1457](https://pagopa.atlassian.net/browse/IOPLT-1457)] Adds Sentry Tracing for Native/JS Exceptions captured on index.js handlers ([#7673](https://github.com/pagopa/io-app/issues/7673)) ([3510864](https://github.com/pagopa/io-app/commit/35108641c781780e0cb944bd253b2f07eb5eca23))

## [3.21.0-rc.6](https://github.com/pagopa/io-app/compare/3.21.0-rc.5...3.21.0-rc.6) (2025-12-03)


### Features

* [[IOPAE-2308](https://pagopa.atlassian.net/browse/IOPAE-2308)] Add remote config for favourite services feature ([#7668](https://github.com/pagopa/io-app/issues/7668)) ([3087c25](https://github.com/pagopa/io-app/commit/3087c2578192a2943122568b21f1541046eb0bc7))


### Chores

* [[IOBP-2317](https://pagopa.atlassian.net/browse/IOBP-2317)] IDPay barcode copy update ([#7669](https://github.com/pagopa/io-app/issues/7669)) ([6c7afd4](https://github.com/pagopa/io-app/commit/6c7afd4b47c0f8691829affdf4f0bd35932138ea))

## [3.21.0-rc.5](https://github.com/pagopa/io-app/compare/3.21.0-rc.4...3.21.0-rc.5) (2025-12-02)


### Features

* [[IOCOM-2745](https://pagopa.atlassian.net/browse/IOCOM-2745)] SEND AAR delegation flow entry point ([#7643](https://github.com/pagopa/io-app/issues/7643)) ([98fa310](https://github.com/pagopa/io-app/commit/98fa310047357710ca0b4d4bda006a2fbe3579d9))


### Bug Fixes

* [[IOBP-2276](https://pagopa.atlassian.net/browse/IOBP-2276)] Handle AAR success redirect with empty wallet ([#7657](https://github.com/pagopa/io-app/issues/7657)) ([b200203](https://github.com/pagopa/io-app/commit/b200203a2e6def3d9bba2cd2e9045a77149da054))
* [[IOBP-2277](https://pagopa.atlassian.net/browse/IOBP-2277)] PDF QR code recognition failure for AAR scan ([#7661](https://github.com/pagopa/io-app/issues/7661)) ([ebf86b2](https://github.com/pagopa/io-app/commit/ebf86b273cdd44dc8d6dca1d894a07c750a0dab3))


### Chores

* [[IOPLT-1362](https://pagopa.atlassian.net/browse/IOPLT-1362)] Upgrade patch on react-native-webview on newArch compatibility ([#7483](https://github.com/pagopa/io-app/issues/7483)) ([65fb9a0](https://github.com/pagopa/io-app/commit/65fb9a0be4f6491d23bfd68f91e3761c0e74cdfd))

## [3.21.0-rc.4](https://github.com/pagopa/io-app/compare/3.21.0-rc.3...3.21.0-rc.4) (2025-12-01)


### Features

* **IT Wallet:** [[SIW-3331](https://pagopa.atlassian.net/browse/SIW-3331)] Logical review of the Qualtrics survey bottom sheet for eID non-renewal ([#7604](https://github.com/pagopa/io-app/issues/7604)) ([632916e](https://github.com/pagopa/io-app/commit/632916e40ce4b90409b8b258f2019ae499186e8e))


### Bug Fixes

* [[IOCOM-2835](https://pagopa.atlassian.net/browse/IOCOM-2835)] Proper value for `x-pagopa-pn-io-src` header ([#7664](https://github.com/pagopa/io-app/issues/7664)) ([568390d](https://github.com/pagopa/io-app/commit/568390d66628d403a9edb332148f078aa33023c2))

## [3.21.0-rc.3](https://github.com/pagopa/io-app/compare/3.21.0-rc.2...3.21.0-rc.3) (2025-11-28)


### Features

* **IT Wallet:** [[SIW-3190](https://pagopa.atlassian.net/browse/SIW-3190)] Display credential introduction screen with catalogue information ([#7655](https://github.com/pagopa/io-app/issues/7655)) ([f60c666](https://github.com/pagopa/io-app/commit/f60c66637db2380c2289cab9be9a21c4cc2e3f05))
* [[IOCOM-2751](https://pagopa.atlassian.net/browse/IOCOM-2751)] - AAR phase 3 - Add CIE reading screen ([#7630](https://github.com/pagopa/io-app/issues/7630)) ([502d599](https://github.com/pagopa/io-app/commit/502d599df94246d0f12b6e1109c3460ad04bd295))


### Bug Fixes

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Fix android crash on portrait attribute ([#7660](https://github.com/pagopa/io-app/issues/7660)) ([d1270c1](https://github.com/pagopa/io-app/commit/d1270c1feaed6ced1ea1bf421cca6276606bfa7f))

## [3.21.0-rc.2](https://github.com/pagopa/io-app/compare/3.21.0-rc.1...3.21.0-rc.2) (2025-11-27)


### Chores

* [[IOAPPX-509](https://pagopa.atlassian.net/browse/IOAPPX-509)] Rename ItaliaApp to IO in native projects ([#7582](https://github.com/pagopa/io-app/issues/7582)) ([dfee4c6](https://github.com/pagopa/io-app/commit/dfee4c6ff6829a1ce545515f17e3300e14cab69f))
* [[IOBP-2291](https://pagopa.atlassian.net/browse/IOBP-2291)] add CDC_CARD_ERROR mixpanel event ([#7650](https://github.com/pagopa/io-app/issues/7650)) ([edd14f3](https://github.com/pagopa/io-app/commit/edd14f37f0626c407e5a0d4e1e23a216348267f5))
* [[IOPLT-1444](https://pagopa.atlassian.net/browse/IOPLT-1444)] Remove `BaseHeader` after `BarcodeScanBaseScreenComponent` refactor ([#7648](https://github.com/pagopa/io-app/issues/7648)) ([fc67f6d](https://github.com/pagopa/io-app/commit/fc67f6d03038c81c0036007614dc785afb2bf58f))
* [[IOPLT-1445](https://pagopa.atlassian.net/browse/IOPLT-1445)] Remove `InfoScreenComponent` ([#7651](https://github.com/pagopa/io-app/issues/7651)) ([0dbcd0b](https://github.com/pagopa/io-app/commit/0dbcd0b6a83591086f87d295a2107038540d8c30))
* [[IOPLT-1449](https://pagopa.atlassian.net/browse/IOPLT-1449)] Remove legacy `Button…` components from the DS ([#7653](https://github.com/pagopa/io-app/issues/7653)) ([d79ee47](https://github.com/pagopa/io-app/commit/d79ee47d70c0591082dd219f31de933ee1e526aa))
* [[IOPLT-1450](https://pagopa.atlassian.net/browse/IOPLT-1450)] Remove legacy components that are no longer referenced ([#7656](https://github.com/pagopa/io-app/issues/7656)) ([547d675](https://github.com/pagopa/io-app/commit/547d6750d69b31e5de695f0932f9ce0d08864844))

### [3.20.1-rc.0](https://github.com/pagopa/io-app/compare/3.20.0-rc.6...3.20.1-rc.0) (2025-11-27)


### Chores

* **release:** 3.21.0-rc.1 ([89572fb](https://github.com/pagopa/io-app/commit/89572fbc0c0e2e8fe7e552d7b3f21e1e5c68dc71))


### Bug Fixes

* [[IOBP-2271](https://pagopa.atlassian.net/browse/IOBP-2271)] Adjust `PAYMENT_NOTICE_SUMMARY` text visualization  ([#7641](https://github.com/pagopa/io-app/issues/7641)) ([d113964](https://github.com/pagopa/io-app/commit/d113964f5edabcb4cee87271ab3a86f54e5ba5d6))


### Chores

* [[IOPID-3343](https://pagopa.atlassian.net/browse/IOPID-3343)] add MP tracking on Active Session Login Flow ([#7638](https://github.com/pagopa/io-app/issues/7638)) ([a9a2afa](https://github.com/pagopa/io-app/commit/a9a2afa15b4e9cf6b34482bfb8f5f4cfd5882446)), closes [/github.com/pagopa/io-app/pull/5750/files#diff-89c251a9a9539e3470c6001c13917f0881272bfa692f61bdc4a6f191b0435fa3](https://github.com/pagopa//github.com/pagopa/io-app/pull/5750/files/issues/diff-89c251a9a9539e3470c6001c13917f0881272bfa692f61bdc4a6f191b0435fa3)
* [[IOPLT-1439](https://pagopa.atlassian.net/browse/IOPLT-1439)] Remove `BaseScreenComponent` and move contextual help elsewhere ([#7642](https://github.com/pagopa/io-app/issues/7642)) ([e65b533](https://github.com/pagopa/io-app/commit/e65b533d541010e3129ad9fff840ad7b6c8f5f6e))

## [3.21.0-rc.0](https://github.com/pagopa/io-app/compare/3.20.0-rc.6...3.21.0-rc.0) (2025-11-25)


### Features

* [[IOCOM-2799](https://pagopa.atlassian.net/browse/IOCOM-2799)] Scan section reachable from Universal/App ad Deep Links ([#7640](https://github.com/pagopa/io-app/issues/7640)) ([266ff23](https://github.com/pagopa/io-app/commit/266ff2348441f4aecca5ba44b9889f7f54bc4d8e))
* **IT-Wallet:** [[SIW-3307](https://pagopa.atlassian.net/browse/SIW-3307)] Add gradient border to ITW skeumorphic cards ([#7627](https://github.com/pagopa/io-app/issues/7627)) ([73c7dd1](https://github.com/pagopa/io-app/commit/73c7dd16e4090fe4540d4a6a7f7e5ea78782431e)), closes [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R1-R197](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R1-R197) [/#diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eR1-R76](https://github.com/pagopa///issues/diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eR1-R76) [/#diff-6acca6501586f066b4889fab5d014c988da148e3c5bab4ef55f95b6b136ef0fdR1-R112](https://github.com/pagopa///issues/diff-6acca6501586f066b4889fab5d014c988da148e3c5bab4ef55f95b6b136ef0fdR1-R112) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L1-R8](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L1-R8) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R19](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R19) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R28-R31](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R28-R31) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L37-R55](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L37-R55) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L58-R72](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L58-R72) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L75-R84](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L75-R84) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R135-R164](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R135-R164) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R176-R215](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R176-R215) [/#diff-9861de47b0897ce21198e29294c1dbbde64c57d20de114c24a86c46920378dfeL25-R25](https://github.com/pagopa///issues/diff-9861de47b0897ce21198e29294c1dbbde64c57d20de114c24a86c46920378dfeL25-R25) [/#diff-9861de47b0897ce21198e29294c1dbbde64c57d20de114c24a86c46920378dfeL58-L68](https://github.com/pagopa///issues/diff-9861de47b0897ce21198e29294c1dbbde64c57d20de114c24a86c46920378dfeL58-L68) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R225-R240](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30R225-R240) [/#diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L174-L182](https://github.com/pagopa///issues/diff-88180eed408e6cc296ee0b44eae7921ef46b06d1ef8619d5cc398dc11699ba30L174-L182) [/#diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcR3-L17](https://github.com/pagopa///issues/diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcR3-L17) [/#diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL63-R63](https://github.com/pagopa///issues/diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL63-R63) [/#diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL81](https://github.com/pagopa///issues/diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL81) [/#diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL112-R111](https://github.com/pagopa///issues/diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL112-R111)
* [[IOBP-1833](https://pagopa.atlassian.net/browse/IOBP-1833)] Cdc Phase 2 mixpanel events ([#7637](https://github.com/pagopa/io-app/issues/7637)) ([9faa16c](https://github.com/pagopa/io-app/commit/9faa16c599febc3eb8be80a4e350f661f6da0f37))
* **IT Wallet:** [[SIW-3038](https://pagopa.atlassian.net/browse/SIW-3038)] Mixpanel Event for failed reissuing ([#7578](https://github.com/pagopa/io-app/issues/7578)) ([fe3b97e](https://github.com/pagopa/io-app/commit/fe3b97e72f4b789a0c481e0d64f74fa5efb0e4ac))
* **IT Wallet:** [[SIW-3274](https://pagopa.atlassian.net/browse/SIW-3274)] Fetch digital credentials catalogue on app startup ([#7607](https://github.com/pagopa/io-app/issues/7607)) ([635f950](https://github.com/pagopa/io-app/commit/635f9503f9abf83fc596e72cd304459ae8898996))
* **IT-Wallet:** [[SIW-3309](https://pagopa.atlassian.net/browse/SIW-3309)] New IT-Wallet ID status component and wallet UI ([#7611](https://github.com/pagopa/io-app/issues/7611)) ([d772429](https://github.com/pagopa/io-app/commit/d7724292445fcc42e0801cc4199334e32a2168d1)), closes [/#diff-cb8c140b2832a75f4e9ddd60b70a729970788fc390c2af7ba17b382072dc7fccL1-L119](https://github.com/pagopa///issues/diff-cb8c140b2832a75f4e9ddd60b70a729970788fc390c2af7ba17b382072dc7fccL1-L119) [/#diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446R1-R147](https://github.com/pagopa///issues/diff-9d9c7934d2c0776ab2077cf9d5fb915b6db157d27fb7ae31ed8f04f488345446R1-R147) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L1-R4](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L1-R4) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L18](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L18) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L27-R31](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L27-R31) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R46](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R46) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R55](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8R55) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L78-R90](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L78-R90) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L111-L117](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L111-L117) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L136](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L136) [/#diff-cd61cba7421b0ba1d30bd96cec22ca69214ec768bd98591ea59d2894b9a450bfL1-L41](https://github.com/pagopa///issues/diff-cd61cba7421b0ba1d30bd96cec22ca69214ec768bd98591ea59d2894b9a450bfL1-L41) [/#diff-02004125d3165595dfdc74a9fc2707e2d5719f2f7eec6d0b9e1a95c9b7ac00e7R1-R35](https://github.com/pagopa///issues/diff-02004125d3165595dfdc74a9fc2707e2d5719f2f7eec6d0b9e1a95c9b7ac00e7R1-R35) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R27](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R27) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R77-R96](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R77-R96) [/#diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R264](https://github.com/pagopa///issues/diff-53e50b06dfc9cf3f11d9524d87232924cbe0e2cc7826cfe15286eb30e325b9b6R264) [/#diff-81846c7ffd845f6169dfc0a790cb8535c7270031a2f0911001c8f0aeb3653c95L1-L11](https://github.com/pagopa///issues/diff-81846c7ffd845f6169dfc0a790cb8535c7270031a2f0911001c8f0aeb3653c95L1-L11) [/#diff-81846c7ffd845f6169dfc0a790cb8535c7270031a2f0911001c8f0aeb3653c95L29-L40](https://github.com/pagopa///issues/diff-81846c7ffd845f6169dfc0a790cb8535c7270031a2f0911001c8f0aeb3653c95L29-L40) [/#diff-9f47c20030c414f92d3449d51080605b00b2a1735592cb8fb53a59a8f187a3daR25](https://github.com/pagopa///issues/diff-9f47c20030c414f92d3449d51080605b00b2a1735592cb8fb53a59a8f187a3daR25) [/#diff-9f47c20030c414f92d3449d51080605b00b2a1735592cb8fb53a59a8f187a3daL46](https://github.com/pagopa///issues/diff-9f47c20030c414f92d3449d51080605b00b2a1735592cb8fb53a59a8f187a3daL46) [/#diff-8b119f46d9ba3020d51fa9db9f6518e608d4e4b9979d9c0cd335cc9773480573R2-L8](https://github.com/pagopa///issues/diff-8b119f46d9ba3020d51fa9db9f6518e608d4e4b9979d9c0cd335cc9773480573R2-L8) [/#diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL1-R9](https://github.com/pagopa///issues/diff-a6fd3f891898d6e0db07370497821b05db202cb5005c8739d98267257a894effL1-R9)
* **IT-Wallet:** [[SIW-3385](https://pagopa.atlassian.net/browse/SIW-3385)] Add IT-Wallet theme and branded components ([#7619](https://github.com/pagopa/io-app/issues/7619)) ([a8aa0ce](https://github.com/pagopa/io-app/commit/a8aa0ce4efee18fc8d47d09f3e3207371538ce48)), closes [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R1-R197](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R1-R197) [/#diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eR1-R76](https://github.com/pagopa///issues/diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eR1-R76) [/#diff-6acca6501586f066b4889fab5d014c988da148e3c5bab4ef55f95b6b136ef0fdR1-R114](https://github.com/pagopa///issues/diff-6acca6501586f066b4889fab5d014c988da148e3c5bab4ef55f95b6b136ef0fdR1-R114) [/#diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcR3-L17](https://github.com/pagopa///issues/diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcR3-L17) [/#diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL63-R63](https://github.com/pagopa///issues/diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL63-R63) [/#diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL81](https://github.com/pagopa///issues/diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL81) [/#diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL112-R111](https://github.com/pagopa///issues/diff-1c093b8e7a42427a7276ac0ffb689b37df41b4b8e180aea876db60e7530995bcL112-R111) [/#diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R1-R197](https://github.com/pagopa///issues/diff-0bec5ab327bc2e0ea1024f9c5229299eeb97007aa70e7f5131fd3545a2e7ecf9R1-R197) [/#diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eR1-R76](https://github.com/pagopa///issues/diff-4eb5369f03ae44d5dba8ee8a27c0ed784d6b247318553387cac31ad2e04c598eR1-R76) [/#diff-6acca6501586f066b4889fab5d014c988da148e3c5bab4ef55f95b6b136ef0fdR1-R114](https://github.com/pagopa///issues/diff-6acca6501586f066b4889fab5d014c988da148e3c5bab4ef55f95b6b136ef0fdR1-R114)


### Bug Fixes

* **IT Wallet:** [[SIW-3370](https://pagopa.atlassian.net/browse/SIW-3370)]  Invert alert buttons order on Android ([#7635](https://github.com/pagopa/io-app/issues/7635)) ([6818ff8](https://github.com/pagopa/io-app/commit/6818ff89df87dd213575828a4f8dd643d0cb5854))
* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] Drift on `package.json` ([#7634](https://github.com/pagopa/io-app/issues/7634)) ([0c2bbf8](https://github.com/pagopa/io-app/commit/0c2bbf8f6463b2bf03e91ac78a602c1c8536e9f1))
* [[IOBP-2219](https://pagopa.atlassian.net/browse/IOBP-2219)] IDPay zendesk macro category mapping ([#7632](https://github.com/pagopa/io-app/issues/7632)) ([b8807a0](https://github.com/pagopa/io-app/commit/b8807a0024bb02cab4b7e2ca813c5dac6b81bcc2))


### Chores

* **IT-Wallet:** [[SIW-3373](https://pagopa.atlassian.net/browse/SIW-3373)] Update IT-Wallet ID screen ([#7617](https://github.com/pagopa/io-app/issues/7617)) ([5235ecb](https://github.com/pagopa/io-app/commit/5235ecba966fe465491094341729950061e652d5))
* **IT-Wallet:** [[SIW-3397](https://pagopa.atlassian.net/browse/SIW-3397)] Remove `ItwFeedbackBanner` ([#7624](https://github.com/pagopa/io-app/issues/7624)) ([11e32d5](https://github.com/pagopa/io-app/commit/11e32d5a336502df4148058824e9fc017417c462)), closes [/#diff-a981125be668751720160f138de723b60c3ebd45c6315bf090b8f4ea2eb91d00L1-L45](https://github.com/pagopa///issues/diff-a981125be668751720160f138de723b60c3ebd45c6315bf090b8f4ea2eb91d00L1-L45) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L17](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L17) [/#diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L134](https://github.com/pagopa///issues/diff-742b71a09c82a9d8bdb5c0828a266349c3a8a79335dc67619038b887dc9c49b8L134) [/#diff-c28c9e967ccebc97ed95ea5a69e9f11542b5b600e9de3fd42f70d1e294be7355L4-L7](https://github.com/pagopa///issues/diff-c28c9e967ccebc97ed95ea5a69e9f11542b5b600e9de3fd42f70d1e294be7355L4-L7) [/#diff-c28c9e967ccebc97ed95ea5a69e9f11542b5b600e9de3fd42f70d1e294be7355L53](https://github.com/pagopa///issues/diff-c28c9e967ccebc97ed95ea5a69e9f11542b5b600e9de3fd42f70d1e294be7355L53) [/#diff-6ab25d6460479380e78f47cbaf153b808602bf15238708a7f54efbdc29c78565L6](https://github.com/pagopa///issues/diff-6ab25d6460479380e78f47cbaf153b808602bf15238708a7f54efbdc29c78565L6) [/#diff-6ab25d6460479380e78f47cbaf153b808602bf15238708a7f54efbdc29c78565L22-L23](https://github.com/pagopa///issues/diff-6ab25d6460479380e78f47cbaf153b808602bf15238708a7f54efbdc29c78565L22-L23) [/#diff-6ab25d6460479380e78f47cbaf153b808602bf15238708a7f54efbdc29c78565L57-L63](https://github.com/pagopa///issues/diff-6ab25d6460479380e78f47cbaf153b808602bf15238708a7f54efbdc29c78565L57-L63) [/#diff-1e875e753be39c8e33ef37e2069cbb7582c15e36959bfc4d8bef4c9c35c26a24L16-R19](https://github.com/pagopa///issues/diff-1e875e753be39c8e33ef37e2069cbb7582c15e36959bfc4d8bef4c9c35c26a24L16-R19) [/#diff-1e875e753be39c8e33ef37e2069cbb7582c15e36959bfc4d8bef4c9c35c26a24L50-L66](https://github.com/pagopa///issues/diff-1e875e753be39c8e33ef37e2069cbb7582c15e36959bfc4d8bef4c9c35c26a24L50-L66) [/#diff-853eab2b93df2a72379d87a3a0ab61ce9242c08e8ee06e8b237280fc44b20777L4](https://github.com/pagopa///issues/diff-853eab2b93df2a72379d87a3a0ab61ce9242c08e8ee06e8b237280fc44b20777L4) [/#diff-853eab2b93df2a72379d87a3a0ab61ce9242c08e8ee06e8b237280fc44b20777L51-L96](https://github.com/pagopa///issues/diff-853eab2b93df2a72379d87a3a0ab61ce9242c08e8ee06e8b237280fc44b20777L51-L96) [/#diff-ce37c020e59b8045140ffc8705971e41035a6deb452f538bda25d6b2aeb8b1abL1-L49](https://github.com/pagopa///issues/diff-ce37c020e59b8045140ffc8705971e41035a6deb452f538bda25d6b2aeb8b1abL1-L49) [/#diff-663295f407e5689247d67953183e883be548e1623843cf5b750e37c6fa951b7fL6](https://github.com/pagopa///issues/diff-663295f407e5689247d67953183e883be548e1623843cf5b750e37c6fa951b7fL6) [/#diff-663295f407e5689247d67953183e883be548e1623843cf5b750e37c6fa951b7fL29-L43](https://github.com/pagopa///issues/diff-663295f407e5689247d67953183e883be548e1623843cf5b750e37c6fa951b7fL29-L43) [/#diff-663295f407e5689247d67953183e883be548e1623843cf5b750e37c6fa951b7fL99](https://github.com/pagopa///issues/diff-663295f407e5689247d67953183e883be548e1623843cf5b750e37c6fa951b7fL99) [/#diff-663295f407e5689247d67953183e883be548e1623843cf5b750e37c6fa951b7fL147](https://github.com/pagopa///issues/diff-663295f407e5689247d67953183e883be548e1623843cf5b750e37c6fa951b7fL147) [/#diff-ae2d53190f1cd2014864fb63764b1108e3abc41a4e9b42682764c92f85fd0536L269-L277](https://github.com/pagopa///issues/diff-ae2d53190f1cd2014864fb63764b1108e3abc41a4e9b42682764c92f85fd0536L269-L277) [/#diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fL54-R54](https://github.com/pagopa///issues/diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fL54-R54) [/#diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fL103-R107](https://github.com/pagopa///issues/diff-d839c86d817ed7ffc3200f18c2b67a83227bb79e369d5f0c3238bce37acbc33fL103-R107)
* [[IOPAE-2275](https://pagopa.atlassian.net/browse/IOPAE-2275)] Add error banner to the national institutions list ([#7631](https://github.com/pagopa/io-app/issues/7631)) ([04968d3](https://github.com/pagopa/io-app/commit/04968d388315f8da8dc20d27bc5fd4aa1aca8ac8))
* [[IOPLT-1280](https://pagopa.atlassian.net/browse/IOPLT-1280)] Enable title transition in the `ForceScrollDownView` component ([#7339](https://github.com/pagopa/io-app/issues/7339)) ([27a945e](https://github.com/pagopa/io-app/commit/27a945efa2184255bdd630c75c8208f52209f031))
* [[IOPLT-1355](https://pagopa.atlassian.net/browse/IOPLT-1355)] Add dark mode variants to `AnimatedPictogram` component (except `waiting`) ([#7446](https://github.com/pagopa/io-app/issues/7446)) ([e0d9e26](https://github.com/pagopa/io-app/commit/e0d9e26d2d970fa5017fb67252333620dfd62a11))
* [[IOPLT-1413](https://pagopa.atlassian.net/browse/IOPLT-1413)] Add scroll-linked ITWallet brand exploration ([#7615](https://github.com/pagopa/io-app/issues/7615)) ([15a1191](https://github.com/pagopa/io-app/commit/15a11919ca07e2e84cff9d9c3aae0d354363c2fd))

## [3.20.0-rc.6](https://github.com/pagopa/io-app/compare/3.20.0-rc.5...3.20.0-rc.6) (2025-11-19)


### Features

* [[IOCOM-2637](https://pagopa.atlassian.net/browse/IOCOM-2637)] SEND AAR double scan handling ([#7621](https://github.com/pagopa/io-app/issues/7621)) ([191bba8](https://github.com/pagopa/io-app/commit/191bba8588f0b5473b4f7c1a62ad0278b1672d6c))


### Bug Fixes

* **IT-Wallet:** [[SIW-3373](https://pagopa.atlassian.net/browse/SIW-3373)] Fix copy for ITW_LANDING_SCEEN_EID_REISSUANCE secondary action ([#7629](https://github.com/pagopa/io-app/issues/7629)) ([786869d](https://github.com/pagopa/io-app/commit/786869d026397e695e385546273056e3f1138f89))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Forced portrait mode for Android devices ([#7628](https://github.com/pagopa/io-app/issues/7628)) ([47c5b0b](https://github.com/pagopa/io-app/commit/47c5b0bbeb0e07c5fac4d71b49eacf98726643b1))


### Chores

* **IT Wallet:** [[SIW-3223](https://pagopa.atlassian.net/browse/SIW-3223)] eID reissuance tracking ([#7572](https://github.com/pagopa/io-app/issues/7572)) ([152ed3c](https://github.com/pagopa/io-app/commit/152ed3c7b64d639b4e28e1e13c40ff141064ac14))

## [3.20.0-rc.5](https://github.com/pagopa/io-app/compare/3.20.0-rc.4...3.20.0-rc.5) (2025-11-18)


### Bug Fixes

* [[IOBP-2214](https://pagopa.atlassian.net/browse/IOBP-2214)] trigger the mixpanel event of the email notification banner only if banner shows ([#7622](https://github.com/pagopa/io-app/issues/7622)) ([685e70e](https://github.com/pagopa/io-app/commit/685e70e6c681d2856111726135522a29ef1ef5bd))
* [[IOCOM-2742](https://pagopa.atlassian.net/browse/IOCOM-2742)] SEND message details screen rerender fix ([#7616](https://github.com/pagopa/io-app/issues/7616)) ([c88a101](https://github.com/pagopa/io-app/commit/c88a101939bb16ecab8453a1a95251db1c19556c))
* [[IOPID-3545](https://pagopa.atlassian.net/browse/IOPID-3545)] prop API_failure value on INGRESS_TIMEOUT MP event ([#7596](https://github.com/pagopa/io-app/issues/7596)) ([4b7f07b](https://github.com/pagopa/io-app/commit/4b7f07b22064570cf3aef306a1311e9ba19266f2)), closes [/#diff-ee7fa7f346a829c2b08a3ce8c57fd11e11db7fd8a825a433e1961c2d9fb8c09aR19-R28](https://github.com/pagopa///issues/diff-ee7fa7f346a829c2b08a3ce8c57fd11e11db7fd8a825a433e1961c2d9fb8c09aR19-R28) [/#diff-ee7fa7f346a829c2b08a3ce8c57fd11e11db7fd8a825a433e1961c2d9fb8c09aR53-R63](https://github.com/pagopa///issues/diff-ee7fa7f346a829c2b08a3ce8c57fd11e11db7fd8a825a433e1961c2d9fb8c09aR53-R63) [/#diff-b37c3f40edc67dfbe134740f3035bde912a09c567e73eb221126aa181ca6a0c8R8-R10](https://github.com/pagopa///issues/diff-b37c3f40edc67dfbe134740f3035bde912a09c567e73eb221126aa181ca6a0c8R8-R10) [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dR254](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dR254) [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL262-R271](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL262-R271) [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL273-R283](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL273-R283) [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dR40](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dR40) [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL50-R52](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL50-R52) [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL60-R63](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL60-R63) [/#diff-3aab4d15fac93b64b8ae782034d73fda509abd90d40b5f348dc21e1e0e80c0edR1-R48](https://github.com/pagopa///issues/diff-3aab4d15fac93b64b8ae782034d73fda509abd90d40b5f348dc21e1e0e80c0edR1-R48) [/#diff-9762e532f3f7c076a709f261d78c8d81ce3f5d643302c5e9332fbc0e6fe47fccR1-R36](https://github.com/pagopa///issues/diff-9762e532f3f7c076a709f261d78c8d81ce3f5d643302c5e9332fbc0e6fe47fccR1-R36)

## [3.20.0-rc.4](https://github.com/pagopa/io-app/compare/3.20.0-rc.3...3.20.0-rc.4) (2025-11-17)


### Features

* **IT Wallet:** [[SIW-3311](https://pagopa.atlassian.net/browse/SIW-3311)] New details screen for IT-Wallet credentials ([#7579](https://github.com/pagopa/io-app/issues/7579)) ([4b5246a](https://github.com/pagopa/io-app/commit/4b5246a7235e4955636e5f19f50a2c88f35e7217))


### Chores

* [[IOPAE-2259](https://pagopa.atlassian.net/browse/IOPAE-2259)]: Add error banner to `FeaturedInstitutionList` ([#7614](https://github.com/pagopa/io-app/issues/7614)) ([200c5c6](https://github.com/pagopa/io-app/commit/200c5c610a196b2f671f65982afed1b5e9d4e7f3))
* [[IOPID-3323](https://pagopa.atlassian.net/browse/IOPID-3323)]: create active session login engagement flow ([#7573](https://github.com/pagopa/io-app/issues/7573)) ([958c161](https://github.com/pagopa/io-app/commit/958c161a6e0ef621dc61ff8fda69d3d59ed33469)), closes [/#diff-e338df20c965d36ec0d28a804a44786c0db3c66db989223fbca2f61925af1665R1-R115](https://github.com/pagopa///issues/diff-e338df20c965d36ec0d28a804a44786c0db3c66db989223fbca2f61925af1665R1-R115) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R5-R15](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R5-R15) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R52-R58](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R52-R58) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L54-R68](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L54-R68) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L10-R20](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L10-R20) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89R82-R91](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89R82-R91) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89R115-R124](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89R115-R124) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89R133-R150](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89R133-R150) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R6566-R6572](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R6566-R6572) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L853-R854](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L853-R854) [/#diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7R6342-R6348](https://github.com/pagopa///issues/diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7R6342-R6348) [/#diff-c0c5efe87736eabd4da8d2579e538c94bc6e7a2ec4d23d23dc0f14fed9f1609fL456-R456](https://github.com/pagopa///issues/diff-c0c5efe87736eabd4da8d2579e538c94bc6e7a2ec4d23d23dc0f14fed9f1609fL456-R456) [/#diff-c0c5efe87736eabd4da8d2579e538c94bc6e7a2ec4d23d23dc0f14fed9f1609fL487-R487](https://github.com/pagopa///issues/diff-c0c5efe87736eabd4da8d2579e538c94bc6e7a2ec4d23d23dc0f14fed9f1609fL487-R487) [/#diff-e4aea833d7c766e6833def9e1765dd74ca3be46eb4169d02aacbb2712669b717R2-L7](https://github.com/pagopa///issues/diff-e4aea833d7c766e6833def9e1765dd74ca3be46eb4169d02aacbb2712669b717R2-L7) [/#diff-e4aea833d7c766e6833def9e1765dd74ca3be46eb4169d02aacbb2712669b717L77-R81](https://github.com/pagopa///issues/diff-e4aea833d7c766e6833def9e1765dd74ca3be46eb4169d02aacbb2712669b717L77-R81) [/#diff-e4aea833d7c766e6833def9e1765dd74ca3be46eb4169d02aacbb2712669b717R144-R181](https://github.com/pagopa///issues/diff-e4aea833d7c766e6833def9e1765dd74ca3be46eb4169d02aacbb2712669b717R144-R181) [/#diff-bae33a6294a62ec0b93f1ca45893e43ed2e45b3671c5e22019dfa572edd6c915R1-R19](https://github.com/pagopa///issues/diff-bae33a6294a62ec0b93f1ca45893e43ed2e45b3671c5e22019dfa572edd6c915R1-R19) [/#diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L22](https://github.com/pagopa///issues/diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L22) [/#diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L33-R35](https://github.com/pagopa///issues/diff-bc38dde8cc9e718e066c3ddad6056ceaa78f8e590dc8b9505ef3c213d9dd1cc7L33-R35) [/#diff-0c058287772cc12261d6e96149712d0798a5c96133aaf882851adc6f8bd6e1f0L50-R57](https://github.com/pagopa///issues/diff-0c058287772cc12261d6e96149712d0798a5c96133aaf882851adc6f8bd6e1f0L50-R57)

## [3.20.0-rc.3](https://github.com/pagopa/io-app/compare/3.20.0-rc.2...3.20.0-rc.3) (2025-11-14)


### Features

* **AAR:** [[IOCOM-2744](https://pagopa.atlassian.net/browse/IOCOM-2744)] Add phase 3 states ([#7613](https://github.com/pagopa/io-app/issues/7613)) ([18d3a97](https://github.com/pagopa/io-app/commit/18d3a9700e7f3224de26f0139c90de30ac600386))

## [3.20.0-rc.2](https://github.com/pagopa/io-app/compare/3.20.0-rc.1...3.20.0-rc.2) (2025-11-13)


### Features

* [[IOBP-1776](https://pagopa.atlassian.net/browse/IOBP-1776)] add cdc wallet card components, saga and scaffolding implementation ([#7606](https://github.com/pagopa/io-app/issues/7606)) ([39faa3c](https://github.com/pagopa/io-app/commit/39faa3cfd297d3b3ab2bd36865ee11bfc88b04c2))
* **IT Wallet:** [[SIW-3308](https://pagopa.atlassian.net/browse/SIW-3308)] New IT-Wallet discovery screen ([#7576](https://github.com/pagopa/io-app/issues/7576)) ([b3f6e1c](https://github.com/pagopa/io-app/commit/b3f6e1c097b80d7916cf371fa6c07dadb817a1f1))


### Bug Fixes

* [[IOBP-2175](https://pagopa.atlassian.net/browse/IOBP-2175)] Hide static code button for expired voucher ([#7605](https://github.com/pagopa/io-app/issues/7605)) ([a664ad3](https://github.com/pagopa/io-app/commit/a664ad385c72c02658ec7079a9a68fceffcfa3fd))
* [[IOCOM-2741](https://pagopa.atlassian.net/browse/IOCOM-2741)] SEND payment logic cancellation fix ([#7610](https://github.com/pagopa/io-app/issues/7610)) ([2c67da8](https://github.com/pagopa/io-app/commit/2c67da873c62cab6680d56fa585d8de62adca711))
* [[IOPID-0000](https://pagopa.atlassian.net/browse/IOPID-0000)] apply fix on saml request decode ([#7397](https://github.com/pagopa/io-app/issues/7397)) ([cc9fd1d](https://github.com/pagopa/io-app/commit/cc9fd1d53d6b8875d9fdb2a005f2461912c65fbd))


### Chores

* [[IOAPPX-510](https://pagopa.atlassian.net/browse/IOAPPX-510)] Update import in the app review module on iOS ([#7609](https://github.com/pagopa/io-app/issues/7609)) ([ce1b983](https://github.com/pagopa/io-app/commit/ce1b9834c29c6351b93f0495828eb4100c5240b2))
* [[IOPLT-1419](https://pagopa.atlassian.net/browse/IOPLT-1419)] Enable automatic signing on XCode project settings ([#7612](https://github.com/pagopa/io-app/issues/7612)) ([8d73402](https://github.com/pagopa/io-app/commit/8d73402fc21a3d628d59429367d3ca2431d98e9e))

## [3.20.0-rc.1](https://github.com/pagopa/io-app/compare/3.20.0-rc.0...3.20.0-rc.1) (2025-11-12)


### Features

* [[IOCOM-2740](https://pagopa.atlassian.net/browse/IOCOM-2740)] Split useEffect in SEND's `MessageDetailsScreen` ([#7602](https://github.com/pagopa/io-app/issues/7602)) ([d076150](https://github.com/pagopa/io-app/commit/d07615009d5375be9971e0f9d399ed1682191d72))


### Chores

* [[IOPID-3436](https://pagopa.atlassian.net/browse/IOPID-3436)] Add all `NIS+MRTD` playgrounds ([#7586](https://github.com/pagopa/io-app/issues/7586)) ([802cfe9](https://github.com/pagopa/io-app/commit/802cfe93a332e3fbc9281e6ddf90d58733db6800)), closes [/#diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L37-R42](https://github.com/pagopa///issues/diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L37-R42) [/#diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L202-R228](https://github.com/pagopa///issues/diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L202-R228) [/#diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594L6-R8](https://github.com/pagopa///issues/diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594L6-R8) [/#diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R43-R48](https://github.com/pagopa///issues/diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R43-R48) [/#diff-266f5a0d436e918b4c6a8ce655ece9527fb76226fbfb44f7f2d16bf1069b269aR39-R45](https://github.com/pagopa///issues/diff-266f5a0d436e918b4c6a8ce655ece9527fb76226fbfb44f7f2d16bf1069b269aR39-R45) [/#diff-81ef462cda25a3a8dfe25e93e331da783c5e0212d16ce65217975933fa5aeea2R1-R109](https://github.com/pagopa///issues/diff-81ef462cda25a3a8dfe25e93e331da783c5e0212d16ce65217975933fa5aeea2R1-R109) [/#diff-3cbe9ab9a2ab9e89c6b737e8e89c568728ee48f7d5613d750a69d40c4a9cff9cR90-R112](https://github.com/pagopa///issues/diff-3cbe9ab9a2ab9e89c6b737e8e89c568728ee48f7d5613d750a69d40c4a9cff9cR90-R112) [/#diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594L6-R8](https://github.com/pagopa///issues/diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594L6-R8) [/#diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R43-R48](https://github.com/pagopa///issues/diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R43-R48) [/#diff-2febdd8638c4c3028e85d71154d9c216692e7928d283bafa94b56f4aa7539fafL14-R27](https://github.com/pagopa///issues/diff-2febdd8638c4c3028e85d71154d9c216692e7928d283bafa94b56f4aa7539fafL14-R27) [/#diff-81ef462cda25a3a8dfe25e93e331da783c5e0212d16ce65217975933fa5aeea2R1-R109](https://github.com/pagopa///issues/diff-81ef462cda25a3a8dfe25e93e331da783c5e0212d16ce65217975933fa5aeea2R1-R109) [/#diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L37-R42](https://github.com/pagopa///issues/diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L37-R42) [/#diff-b21c65584dff5f5583ed8cbb285807e77169fa5606743655e0b839757c98a7f2L18-R26](https://github.com/pagopa///issues/diff-b21c65584dff5f5583ed8cbb285807e77169fa5606743655e0b839757c98a7f2L18-R26) [/#diff-3cbe9ab9a2ab9e89c6b737e8e89c568728ee48f7d5613d750a69d40c4a9cff9cL81-R81](https://github.com/pagopa///issues/diff-3cbe9ab9a2ab9e89c6b737e8e89c568728ee48f7d5613d750a69d40c4a9cff9cL81-R81) [/#diff-b21c65584dff5f5583ed8cbb285807e77169fa5606743655e0b839757c98a7f2L37-R37](https://github.com/pagopa///issues/diff-b21c65584dff5f5583ed8cbb285807e77169fa5606743655e0b839757c98a7f2L37-R37) [/#diff-b21c65584dff5f5583ed8cbb285807e77169fa5606743655e0b839757c98a7f2L157-R142](https://github.com/pagopa///issues/diff-b21c65584dff5f5583ed8cbb285807e77169fa5606743655e0b839757c98a7f2L157-R142)

## [3.20.0-rc.0](https://github.com/pagopa/io-app/compare/3.19.0-rc.4...3.20.0-rc.0) (2025-11-12)


### Features

* **IT Wallet:** [[SIW-3044](https://pagopa.atlassian.net/browse/SIW-3044)] Add L2+ identification methods screen ([#7551](https://github.com/pagopa/io-app/issues/7551)) ([8a94ce8](https://github.com/pagopa/io-app/commit/8a94ce82be005223d3c03f3854dbe24ca91d3de6))
* [[IOCOM-2739](https://pagopa.atlassian.net/browse/IOCOM-2739)] AAR screen dependencies refactored to `userType` and `openingSource` ([#7595](https://github.com/pagopa/io-app/issues/7595)) ([cc2c025](https://github.com/pagopa/io-app/commit/cc2c025867c4509d8253119ebd65b49f100aacb9))


### Bug Fixes

* [[IOCOM-2447](https://pagopa.atlassian.net/browse/IOCOM-2447)] Remove ongoing payments from payment cache logic ([#7594](https://github.com/pagopa/io-app/issues/7594)) ([5353bb8](https://github.com/pagopa/io-app/commit/5353bb86e10e1e5ada08d1a558e790cc506a3c28))
* [[IOPID-3484](https://pagopa.atlassian.net/browse/IOPID-3484)] Restore watchMessagesSaga in startup to fix infinite loading bug ([#7608](https://github.com/pagopa/io-app/issues/7608)) ([9828c76](https://github.com/pagopa/io-app/commit/9828c766337d51e99dc01435bdfb6498a406b80d))
* [[IOPID-3489](https://pagopa.atlassian.net/browse/IOPID-3489),[IOPID-3528](https://pagopa.atlassian.net/browse/IOPID-3528)] apply fix to prevent infinite loading on message section ([#7529](https://github.com/pagopa/io-app/issues/7529)) ([348fcd0](https://github.com/pagopa/io-app/commit/348fcd05bcb1f76b02fc022aaba22dbbeefec649)), closes [/#diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R29-R39](https://github.com/pagopa///issues/diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R29-R39) [/#diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R79-R96](https://github.com/pagopa///issues/diff-4ad195ac5f2fabd964e8b68d3d5112bb4663fb4fc1a2b91c54b6db97fd4b6050R79-R96) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R45-R48](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4R45-R48) [/#diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L54-R59](https://github.com/pagopa///issues/diff-3e88b523210e1e3c08bb5777fa311c98236bdace78af79eb28a30474676548f4L54-R59) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L85-R86](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L85-R86) [/#diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L113-R115](https://github.com/pagopa///issues/diff-3605cbed9c1362dc0ecc2e45bfa89d74d2aa7a87e9ae0248d5994082a663aa89L113-R115) [/#diff-6e91c5854d55989a738b8ede99575aa5de407635ddb34575243a8db316e15925R173](https://github.com/pagopa///issues/diff-6e91c5854d55989a738b8ede99575aa5de407635ddb34575243a8db316e15925R173) [/#diff-64089fce63ca67bef9f2e1ca8f1d6dadcea9d0bc3740bb79856bff2e4751135eR39](https://github.com/pagopa///issues/diff-64089fce63ca67bef9f2e1ca8f1d6dadcea9d0bc3740bb79856bff2e4751135eR39) [/#diff-64089fce63ca67bef9f2e1ca8f1d6dadcea9d0bc3740bb79856bff2e4751135eR64-R70](https://github.com/pagopa///issues/diff-64089fce63ca67bef9f2e1ca8f1d6dadcea9d0bc3740bb79856bff2e4751135eR64-R70) [/#diff-64089fce63ca67bef9f2e1ca8f1d6dadcea9d0bc3740bb79856bff2e4751135eR747-R754](https://github.com/pagopa///issues/diff-64089fce63ca67bef9f2e1ca8f1d6dadcea9d0bc3740bb79856bff2e4751135eR747-R754) [/#diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819R27-R28](https://github.com/pagopa///issues/diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819R27-R28) [/#diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819L64-R71](https://github.com/pagopa///issues/diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819L64-R71) [/#diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819L86-R92](https://github.com/pagopa///issues/diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819L86-R92) [/#diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819L108-R113](https://github.com/pagopa///issues/diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819L108-R113) [/#diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819L131-R135](https://github.com/pagopa///issues/diff-e87b3c1e52bc723c6e01ee0443c8a7280391244f06468e29e2900f0e59860819L131-R135) [/#diff-21a993efae9e5769ccc0a2ad469a22e2cb99156ffa8bbb80d5a2ca55e896a7b4L13-R47](https://github.com/pagopa///issues/diff-21a993efae9e5769ccc0a2ad469a22e2cb99156ffa8bbb80d5a2ca55e896a7b4L13-R47) [/#diff-21a993efae9e5769ccc0a2ad469a22e2cb99156ffa8bbb80d5a2ca55e896a7b4L45-R66](https://github.com/pagopa///issues/diff-21a993efae9e5769ccc0a2ad469a22e2cb99156ffa8bbb80d5a2ca55e896a7b4L45-R66) [/#diff-21a993efae9e5769ccc0a2ad469a22e2cb99156ffa8bbb80d5a2ca55e896a7b4L65-R81](https://github.com/pagopa///issues/diff-21a993efae9e5769ccc0a2ad469a22e2cb99156ffa8bbb80d5a2ca55e896a7b4L65-R81) [/#diff-4d0edf159180621456de9c6ac70e677bddd4203558f0c883bfa8fa5f9f704c7fL13-R32](https://github.com/pagopa///issues/diff-4d0edf159180621456de9c6ac70e677bddd4203558f0c883bfa8fa5f9f704c7fL13-R32) [/#diff-4d0edf159180621456de9c6ac70e677bddd4203558f0c883bfa8fa5f9f704c7fL29-R53](https://github.com/pagopa///issues/diff-4d0edf159180621456de9c6ac70e677bddd4203558f0c883bfa8fa5f9f704c7fL29-R53) [/#diff-4d0edf159180621456de9c6ac70e677bddd4203558f0c883bfa8fa5f9f704c7fL49-R74](https://github.com/pagopa///issues/diff-4d0edf159180621456de9c6ac70e677bddd4203558f0c883bfa8fa5f9f704c7fL49-R74) [/#diff-4d0edf159180621456de9c6ac70e677bddd4203558f0c883bfa8fa5f9f704c7fL74-R97](https://github.com/pagopa///issues/diff-4d0edf159180621456de9c6ac70e677bddd4203558f0c883bfa8fa5f9f704c7fL74-R97) [/#diff-71014e5c24873b449985cd2dfbe381e924f31bd58fbe7f8c741c2909891d7417R17-R36](https://github.com/pagopa///issues/diff-71014e5c24873b449985cd2dfbe381e924f31bd58fbe7f8c741c2909891d7417R17-R36) [/github.com/pagopa/io-app/blob/c14c76546b1af1f9d5762737da36ee704d6b1012/ts/features/messages/components/Home/homeUtils.ts#L48](https://github.com/pagopa//github.com/pagopa/io-app/blob/c14c76546b1af1f9d5762737da36ee704d6b1012/ts/features/messages/components/Home/homeUtils.ts/issues/L48)
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Adjust `AppFeedbackProvider` bottom sheet spacing on Android ([#7597](https://github.com/pagopa/io-app/issues/7597)) ([e481203](https://github.com/pagopa/io-app/commit/e481203c3fa3bcb96cd2d32636caaebe7ebda06d))


### Chores

* [[IOAPPX-508](https://pagopa.atlassian.net/browse/IOAPPX-508)] Remove javascript bundle reference on iOS ([#7581](https://github.com/pagopa/io-app/issues/7581)) ([8e86448](https://github.com/pagopa/io-app/commit/8e86448ad61daafddca23491c2e298180bc6a67c))
* [[IOBP-2176](https://pagopa.atlassian.net/browse/IOBP-2176)] App check with npx knip - payments ([#7601](https://github.com/pagopa/io-app/issues/7601)) ([d88b073](https://github.com/pagopa/io-app/commit/d88b07319fd407958e003c54d982bb6fe571188c))
* [[IOBP-2177](https://pagopa.atlassian.net/browse/IOBP-2177)] App check with npx knip - CGN ([#7599](https://github.com/pagopa/io-app/issues/7599)) ([9141a06](https://github.com/pagopa/io-app/commit/9141a0646a4fe2c6cb1bbb43861546f0836a4453))
* [[IOBP-2178](https://pagopa.atlassian.net/browse/IOBP-2178)] App check with npx knip - IDPay ([#7600](https://github.com/pagopa/io-app/issues/7600)) ([2df6279](https://github.com/pagopa/io-app/commit/2df62791653203ea694de5e7549ba80f33792e0a))
* [[IOBP-2180](https://pagopa.atlassian.net/browse/IOBP-2180)] add CdC wallet visibility remote feature flag selector ([#7598](https://github.com/pagopa/io-app/issues/7598)) ([bab0bcd](https://github.com/pagopa/io-app/commit/bab0bcd58eba7af06d592d83bdcc57999e8bed74))
* [[IOBP-2183](https://pagopa.atlassian.net/browse/IOBP-2183)] Align IDPay badge variant color ([#7603](https://github.com/pagopa/io-app/issues/7603)) ([f7e6056](https://github.com/pagopa/io-app/commit/f7e605680f2bbeb096c41f9faa428e86f83d88c1))
* **IT Wallet:** [[SIW-3262](https://pagopa.atlassian.net/browse/SIW-3262)] Add L2+ issuance entry point in ITW playgrounds ([#7542](https://github.com/pagopa/io-app/issues/7542)) ([ca6038e](https://github.com/pagopa/io-app/commit/ca6038e4496bf9811adbc96fe34f369717e505a4))
* [[IOPAE-2258](https://pagopa.atlassian.net/browse/IOPAE-2258)] Featured services error state ([#7591](https://github.com/pagopa/io-app/issues/7591)) ([8b8c7fa](https://github.com/pagopa/io-app/commit/8b8c7fa328b24035f2658e4190fc6da6f554fb5f))

## [3.19.0-rc.4](https://github.com/pagopa/io-app/compare/3.19.0-rc.3...3.19.0-rc.4) (2025-11-10)


### Bug Fixes

* [[IOBP-2165](https://pagopa.atlassian.net/browse/IOBP-2165)] IdPay CIE code remote feature flag ([#7589](https://github.com/pagopa/io-app/issues/7589)) ([8a00257](https://github.com/pagopa/io-app/commit/8a002570619bfce771e751aec1ce88e32e73b375))
* [[IOBP-2173](https://pagopa.atlassian.net/browse/IOBP-2173)] track the correct event when app update requested ([#7592](https://github.com/pagopa/io-app/issues/7592)) ([9aae38d](https://github.com/pagopa/io-app/commit/9aae38d0b6958889a612b82ff50883b1972893d3))
* **IT Wallet:** [[SIW-3266](https://pagopa.atlassian.net/browse/SIW-3266)] Replace issuer label IT translation for pid detail ([#7560](https://github.com/pagopa/io-app/issues/7560)) ([43a9064](https://github.com/pagopa/io-app/commit/43a9064cab7914cae8a5bd73cb684accf02b7b34))


### Chores

* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Temporary disables wallet url from app cold stard ([#7593](https://github.com/pagopa/io-app/issues/7593)) ([f1c135a](https://github.com/pagopa/io-app/commit/f1c135a0c4bff6067cde7f390c9b2bfca419c9d4))

## [3.19.0-rc.3](https://github.com/pagopa/io-app/compare/3.19.0-rc.2...3.19.0-rc.3) (2025-11-07)


### Features

* [[IOCOM-2586](https://pagopa.atlassian.net/browse/IOCOM-2586)] AAR Phase 2 tracking ([#7546](https://github.com/pagopa/io-app/issues/7546)) ([4cb1086](https://github.com/pagopa/io-app/commit/4cb10860f3f2e8908fdf436606615db608c15177))

## [3.19.0-rc.2](https://github.com/pagopa/io-app/compare/3.19.0-rc.1...3.19.0-rc.2) (2025-11-07)


### Features

* **IT Wallet:** [[SIW-3296](https://pagopa.atlassian.net/browse/SIW-3296)] New IT-Wallet ID screen ([#7577](https://github.com/pagopa/io-app/issues/7577)) ([55d5c8c](https://github.com/pagopa/io-app/commit/55d5c8c59b5524f59048f02a6b2ba345004d56f4))


### Bug Fixes

* [[IOCOM-2690](https://pagopa.atlassian.net/browse/IOCOM-2690)] Adjust FIMS consent screen Dark Mode appearance ([#7580](https://github.com/pagopa/io-app/issues/7580)) ([84a3f6b](https://github.com/pagopa/io-app/commit/84a3f6b369ca3535c6ec27fca36bb0a632285b57))


### Chores

* [[IOBP-2162](https://pagopa.atlassian.net/browse/IOBP-2162),[IOBP-2116](https://pagopa.atlassian.net/browse/IOBP-2116)] add info bottom sheet to idpay on waiting list item ([#7585](https://github.com/pagopa/io-app/issues/7585)) ([deb0837](https://github.com/pagopa/io-app/commit/deb08379315e1498a5255f79dbf36c03aecb4e4f))

## [3.19.0-rc.1](https://github.com/pagopa/io-app/compare/3.19.0-rc.0...3.19.0-rc.1) (2025-11-05)


### Features

* **IT Wallet:** [[SIW-3261](https://pagopa.atlassian.net/browse/SIW-3261)] Add logic to handle L2+ identification for PID issuance ([#7537](https://github.com/pagopa/io-app/issues/7537)) ([853dfeb](https://github.com/pagopa/io-app/commit/853dfeb5592be6d85e010bdc0bf47081d6131c8a))

## [3.19.0-rc.0](https://github.com/pagopa/io-app/compare/3.18.0-rc.3...3.19.0-rc.0) (2025-11-04)


### Features

* [[IOCOM-2716](https://pagopa.atlassian.net/browse/IOCOM-2716)] Remove local Send AAR feature flag ([#7569](https://github.com/pagopa/io-app/issues/7569)) ([038c108](https://github.com/pagopa/io-app/commit/038c10834a5547792b16b445dd2c77b33bbeca76))
* [[IOCOM-2717](https://pagopa.atlassian.net/browse/IOCOM-2717)] Proper bottom sheet text when leaving an AAR notification ([#7570](https://github.com/pagopa/io-app/issues/7570)) ([451843f](https://github.com/pagopa/io-app/commit/451843feb78411bfed4e0e796f3f876b8022749f))


### Bug Fixes

* **IT Wallet:** [[SIW-3305](https://pagopa.atlassian.net/browse/SIW-3305)] Missing `ITW_CREDENTIAL_DETAIL` tracking for credentials with `jwtExpired` status ([#7574](https://github.com/pagopa/io-app/issues/7574)) ([17584d1](https://github.com/pagopa/io-app/commit/17584d1574c5cf95fa68cd6d1db1ebc95e4ace07))
* [[IOBP-2155](https://pagopa.atlassian.net/browse/IOBP-2155)] IDPay omit toast message on failure as duplicated ([#7571](https://github.com/pagopa/io-app/issues/7571)) ([8868bf0](https://github.com/pagopa/io-app/commit/8868bf045bc5c480386c47c532c7189163ac9a75))


### Chores

* [[IOBP-2142](https://pagopa.atlassian.net/browse/IOBP-2142)] migrating Cgn Landing Playground to IO Design System ([#7566](https://github.com/pagopa/io-app/issues/7566)) ([765b6f0](https://github.com/pagopa/io-app/commit/765b6f0b3b1df17957d67fa26924daaecb96dc4c))
* [[IOPLT-0000](https://pagopa.atlassian.net/browse/IOPLT-0000)] Adds the tracesPropagationTargets prop to Sentry config for fetch decoration ([#7406](https://github.com/pagopa/io-app/issues/7406)) ([21d8134](https://github.com/pagopa/io-app/commit/21d81340369cacccba3a07e80a30cea4fbb986fe))

## [3.18.0-rc.3](https://github.com/pagopa/io-app/compare/3.18.0-rc.2...3.18.0-rc.3) (2025-10-30)


### Features

* [[IOCOM-2482](https://pagopa.atlassian.net/browse/IOCOM-2482)] Remove laregina from Codeowners ([#7568](https://github.com/pagopa/io-app/issues/7568)) ([ffe9f05](https://github.com/pagopa/io-app/commit/ffe9f0526bab774c64c06799983ebc7b534d2dc6))


### Bug Fixes

* [[IOBP-2153](https://pagopa.atlassian.net/browse/IOBP-2153)] IDPay message enable CTA action ([#7567](https://github.com/pagopa/io-app/issues/7567)) ([0a3d1ee](https://github.com/pagopa/io-app/commit/0a3d1eec292950eef089947b19e031d901478b90))
* [[IOPID-3529](https://pagopa.atlassian.net/browse/IOPID-3529)]: Polling in the email validation flow freezes when the app is in the background ([#7561](https://github.com/pagopa/io-app/issues/7561)) ([0b3db5f](https://github.com/pagopa/io-app/commit/0b3db5fae0a02c20aada85026217e0ef75acbc14)), closes [/#diff-be4f3b94c6a571c0669c20b47028fcca9bc73a88ffe35e8ceab0bd042e77f3cdL9-R9](https://github.com/pagopa///issues/diff-be4f3b94c6a571c0669c20b47028fcca9bc73a88ffe35e8ceab0bd042e77f3cdL9-R9) [/#diff-be4f3b94c6a571c0669c20b47028fcca9bc73a88ffe35e8ceab0bd042e77f3cdR207-R222](https://github.com/pagopa///issues/diff-be4f3b94c6a571c0669c20b47028fcca9bc73a88ffe35e8ceab0bd042e77f3cdR207-R222)
* **IT Wallet:** [[SIW-3270](https://pagopa.atlassian.net/browse/SIW-3270)] Missing scenarios during eID reactivation flow ([#7553](https://github.com/pagopa/io-app/issues/7553)) ([e12a395](https://github.com/pagopa/io-app/commit/e12a3955ce47abcd3df845e02b6ab6397c050365))
* **IT Wallet:** [[SIW-3281](https://pagopa.atlassian.net/browse/SIW-3281)] Update EID feedback bottom sheet navigation actions ([#7562](https://github.com/pagopa/io-app/issues/7562)) ([1e13b88](https://github.com/pagopa/io-app/commit/1e13b885d166b1e5ee63efc249985e890a1bfcc6))
* **IT-Wallet:** [[SIW-3284](https://pagopa.atlassian.net/browse/SIW-3284)] IT-Wallet credentials not accessible with poor network ([#7564](https://github.com/pagopa/io-app/issues/7564)) ([c1c3122](https://github.com/pagopa/io-app/commit/c1c3122e23c25a5b61cb6c22aec1918ac0d752ad))


### Chores

* **IT Wallet:** [[SIW-3278](https://pagopa.atlassian.net/browse/SIW-3278)] Handle edge cases in eID reissuance landing screen ([#7557](https://github.com/pagopa/io-app/issues/7557)) ([843358d](https://github.com/pagopa/io-app/commit/843358d6494dc20fe89f571846ef3d30feeb84dc))
* [[IOBP-000](https://pagopa.atlassian.net/browse/IOBP-000)] IDPay add `technicalMessage` for Mixpanel error static code ([#7565](https://github.com/pagopa/io-app/issues/7565)) ([b477983](https://github.com/pagopa/io-app/commit/b477983730d516758d749320cba2773dcbd0ffb4))

## [3.18.0-rc.2](https://github.com/pagopa/io-app/compare/3.18.0-rc.1...3.18.0-rc.2) (2025-10-29)


### Features

* [[IOCOM-2707](https://pagopa.atlassian.net/browse/IOCOM-2707)] Add AAR flow phase 3 remote FF selector ([#7549](https://github.com/pagopa/io-app/issues/7549)) ([3dde4d9](https://github.com/pagopa/io-app/commit/3dde4d963686bacd69132ebec4ebc81621d09d6b))
* **IT Wallet:** [[SIW-3221](https://pagopa.atlassian.net/browse/SIW-3221)] Add eID reissuance landing screen for links ([#7525](https://github.com/pagopa/io-app/issues/7525)) ([a030e01](https://github.com/pagopa/io-app/commit/a030e0114d7d2f7ab07862153acc10f5bfab1fa4))


### Bug Fixes

* [[IOBP-2145](https://pagopa.atlassian.net/browse/IOBP-2145)] Adjust IDPay `CaC` url and missing navigate to website CTA ([#7559](https://github.com/pagopa/io-app/issues/7559)) ([98f7544](https://github.com/pagopa/io-app/commit/98f75449d321fec07c8acd28dca6f55379f0d00a))


### Chores

* [[IOBP-2136](https://pagopa.atlassian.net/browse/IOBP-2136)] add mixpanel idpay feature disable screen tracking ([#7558](https://github.com/pagopa/io-app/issues/7558)) ([4d8803c](https://github.com/pagopa/io-app/commit/4d8803c360df87ca24dcc5f44d5a094d36ebe2aa))

## [3.18.0-rc.1](https://github.com/pagopa/io-app/compare/3.18.0-rc.0...3.18.0-rc.1) (2025-10-28)


### Features

* [[IOBP-2127](https://pagopa.atlassian.net/browse/IOBP-2127)] Added IDPay disabled feature flag screen for the entire feature ([#7540](https://github.com/pagopa/io-app/issues/7540)) ([59b1521](https://github.com/pagopa/io-app/commit/59b152164c0e7a85d0a791645d1b6b11dabad188))
* [[IOCOM-2686](https://pagopa.atlassian.net/browse/IOCOM-2686)] Remove UAL support for SEND dev env ([#7552](https://github.com/pagopa/io-app/issues/7552)) ([acd0825](https://github.com/pagopa/io-app/commit/acd0825849e6b28a0efeea66d8626957921da85c))


### Bug Fixes

* [[IOBP-2130](https://pagopa.atlassian.net/browse/IOBP-2130)] IDPay duplicated Mixpanel event ([#7556](https://github.com/pagopa/io-app/issues/7556)) ([2562a49](https://github.com/pagopa/io-app/commit/2562a49f1547550ba3c9d0d88b81b3dc30bf95fa))
* [[IOBP-2133](https://pagopa.atlassian.net/browse/IOBP-2133)] IDPay Android sticky button ([#7550](https://github.com/pagopa/io-app/issues/7550)) ([a3489db](https://github.com/pagopa/io-app/commit/a3489dbcfa07b9622f817c98661c1afa39602abc))


### Chores

* **IT Wallet:** [[SIW-3217](https://pagopa.atlassian.net/browse/SIW-3217),[SIW-3218](https://pagopa.atlassian.net/browse/SIW-3218)] Alert Survey ([#7516](https://github.com/pagopa/io-app/issues/7516)) ([0fbae05](https://github.com/pagopa/io-app/commit/0fbae05df8ce88152645570dab62f38a76629127))
* **IT Wallet:** [[SIW-3244](https://pagopa.atlassian.net/browse/SIW-3244)]  Fix mapped errors while reading CIE ([#7533](https://github.com/pagopa/io-app/issues/7533)) ([1cf3453](https://github.com/pagopa/io-app/commit/1cf34537bf66df43e637a1ae1a2ba5df3ef8958c))
* **IT Wallet:** [[SIW-3251](https://pagopa.atlassian.net/browse/SIW-3251)] Hook to override credential status in eID reactivation flow ([#7532](https://github.com/pagopa/io-app/issues/7532)) ([acbb1bf](https://github.com/pagopa/io-app/commit/acbb1bf0ba8618e96de7c69568aa716b93037b47))

## [3.18.0-rc.0](https://github.com/pagopa/io-app/compare/3.17.0-rc.8...3.18.0-rc.0) (2025-10-28)


### Features

* [[IOBP-2121](https://pagopa.atlassian.net/browse/IOBP-2121)] IDPay static code bottom sheet ([#7539](https://github.com/pagopa/io-app/issues/7539)) ([3a4275b](https://github.com/pagopa/io-app/commit/3a4275b4ca06248ca842982517dc6bbb71df89a0))
* [[IOPAE-2215](https://pagopa.atlassian.net/browse/IOPAE-2215)] Add Favourite Services feature flag ([#7499](https://github.com/pagopa/io-app/issues/7499)) ([73abbab](https://github.com/pagopa/io-app/commit/73abbabee7b1711349244e2b7be8cef011f968c5))


### Bug Fixes

* [[IOBP-2122](https://pagopa.atlassian.net/browse/IOBP-2122)] `BannerErrorState` alignment property ([#7541](https://github.com/pagopa/io-app/issues/7541)) ([96bad49](https://github.com/pagopa/io-app/commit/96bad4910290e0a4cf66a4fcb4ae54bdfc579d1e))
* [[IOBP-2134](https://pagopa.atlassian.net/browse/IOBP-2134)] IDPay add missing Android bottom inset to rules info modal component ([#7554](https://github.com/pagopa/io-app/issues/7554)) ([d514f0a](https://github.com/pagopa/io-app/commit/d514f0aaf6e632cff1c6b515bd4e2f5681507655))
* [[IOCOM-2696](https://pagopa.atlassian.net/browse/IOCOM-2696)] Display security advice bottom-sheet after `PushNotificationEngagementScreen` ([#7536](https://github.com/pagopa/io-app/issues/7536)) ([340d9b3](https://github.com/pagopa/io-app/commit/340d9b3fb99a93671d56d09c220c86619df79cc8))
* [[IOCOM-2697](https://pagopa.atlassian.net/browse/IOCOM-2697)] Show error toast when attachment download fails ([#7544](https://github.com/pagopa/io-app/issues/7544)) ([62c4d12](https://github.com/pagopa/io-app/commit/62c4d12acd8860eb6ff91b187567a43a58f35ae1))


### Chores

* [[IOBP-2117](https://pagopa.atlassian.net/browse/IOBP-2117)] IDPay update card end date localizations ([#7534](https://github.com/pagopa/io-app/issues/7534)) ([7e66d9f](https://github.com/pagopa/io-app/commit/7e66d9f08813c309beda785647f86aea0b6352d3))
* [[IOBP-2123](https://pagopa.atlassian.net/browse/IOBP-2123)] IDPay update barcode copy ([#7538](https://github.com/pagopa/io-app/issues/7538)) ([3b84c29](https://github.com/pagopa/io-app/commit/3b84c296239eb41a958dc6b7479e9e95c79619d6))
* [[IOBP-2126](https://pagopa.atlassian.net/browse/IOBP-2126)] IDPay add missing Mixpanel property to `IDPAY_DETAIL_ERROR` ([#7547](https://github.com/pagopa/io-app/issues/7547)) ([9fad823](https://github.com/pagopa/io-app/commit/9fad8239c986f302fc6f3cac261e76fec3eb3dc0))
* [[IOBP-2128](https://pagopa.atlassian.net/browse/IOBP-2128)] IDPay static code Mixpanel events ([#7543](https://github.com/pagopa/io-app/issues/7543)) ([70ab2b1](https://github.com/pagopa/io-app/commit/70ab2b1824a4d2dc1cc62698be330603576cb10f))
* [[IOPID-3517](https://pagopa.atlassian.net/browse/IOPID-3517)] remove news badge from `OptInScreen` ([#7535](https://github.com/pagopa/io-app/issues/7535)) ([e5e4cfd](https://github.com/pagopa/io-app/commit/e5e4cfd6c29271e04329ac2edaf07f2bb23090fc)), closes [/#diff-1a41b474934f9066f2db1cadb7430a2ef0e8c6023749c2fe21a6c87a581c00f3L4](https://github.com/pagopa///issues/diff-1a41b474934f9066f2db1cadb7430a2ef0e8c6023749c2fe21a6c87a581c00f3L4) [/#diff-1a41b474934f9066f2db1cadb7430a2ef0e8c6023749c2fe21a6c87a581c00f3L156-L163](https://github.com/pagopa///issues/diff-1a41b474934f9066f2db1cadb7430a2ef0e8c6023749c2fe21a6c87a581c00f3L156-L163) [/#diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7L1144](https://github.com/pagopa///issues/diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7L1144) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L1144](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859L1144) [/#diff-8fdc0e267a6e4e09390e8250d1e4fe861e5ed5e9473afa17d6b4cbcaa8f46f8eL956](https://github.com/pagopa///issues/diff-8fdc0e267a6e4e09390e8250d1e4fe861e5ed5e9473afa17d6b4cbcaa8f46f8eL956)
* **IT Wallet:** [[SIW-3222](https://pagopa.atlassian.net/browse/SIW-3222)] Increased number of lines for text claim in credential details screen ([#7531](https://github.com/pagopa/io-app/issues/7531)) ([8f1e74b](https://github.com/pagopa/io-app/commit/8f1e74bd3786764046c6f225ce8462d4c7cc1512))

## [3.17.0-rc.8](https://github.com/pagopa/io-app/compare/3.17.0-rc.7...3.17.0-rc.8) (2025-10-24)


### Chores

* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] bump RNCClipboard to version 1.16.3 ([#7530](https://github.com/pagopa/io-app/issues/7530)) ([79cc35d](https://github.com/pagopa/io-app/commit/79cc35dd09aa600eeeff28b348ebd00b595a44d1))

## [3.17.0-rc.7](https://github.com/pagopa/io-app/compare/3.17.0-rc.6...3.17.0-rc.7) (2025-10-23)


### Features

* [[IOPID-3514](https://pagopa.atlassian.net/browse/IOPID-3514)] improvements on analytics tracking  ([#7520](https://github.com/pagopa/io-app/issues/7520)) ([1ef94d8](https://github.com/pagopa/io-app/commit/1ef94d8a3e8c5b3542e949d604b484325ad919b8))


### Bug Fixes

* **IT Wallet:** [[SIW-3137](https://pagopa.atlassian.net/browse/SIW-3137)] Remote Presentation tracking event ([#7506](https://github.com/pagopa/io-app/issues/7506)) ([66599b7](https://github.com/pagopa/io-app/commit/66599b76b139202bbe5347d97c879028aecd4d5a))
* [[IOBP-2109](https://pagopa.atlassian.net/browse/IOBP-2109)] Edit italian text for the close IDPay onboarding button ([#7527](https://github.com/pagopa/io-app/issues/7527)) ([68baff4](https://github.com/pagopa/io-app/commit/68baff4c8ec1a9f144b878c23e8213383a5527cc))


### Chores

* **IT Wallet:** [[SIW-3187](https://pagopa.atlassian.net/browse/SIW-3187),[SIW-3236](https://pagopa.atlassian.net/browse/SIW-3236)] eID new reactivation flow (Wallet section) and ITW upgrade banner copy ([#7491](https://github.com/pagopa/io-app/issues/7491)) ([4209eb0](https://github.com/pagopa/io-app/commit/4209eb0e7079092465921789d9337db58b435ef4))
* **IT Wallet:** [[SIW-3237](https://pagopa.atlassian.net/browse/SIW-3237)] eID new reactivation flow (Credential detail) ([#7508](https://github.com/pagopa/io-app/issues/7508)) ([9e60df2](https://github.com/pagopa/io-app/commit/9e60df254be0ac0325f25f4b279392adf47689fa))
* [[IOBP-2111](https://pagopa.atlassian.net/browse/IOBP-2111),[IOBP-2114](https://pagopa.atlassian.net/browse/IOBP-2114)] Add IDPay qr code payment remote feature flag ([#7528](https://github.com/pagopa/io-app/issues/7528)) ([7ce7124](https://github.com/pagopa/io-app/commit/7ce71245997b1d7e2d6e6cbad0db6a7c3efb461c))
* [[IOCOM-2635](https://pagopa.atlassian.net/browse/IOCOM-2635)] Fast Login Management for SEND AAR Phase 2 Flow ([#7517](https://github.com/pagopa/io-app/issues/7517)) ([060ee4d](https://github.com/pagopa/io-app/commit/060ee4d74b381c256b40ba4e9e694d4565564e84))
* [[IOPLT-1382](https://pagopa.atlassian.net/browse/IOPLT-1382)] Upgrade react-native-clipboard for fabric compatibility ([#7510](https://github.com/pagopa/io-app/issues/7510)) ([06af407](https://github.com/pagopa/io-app/commit/06af4072a6162156e46da9859ae06550b89778b3))

## [3.17.0-rc.6](https://github.com/pagopa/io-app/compare/3.17.0-rc.5...3.17.0-rc.6) (2025-10-22)


### Features

* [[IOBP-2081](https://pagopa.atlassian.net/browse/IOBP-2081),[IOBP-2082](https://pagopa.atlassian.net/browse/IOBP-2082)] Add boolean feature flag to IDPay onboarding flow ([#7494](https://github.com/pagopa/io-app/issues/7494)) ([878a7e8](https://github.com/pagopa/io-app/commit/878a7e8fb0c23a172c7a2917b407ac70c6e9d708))
* [[IOCOM-2621](https://pagopa.atlassian.net/browse/IOCOM-2621)] Send engagement flow tracking strategy ([#7496](https://github.com/pagopa/io-app/issues/7496)) ([731ffec](https://github.com/pagopa/io-app/commit/731ffecdb5bb371c7467731ebd29ef4afdcb153f))


### Bug Fixes

* **IT Wallet:** [[SIW-3094](https://pagopa.atlassian.net/browse/SIW-3094)] Fix IPZS privacy webview's viewport height ([#7417](https://github.com/pagopa/io-app/issues/7417)) ([c407775](https://github.com/pagopa/io-app/commit/c4077756bdce1c415938ddd3002e4c3cb356aaf4))
* [[IOBP-2105](https://pagopa.atlassian.net/browse/IOBP-2105)] Adjust IDPay Mixpanel events ([#7523](https://github.com/pagopa/io-app/issues/7523)) ([68e9795](https://github.com/pagopa/io-app/commit/68e979554dfd4fdbcb741f8ef60acd30fcccd595))
* [[IOCOM-2692](https://pagopa.atlassian.net/browse/IOCOM-2692)] 429 handling for SEND service activation ([#7518](https://github.com/pagopa/io-app/issues/7518)) ([c09652c](https://github.com/pagopa/io-app/commit/c09652cadba0d9f54245877722c69201af47c977))


### Chores

* [[IOBP-2096](https://pagopa.atlassian.net/browse/IOBP-2096)] Handle IDPay initiative details error screen ([#7512](https://github.com/pagopa/io-app/issues/7512)) ([3fd153f](https://github.com/pagopa/io-app/commit/3fd153fd83254ed7282ad75b9f70d9df7ece2be0))
* [[IOBP-2103](https://pagopa.atlassian.net/browse/IOBP-2103)] Add IDPay expiring barcode Mixpanel events ([#7519](https://github.com/pagopa/io-app/issues/7519)) ([a0ebf0e](https://github.com/pagopa/io-app/commit/a0ebf0e18d34dda337e7fe3fd0161d0449602fc1))
* [[IOPLT-1378](https://pagopa.atlassian.net/browse/IOPLT-1378)] Replace `DMMono` with `FiraCode` ([#7515](https://github.com/pagopa/io-app/issues/7515)) ([e870c1a](https://github.com/pagopa/io-app/commit/e870c1a17f001bf19cac33ded1f0a8df4848f8c5))

## [3.17.0-rc.5](https://github.com/pagopa/io-app/compare/3.17.0-rc.4...3.17.0-rc.5) (2025-10-21)


### Features

* [[IOPID-3511](https://pagopa.atlassian.net/browse/IOPID-3511)] add logic to render subititle on loading screen component on ingress screen ([#7502](https://github.com/pagopa/io-app/issues/7502)) ([0fac4bf](https://github.com/pagopa/io-app/commit/0fac4bf18c6577839cebcaf8196227190e604ddd)), closes [/#diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7R340](https://github.com/pagopa///issues/diff-b51835014e229aa52cf467a40eccc646a59c7be9c38831375bd3f7259e9d53c7R340) [/#diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R340](https://github.com/pagopa///issues/diff-630f1d93f8c51993bd958092aa8569047e21eb15bfc439474c16a2715aa00859R340) [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL153-R160](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL153-R160) [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL169-R182](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL169-R182)


### Bug Fixes

* [[IOBP-2090](https://pagopa.atlassian.net/browse/IOBP-2090)] IDPay wrong Mixpanel events tracking order ([#7504](https://github.com/pagopa/io-app/issues/7504)) ([4e90a86](https://github.com/pagopa/io-app/commit/4e90a86a00fa4163aa87a4397adbeac49cb3cda4))
* [[IOCOM-2689](https://pagopa.atlassian.net/browse/IOCOM-2689)] SEND AAR Url and AppendLog fix ([#7509](https://github.com/pagopa/io-app/issues/7509)) ([683d059](https://github.com/pagopa/io-app/commit/683d05975a25696ce6b054ce9c6b95a25905d0e5))

## [3.17.0-rc.4](https://github.com/pagopa/io-app/compare/3.17.0-rc.3...3.17.0-rc.4) (2025-10-20)


### Features

* [[IOCOM-2636](https://pagopa.atlassian.net/browse/IOCOM-2636)] AAR error tracking ([#7485](https://github.com/pagopa/io-app/issues/7485)) ([5ba25bb](https://github.com/pagopa/io-app/commit/5ba25bb8004dfdf96fe364a1cc582130c798ff99))
* [[IOCOM-2660](https://pagopa.atlassian.net/browse/IOCOM-2660)] Added zendesk on SEND AAR generic error bottomsheet ([#7481](https://github.com/pagopa/io-app/issues/7481)) ([90ae66b](https://github.com/pagopa/io-app/commit/90ae66b8b8ee6734246b9a9d3e11e75d37162187))
* [[IOCOM-2670](https://pagopa.atlassian.net/browse/IOCOM-2670)] Add Push Notification engagement flow after SEND activation success (if needed) ([#7477](https://github.com/pagopa/io-app/issues/7477)) ([ac29d54](https://github.com/pagopa/io-app/commit/ac29d542ef08239bd3beb605b5f0636e3ddb710a))


### Bug Fixes

*  [[IOPLT-1380](https://pagopa.atlassian.net/browse/IOPLT-1380)] Remove hardcoded colors from `RefreshControl` in the `MessageList` ([#7498](https://github.com/pagopa/io-app/issues/7498)) ([88a2925](https://github.com/pagopa/io-app/commit/88a2925c823c0c502f744f9f67ccbf11fa9b8d5c))
* [[IOBP-2086](https://pagopa.atlassian.net/browse/IOBP-2086)] IDPay mixpanel event missing data   ([#7493](https://github.com/pagopa/io-app/issues/7493)) ([09d88b1](https://github.com/pagopa/io-app/commit/09d88b1cd7d22a764cd889f57ea3562afdba6e47))
* [[IOBP-2089](https://pagopa.atlassian.net/browse/IOBP-2089)] Remove outdated IDPay wallet cards when missing from API response ([#7497](https://github.com/pagopa/io-app/issues/7497)) ([e481943](https://github.com/pagopa/io-app/commit/e48194309e78730567ca253084627252b1accdba))
* [[IOBP-2091](https://pagopa.atlassian.net/browse/IOBP-2091)] Add the day format from the IdPayCard component ([#7501](https://github.com/pagopa/io-app/issues/7501)) ([b83cdd7](https://github.com/pagopa/io-app/commit/b83cdd766c1031d491a8c0b447a1b683fb63d2e9))
* [[IOPID-3480](https://pagopa.atlassian.net/browse/IOPID-3480),[IOPID-3487](https://pagopa.atlassian.net/browse/IOPID-3487)] email address validation: polling and email validation ([#7490](https://github.com/pagopa/io-app/issues/7490)) ([b7878a3](https://github.com/pagopa/io-app/commit/b7878a3d2fc12862c29fa81c3d6b88081cdbc378))


### Chores

* [[IOAPPX-502](https://pagopa.atlassian.net/browse/IOAPPX-502)] Migrate to yarn patch ([#7143](https://github.com/pagopa/io-app/issues/7143)) ([93f95b8](https://github.com/pagopa/io-app/commit/93f95b8c8deb12d016cb1bf52c7696e7e7f76388)), closes [/github.com/hieuvp/react-native-fingerprint-scanner.git#9cecc0db326471c571553ea85f7c016fee2f803](https://github.com/pagopa//github.com/hieuvp/react-native-fingerprint-scanner.git/issues/9cecc0db326471c571553ea85f7c016fee2f803)
* [[IOPID-3435](https://pagopa.atlassian.net/browse/IOPID-3435)] CIE iOS Internal Auth Playground ([#7450](https://github.com/pagopa/io-app/issues/7450)) ([d67e411](https://github.com/pagopa/io-app/commit/d67e4113127ba39c794ccf7cadda38843ce62387)), closes [/#diff-3cbe9ab9a2ab9e89c6b737e8e89c568728ee48f7d5613d750a69d40c4a9cff9cR1-R125](https://github.com/pagopa///issues/diff-3cbe9ab9a2ab9e89c6b737e8e89c568728ee48f7d5613d750a69d40c4a9cff9cR1-R125) [/#diff-f305a7d3723b5c937849dbacbe983d296ed6c3023807393481e5f9b637485052R1-R186](https://github.com/pagopa///issues/diff-f305a7d3723b5c937849dbacbe983d296ed6c3023807393481e5f9b637485052R1-R186) [/#diff-16f77f384fbb9eda77bfc67ab62f0d18d17e93801ed95fa44e08629711049184R1-R111](https://github.com/pagopa///issues/diff-16f77f384fbb9eda77bfc67ab62f0d18d17e93801ed95fa44e08629711049184R1-R111) [/#diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L34-R38](https://github.com/pagopa///issues/diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261L34-R38) [/#diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261R196-R207](https://github.com/pagopa///issues/diff-489778b3a8709db85e849d2e49e8f94f9aea08a4418a9187f1a6bf06715ba261R196-R207) [/#diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R6](https://github.com/pagopa///issues/diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R6) [/#diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R40-R42](https://github.com/pagopa///issues/diff-4766fc5d3eaaed7fd678cc01376c13cf5730aa34e6d7459d147d85c697753594R40-R42) [/#diff-266f5a0d436e918b4c6a8ce655ece9527fb76226fbfb44f7f2d16bf1069b269aR38-R42](https://github.com/pagopa///issues/diff-266f5a0d436e918b4c6a8ce655ece9527fb76226fbfb44f7f2d16bf1069b269aR38-R42) [/#diff-b7b8e078d4f239fa62748604b4914233dc1d45c1f23fd7620b801f10e4000f63L3-R4](https://github.com/pagopa///issues/diff-b7b8e078d4f239fa62748604b4914233dc1d45c1f23fd7620b801f10e4000f63L3-R4) [/#diff-b7b8e078d4f239fa62748604b4914233dc1d45c1f23fd7620b801f10e4000f63L20-R22](https://github.com/pagopa///issues/diff-b7b8e078d4f239fa62748604b4914233dc1d45c1f23fd7620b801f10e4000f63L20-R22) [/#diff-b7b8e078d4f239fa62748604b4914233dc1d45c1f23fd7620b801f10e4000f63L35-L84](https://github.com/pagopa///issues/diff-b7b8e078d4f239fa62748604b4914233dc1d45c1f23fd7620b801f10e4000f63L35-L84) [/#diff-b7b8e078d4f239fa62748604b4914233dc1d45c1f23fd7620b801f10e4000f63L296-L300](https://github.com/pagopa///issues/diff-b7b8e078d4f239fa62748604b4914233dc1d45c1f23fd7620b801f10e4000f63L296-L300)
* [[IOPID-3472](https://pagopa.atlassian.net/browse/IOPID-3472),[IOPID-3478](https://pagopa.atlassian.net/browse/IOPID-3478),[IOPID-3209](https://pagopa.atlassian.net/browse/IOPID-3209)] Bump `IngressScreen` timeout from `10` to `25` ([#7448](https://github.com/pagopa/io-app/issues/7448)) ([f2c9b16](https://github.com/pagopa/io-app/commit/f2c9b161a1ba2a9d0a7e14dcb57bc3a903721078)), closes [/#diff-8a5b2f3967d681b976fe673762bd1061f5b430130c880c1195b76af06362cf31L267-R268](https://github.com/pagopa///issues/diff-8a5b2f3967d681b976fe673762bd1061f5b430130c880c1195b76af06362cf31L267-R268) [/#diff-8a5b2f3967d681b976fe673762bd1061f5b430130c880c1195b76af06362cf31R458-R462](https://github.com/pagopa///issues/diff-8a5b2f3967d681b976fe673762bd1061f5b430130c880c1195b76af06362cf31R458-R462)
* [[IOPID-3486](https://pagopa.atlassian.net/browse/IOPID-3486)] add manage of error 429 from `/nonce` API ([#7500](https://github.com/pagopa/io-app/issues/7500)) ([b72b4b7](https://github.com/pagopa/io-app/commit/b72b4b7aac411fb0f1b34762b5a293298d057bb5)), closes [/#diff-646d1754a4ba3616dad7fc6278fe4acfd306f09e1257c7aa4f37ece41ea44c76L163-R192](https://github.com/pagopa///issues/diff-646d1754a4ba3616dad7fc6278fe4acfd306f09e1257c7aa4f37ece41ea44c76L163-R192) [/#diff-646d1754a4ba3616dad7fc6278fe4acfd306f09e1257c7aa4f37ece41ea44c76R50-R52](https://github.com/pagopa///issues/diff-646d1754a4ba3616dad7fc6278fe4acfd306f09e1257c7aa4f37ece41ea44c76R50-R52)

## [3.17.0-rc.3](https://github.com/pagopa/io-app/compare/3.17.0-rc.2...3.17.0-rc.3) (2025-10-17)


### Bug Fixes

* [[IOBP-2087](https://pagopa.atlassian.net/browse/IOBP-2087)] Map onboarding error code to failure screen ([#7492](https://github.com/pagopa/io-app/issues/7492)) ([84c261e](https://github.com/pagopa/io-app/commit/84c261ed9ad10ff211aef8308d4a70da30f40f14))


### Chores

* [[IOBP-2074](https://pagopa.atlassian.net/browse/IOBP-2074),[IOBP-2070](https://pagopa.atlassian.net/browse/IOBP-2070)] Adjust bonus screen copy and cosmetics changes ([#7486](https://github.com/pagopa/io-app/issues/7486)) ([15bfd60](https://github.com/pagopa/io-app/commit/15bfd60974e42976a1d1a457a87cb1c7fe2f8f5e))

## [3.17.0-rc.2](https://github.com/pagopa/io-app/compare/3.17.0-rc.1...3.17.0-rc.2) (2025-10-16)


### Features

* [[IOCOM-2595](https://pagopa.atlassian.net/browse/IOCOM-2595),[IOCOM-2626](https://pagopa.atlassian.net/browse/IOCOM-2626)] New SEND engagement flow ([#7412](https://github.com/pagopa/io-app/issues/7412)) ([2f9be5f](https://github.com/pagopa/io-app/commit/2f9be5f2fc0835c67cb3ccdf6b7d9ee5ff0014ee))
* [[IOCOM-2664](https://pagopa.atlassian.net/browse/IOCOM-2664)] Update DS package with attachment bleed pictogram ([#7489](https://github.com/pagopa/io-app/issues/7489)) ([526917d](https://github.com/pagopa/io-app/commit/526917d762217e9c828e382a328ef85833c4caca))


### Bug Fixes

* **IT Wallet:** [[SIW-3186](https://pagopa.atlassian.net/browse/SIW-3186)] Correctly display MDL's category codes, birth place and issuing authority ([#7480](https://github.com/pagopa/io-app/issues/7480)) ([7948343](https://github.com/pagopa/io-app/commit/794834323b1d36f10f80b13c05f1e502461ec041))
* [[IOBP-2075](https://pagopa.atlassian.net/browse/IOBP-2075)] IDPay initiative info box wrong markdown render ([#7487](https://github.com/pagopa/io-app/issues/7487)) ([2c7fe17](https://github.com/pagopa/io-app/commit/2c7fe17b875c593f6bf7ab02559d850a3681c68a))


### Chores

* [[IOBP-2071](https://pagopa.atlassian.net/browse/IOBP-2071)] IDPay update copy ([#7488](https://github.com/pagopa/io-app/issues/7488)) ([743c983](https://github.com/pagopa/io-app/commit/743c983250a9389859ec9a96aecc3468948c9b37))

## [3.17.0-rc.1](https://github.com/pagopa/io-app/compare/3.17.0-rc.0...3.17.0-rc.1) (2025-10-15)


### Features

* **IT Wallet:** [[SIW-3137](https://pagopa.atlassian.net/browse/SIW-3137)] Tracking of presentation remote event ([#7461](https://github.com/pagopa/io-app/issues/7461)) ([5805e08](https://github.com/pagopa/io-app/commit/5805e0847a6b6fb8b03e4c06f9fe57d5b436c414))
* [[IOCOM-2652](https://pagopa.atlassian.net/browse/IOCOM-2652)] Banner and bottom sheet on SEND attachments ([#7470](https://github.com/pagopa/io-app/issues/7470)) ([bf7420d](https://github.com/pagopa/io-app/commit/bf7420d196ab9425a1accb4a5cc194dc2d213356))
* [[IOCOM-2655](https://pagopa.atlassian.net/browse/IOCOM-2655)] "Need Help?" list item action on SEND notification ([#7474](https://github.com/pagopa/io-app/issues/7474)) ([24f939d](https://github.com/pagopa/io-app/commit/24f939d6c83f7b50d9c6fada97513a35c6aad31c))
* [[IOCOM-2672](https://pagopa.atlassian.net/browse/IOCOM-2672)] New copy fro attachments' bottom sheet on SEND ([#7478](https://github.com/pagopa/io-app/issues/7478)) ([e9febc0](https://github.com/pagopa/io-app/commit/e9febc0065973267dbac58cfd221e586b76624df))


### Bug Fixes

* **IT Wallet:** [[SIW-2892](https://pagopa.atlassian.net/browse/SIW-2892)] Offline Access, rendering delay ([#7467](https://github.com/pagopa/io-app/issues/7467)) ([b4fb8da](https://github.com/pagopa/io-app/commit/b4fb8dacc06922835ee7584d127cc41d45831bef))

## [3.17.0-rc.0](https://github.com/pagopa/io-app/compare/3.16.0-rc.7...3.17.0-rc.0) (2025-10-14)


### Features

* [[IOCOM-2553](https://pagopa.atlassian.net/browse/IOCOM-2553),[IOCOM-2662](https://pagopa.atlassian.net/browse/IOCOM-2662),[IOCOM-2656](https://pagopa.atlassian.net/browse/IOCOM-2656)] BottomSheet implementation for closing the SEND AAR flow ([#7454](https://github.com/pagopa/io-app/issues/7454)) ([da2d03f](https://github.com/pagopa/io-app/commit/da2d03f731ca0141ae7f951b4713e41be4c285f8))
* [[IOCOM-2653](https://pagopa.atlassian.net/browse/IOCOM-2653)] Change text on the Alert of the timeline of the SEND bottom sheet ([#7460](https://github.com/pagopa/io-app/issues/7460)) ([c935488](https://github.com/pagopa/io-app/commit/c9354886e64d20f1b87b37da9f678d5d8b7f144e))
* [[IOCOM-2657](https://pagopa.atlassian.net/browse/IOCOM-2657)] Selectors for SEND CDN Data ([#7458](https://github.com/pagopa/io-app/issues/7458)) ([32e0ecc](https://github.com/pagopa/io-app/commit/32e0ecc05df1997fbaf003e5d0df4a7e5a11c421))
* [[IOCOM-2663](https://pagopa.atlassian.net/browse/IOCOM-2663)] SEND AAR payment filtering ([#7464](https://github.com/pagopa/io-app/issues/7464)) ([f3bd5b6](https://github.com/pagopa/io-app/commit/f3bd5b608b55c0fd5b1be6bca5d3c6b40b99586c))
* [[IOPAE-2002](https://pagopa.atlassian.net/browse/IOPAE-2002)] Add `sessionId` param to institutions search ([#7434](https://github.com/pagopa/io-app/issues/7434)) ([3943dba](https://github.com/pagopa/io-app/commit/3943dbad17011157fd6c0dc9d86bb6764e5fd97d))


### Bug Fixes

* [[IOCOM-2666](https://pagopa.atlassian.net/browse/IOCOM-2666)] Save `mandateId` upon AAR retrieval ([#7473](https://github.com/pagopa/io-app/issues/7473)) ([79bdfc9](https://github.com/pagopa/io-app/commit/79bdfc94ebe8fd695f5b59b0156945cce1ddb5e5))


### Chores

* **IT Wallet:** [[SIW-3126](https://pagopa.atlassian.net/browse/SIW-3126)] ITW Offline Banner removal ([#7451](https://github.com/pagopa/io-app/issues/7451)) ([ef1c4fd](https://github.com/pagopa/io-app/commit/ef1c4fde11779cd0eb8f185ca8d6ed1bd075efba))
* **IT Wallet:** [[SIW-3134](https://pagopa.atlassian.net/browse/SIW-3134)] Add chevron for credential with `onPress` property in `ItwOnboardingModuleCredential` ([#7469](https://github.com/pagopa/io-app/issues/7469)) ([9c2eeb9](https://github.com/pagopa/io-app/commit/9c2eeb996ac46e75f079952574b1414efd7e0dea))
* [[IOAPPX-504](https://pagopa.atlassian.net/browse/IOAPPX-504)] Remove unused dependencies ([#7245](https://github.com/pagopa/io-app/issues/7245)) ([8de2e78](https://github.com/pagopa/io-app/commit/8de2e78ed37e003906ffdfaed2a134a9853a5b84)), closes [/github.com/pagopa/io-app/blob/d8a21ed69d1acd6ed6a5c07590f068454e99e0c9/yarn.lock#L11966](https://github.com/pagopa//github.com/pagopa/io-app/blob/d8a21ed69d1acd6ed6a5c07590f068454e99e0c9/yarn.lock/issues/L11966) [readme-ov-file#for-react-native-v0721](https://github.com/pagopa/readme-ov-file/issues/for-react-native-v0721)
* [[IOBP-2061](https://pagopa.atlassian.net/browse/IOBP-2061)] Add IDPay scan screen remote feature flag ([#7471](https://github.com/pagopa/io-app/issues/7471)) ([ddf564c](https://github.com/pagopa/io-app/commit/ddf564cd1ff82aa8875457cdb1efe842ea022521))

## [3.16.0-rc.7](https://github.com/pagopa/io-app/compare/3.16.0-rc.6...3.16.0-rc.7) (2025-10-10)


### Bug Fixes

* **IT Wallet:** [[SIW-3125](https://pagopa.atlassian.net/browse/SIW-3125)] Fix eid survey link ([#7466](https://github.com/pagopa/io-app/issues/7466)) ([680c17e](https://github.com/pagopa/io-app/commit/680c17e4b730ee0e258b3f69a2bfd19c8fe32028))

## [3.16.0-rc.6](https://github.com/pagopa/io-app/compare/3.16.0-rc.5...3.16.0-rc.6) (2025-10-09)


### Features

* **IT Wallet:** [[SIW-3125](https://pagopa.atlassian.net/browse/SIW-3125)] Add eID reissuance qualtrics survey ([#7456](https://github.com/pagopa/io-app/issues/7456)) ([9f28ccd](https://github.com/pagopa/io-app/commit/9f28ccdeb04b6a8a8842c27d97a3ff50e8578f18))
* [[IOCOM-2550](https://pagopa.atlassian.net/browse/IOCOM-2550)] Send AAR attachment download ([#7430](https://github.com/pagopa/io-app/issues/7430)) ([9a997cd](https://github.com/pagopa/io-app/commit/9a997cdeb61762bf6369cae4c238a7fd7c713d7b))
* [[IOCOM-2661](https://pagopa.atlassian.net/browse/IOCOM-2661)] Universal/App Links for SEND UAT and PROD environments ([#7457](https://github.com/pagopa/io-app/issues/7457)) ([489a7b5](https://github.com/pagopa/io-app/commit/489a7b5a20507dd2f0066016d0639ce5d029fd30))


### Bug Fixes

* [[IOBP-2028](https://pagopa.atlassian.net/browse/IOBP-2028)] Upgrade `react-native-webview` to support Google Pay payments ([#7462](https://github.com/pagopa/io-app/issues/7462)) ([71a4fd0](https://github.com/pagopa/io-app/commit/71a4fd03db5b7a737c70bc9ce1c2dad59972027e))
* [[IOPID-3426](https://pagopa.atlassian.net/browse/IOPID-3426)] Auth modal Android back navigation handler ([#7360](https://github.com/pagopa/io-app/issues/7360)) ([0ab1548](https://github.com/pagopa/io-app/commit/0ab1548ebc82cea96ae37592fbeaa6270b32315e))
* **IT Wallet:** [[SIW-3093](https://pagopa.atlassian.net/browse/SIW-3093)] Inconsistencies in the IT Wallet activation flow ([#7428](https://github.com/pagopa/io-app/issues/7428)) ([d70f032](https://github.com/pagopa/io-app/commit/d70f0327974a290c150b5ddf0bc182154b884191))
* **IT Wallet:** [[SIW-3110](https://pagopa.atlassian.net/browse/SIW-3110)] Skip `FocusAwareStatusBar` render if status alerts are present ([#7453](https://github.com/pagopa/io-app/issues/7453)) ([484c5bc](https://github.com/pagopa/io-app/commit/484c5bc3c55b890ab8a2f4cc36e79a4541a8184c))


### Chores

* [[IOBP-2055](https://pagopa.atlassian.net/browse/IOBP-2055)] Update IDPay specs ([#7455](https://github.com/pagopa/io-app/issues/7455)) ([3429391](https://github.com/pagopa/io-app/commit/3429391c4b1526216ad07521ff8a3b7534db4d18))
* [[IOPLT-1354](https://pagopa.atlassian.net/browse/IOPLT-1354)] Bypass Sentry sampling on PDF rendering errors ([#7459](https://github.com/pagopa/io-app/issues/7459)) ([4aa84ba](https://github.com/pagopa/io-app/commit/4aa84ba7dc91440cdb7dd4d29ba6ee85d165269e))

## [3.16.0-rc.5](https://github.com/pagopa/io-app/compare/3.16.0-rc.4...3.16.0-rc.5) (2025-10-08)


### Features

* **IT Wallet:** [[SIW-2987](https://pagopa.atlassian.net/browse/SIW-2987)] New Identification screen design ([#7404](https://github.com/pagopa/io-app/issues/7404)) ([228b28d](https://github.com/pagopa/io-app/commit/228b28d79321bdcf76d287bc042404407aade537))
* **IT Wallet:** [[SIW-3107](https://pagopa.atlassian.net/browse/SIW-3107)] Validity alert for new ITW credentials ([#7438](https://github.com/pagopa/io-app/issues/7438)) ([72a2fd5](https://github.com/pagopa/io-app/commit/72a2fd516fc448bffc6d31b4da4f3e049694d303))


### Bug Fixes

* **IT Wallet:** [[SIW-3079](https://pagopa.atlassian.net/browse/SIW-3079),[SIW-3109](https://pagopa.atlassian.net/browse/SIW-3109)] Improve claims render during Proximity presentation online/offline ([#7429](https://github.com/pagopa/io-app/issues/7429)) ([609caaa](https://github.com/pagopa/io-app/commit/609caaa8a686a9714874ada447a74461aa47e329))
* **IT Wallet:** [[SIW-3095](https://pagopa.atlassian.net/browse/SIW-3095)] Fix navigation in remote & proximity flows (online/offline)  ([#7441](https://github.com/pagopa/io-app/issues/7441)) ([cd9685f](https://github.com/pagopa/io-app/commit/cd9685f36b9b47e2b329e088f9fc1026a545533d))
* [[IOBP-2054](https://pagopa.atlassian.net/browse/IOBP-2054)] Countdown progressbar barcode IDPay on Android devices ([#7447](https://github.com/pagopa/io-app/issues/7447)) ([655f389](https://github.com/pagopa/io-app/commit/655f3893bf709343568134cef78f7d22808726a9))


### Chores

* **IT Wallet:** [[SIW-3133](https://pagopa.atlassian.net/browse/SIW-3133)] Copy auth source ([#7449](https://github.com/pagopa/io-app/issues/7449)) ([3770dbc](https://github.com/pagopa/io-app/commit/3770dbce750ce67856a7d58cff2d52a5b0d10403))

## [3.16.0-rc.4](https://github.com/pagopa/io-app/compare/3.16.0-rc.3...3.16.0-rc.4) (2025-10-07)


### Chores

* [[IOBP-2044](https://pagopa.atlassian.net/browse/IOBP-2044)] Handle in waiting list IDPay onboarding status ([#7445](https://github.com/pagopa/io-app/issues/7445)) ([c9edaf3](https://github.com/pagopa/io-app/commit/c9edaf3db5a627325148022795ad80a476bcea4b))

## [3.16.0-rc.3](https://github.com/pagopa/io-app/compare/3.16.0-rc.2...3.16.0-rc.3) (2025-10-06)


### Features

* [[IOPID-3360](https://pagopa.atlassian.net/browse/IOPID-3360)] add tracking on ingress screen offline wallet banner  ([#7437](https://github.com/pagopa/io-app/issues/7437)) ([988f6c5](https://github.com/pagopa/io-app/commit/988f6c5380529fff7c08e20d1023339b4ea2b02b)), closes [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dR75-R77](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dR75-R77) [/#diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL88-R93](https://github.com/pagopa///issues/diff-e1e05e98e259867744fc0cefa89762aaa81bd57a6d4bd1ae63b3eb2719660e1dL88-R93)
* [[IOPLT-1339](https://pagopa.atlassian.net/browse/IOPLT-1339)] Adds mixpanel events on Remote banners ([#7419](https://github.com/pagopa/io-app/issues/7419)) ([4f9c63d](https://github.com/pagopa/io-app/commit/4f9c63d83109edd87fce6ef82376f5d5ab84fbd8))


### Bug Fixes

* [[IOCOM-2600](https://pagopa.atlassian.net/browse/IOCOM-2600)] Hide payment expiration date from `ModulePaymentNotice` ([#7392](https://github.com/pagopa/io-app/issues/7392)) ([303a08c](https://github.com/pagopa/io-app/commit/303a08cf88ece651b060b445f04454efec0c59b9)), closes [/github.com/pagopa/io-app/blob/ef897cbab8cf01e4132b62e2e40b781e585778b3/ts/features/messages/components/MessageDetail/MessagePaymentItem.tsx#L119](https://github.com/pagopa//github.com/pagopa/io-app/blob/ef897cbab8cf01e4132b62e2e40b781e585778b3/ts/features/messages/components/MessageDetail/MessagePaymentItem.tsx/issues/L119)
* [[IOPID-3425](https://pagopa.atlassian.net/browse/IOPID-3425)] in Active session login flow on push notifications and error SESSION_CORRUPTED ([#7435](https://github.com/pagopa/io-app/issues/7435)) ([c0b3425](https://github.com/pagopa/io-app/commit/c0b3425b5aa5fd046b284ef00faa5fb9a4b9064f))

## [3.16.0-rc.2](https://github.com/pagopa/io-app/compare/3.16.0-rc.1...3.16.0-rc.2) (2025-10-03)


### Features

* **IT Wallet:** [[SIW-3072](https://pagopa.atlassian.net/browse/SIW-3072)] Add CIE card preparation screen ([#7405](https://github.com/pagopa/io-app/issues/7405)) ([33b59ab](https://github.com/pagopa/io-app/commit/33b59abf465ac1fc77e9d65bc2078ba113dca2c6))
* [[IOCOM-2554](https://pagopa.atlassian.net/browse/IOCOM-2554),[IOCOM-2551](https://pagopa.atlassian.net/browse/IOCOM-2551)] Implementation of KO error screen for non-recipient user ([#7385](https://github.com/pagopa/io-app/issues/7385)) ([614d6ae](https://github.com/pagopa/io-app/commit/614d6ae67c4659055e5dbe7b634e950f731c15cf))


### Bug Fixes

* [[IOBP-2038](https://pagopa.atlassian.net/browse/IOBP-2038)] Set deviceId to the CdC url only if mixpanel enabled ([#7436](https://github.com/pagopa/io-app/issues/7436)) ([6b2a04c](https://github.com/pagopa/io-app/commit/6b2a04cacfd64157d82bf4fa41ab69c99de61099))
* **IT Wallet:** [[SIW-3034](https://pagopa.atlassian.net/browse/SIW-3034),[SIW-3054](https://pagopa.atlassian.net/browse/SIW-3054),[SIW-3071](https://pagopa.atlassian.net/browse/SIW-3071)] Fix IT Wallet Mixpanel Events ([#7403](https://github.com/pagopa/io-app/issues/7403)) ([8e2dcc7](https://github.com/pagopa/io-app/commit/8e2dcc72839d8a3d509943a389656a27bf87be10))

## [3.16.0-rc.1](https://github.com/pagopa/io-app/compare/3.16.0-rc.0...3.16.0-rc.1) (2025-10-02)


### Features

* **IT Wallet:** [[SIW-2948](https://pagopa.atlassian.net/browse/SIW-2948)] Update Mixpanel event tracking for the CIE card reading process ([#7407](https://github.com/pagopa/io-app/issues/7407)) ([3fdc113](https://github.com/pagopa/io-app/commit/3fdc113f1b01a40c667195939ea3d53e0d088ca7))

## [3.16.0-rc.0](https://github.com/pagopa/io-app/compare/3.15.0-rc.2...3.16.0-rc.0) (2025-10-02)


### Features

* **IT Wallet:** [[SIW-3011](https://pagopa.atlassian.net/browse/SIW-3011)] Transparent credentials reissuing during eID reissuance ([#7383](https://github.com/pagopa/io-app/issues/7383)) ([acdea38](https://github.com/pagopa/io-app/commit/acdea385e8f35977d0f386cee7ed0a9e001da02d))
* **IT Wallet:** [[SIW-3061](https://pagopa.atlassian.net/browse/SIW-3061)] Add CIE's CAN input screen ([#7400](https://github.com/pagopa/io-app/issues/7400)) ([4506cba](https://github.com/pagopa/io-app/commit/4506cbacac940cd8e8fbeaa7a0b05ddf3e69ad85))


### Bug Fixes

* [[IOPLT-1359](https://pagopa.atlassian.net/browse/IOPLT-1359)] Restore header padding on sections without banner ([#7425](https://github.com/pagopa/io-app/issues/7425)) ([e8ccb50](https://github.com/pagopa/io-app/commit/e8ccb50b8157a4e4444cfea34cc660aef5aa1ed4))
* **IT Wallet:** [[SIW-3084](https://pagopa.atlassian.net/browse/SIW-3084)] Update copy related to IT-Wallet ID ([#7421](https://github.com/pagopa/io-app/issues/7421)) ([c369f29](https://github.com/pagopa/io-app/commit/c369f29d96d86018bdacb5a9654e0439f758315f))
* **IT Wallet:** [[SIW-3092](https://pagopa.atlassian.net/browse/SIW-3092)] Wait for integrity service before getting the wallet attestation in remote presentation ([#7414](https://github.com/pagopa/io-app/issues/7414)) ([21e5881](https://github.com/pagopa/io-app/commit/21e58812426d8f85c3a6d741378ccce2661fa270))
* **IT Wallet:** [[SIW-3104](https://pagopa.atlassian.net/browse/SIW-3104)] Fix incorrect spacing in credential's issuer trust screen ([#7422](https://github.com/pagopa/io-app/issues/7422)) ([cca9180](https://github.com/pagopa/io-app/commit/cca9180cad21950402522d462751df5e5af1cee1))
* **IT Wallet:** [[SIW-3105](https://pagopa.atlassian.net/browse/SIW-3105)] Fix navigation to credentials' catalog after PID issuance ([#7423](https://github.com/pagopa/io-app/issues/7423)) ([69ae176](https://github.com/pagopa/io-app/commit/69ae176105ca32532e0360f45f830700884ba71e))
* [[IOBP-2035](https://pagopa.atlassian.net/browse/IOBP-2035)] Receipts banner error padding ([#7426](https://github.com/pagopa/io-app/issues/7426)) ([3ff6b9b](https://github.com/pagopa/io-app/commit/3ff6b9b9a261217b5994a45b49b5b49940ff2a7a))
* **IT Wallet:** [[SIW-3989](https://pagopa.atlassian.net/browse/SIW-3989)] Remove "Recommended" badge from CIE+PIN identification method ([#7416](https://github.com/pagopa/io-app/issues/7416)) ([6ee0d65](https://github.com/pagopa/io-app/commit/6ee0d65657ca1b4dfa72713e2f296bca0be8f8fd))
* [[IOBP-2014](https://pagopa.atlassian.net/browse/IOBP-2014)] IDPay update FF selector condition ([#7391](https://github.com/pagopa/io-app/issues/7391)) ([18e32fc](https://github.com/pagopa/io-app/commit/18e32fc2c034b389c49655213617d2bd09e73635))
* [[IOPLT-1341](https://pagopa.atlassian.net/browse/IOPLT-1341)] Fix the dark mode for all RN modals ([#7386](https://github.com/pagopa/io-app/issues/7386)) ([5c967a9](https://github.com/pagopa/io-app/commit/5c967a9bbec05a83f976affd1f84f1567f32cc8a))


### Chores

* [[IOBP-2034](https://pagopa.atlassian.net/browse/IOBP-2034)] Scroll to top when CdC onboarding with FIMS starts ([#7427](https://github.com/pagopa/io-app/issues/7427)) ([011fabf](https://github.com/pagopa/io-app/commit/011fabfb7aff48db53bbab6a53012221c3d91204))
* **IT Wallet:** [[SIW-3003](https://pagopa.atlassian.net/browse/SIW-3003)] Check `verification` claim for mdoc credentials ([#7395](https://github.com/pagopa/io-app/issues/7395)) ([583d5d6](https://github.com/pagopa/io-app/commit/583d5d6e92827b6f632126fb00e4a62c8eadb58c))
* **IT Wallet:** [[SIW-3048](https://pagopa.atlassian.net/browse/SIW-3048)] Add new Documenti su IO activation fallback screen ([#7409](https://github.com/pagopa/io-app/issues/7409)) ([647f93b](https://github.com/pagopa/io-app/commit/647f93b7321d5128a39fea4ebb9dd6ace5e08cd0))
* **IT Wallet:** [[SIW-3083](https://pagopa.atlassian.net/browse/SIW-3083)] Rename "Residenza" to "Attestato di residenza" ([#7420](https://github.com/pagopa/io-app/issues/7420)) ([0bdf885](https://github.com/pagopa/io-app/commit/0bdf885f37561a7ac811b08263575fd30d6ac5c0))
* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] Add `send-slack-notification` on Zendesk trigger `workflow` on its own `job` ([#7418](https://github.com/pagopa/io-app/issues/7418)) ([301d887](https://github.com/pagopa/io-app/commit/301d8874bbddd86f65e9f86023a0823bf2a98ff9))
* [[IOBP-2009](https://pagopa.atlassian.net/browse/IOBP-2009)] IDPay copy update ([#7384](https://github.com/pagopa/io-app/issues/7384)) ([c058ebe](https://github.com/pagopa/io-app/commit/c058ebec22f848058db786deaf0bd25c23acdcb4))
* [[IOBP-2025](https://pagopa.atlassian.net/browse/IOBP-2025)] Dark mode logo for bonus hero image ([#7399](https://github.com/pagopa/io-app/issues/7399)) ([92ed2a4](https://github.com/pagopa/io-app/commit/92ed2a4bf2e6068a4ddd79eb3c413ec0ac050ad1))
* [[IOPID-3449](https://pagopa.atlassian.net/browse/IOPID-3449)] Add Zendesk trigger manager workflow ([#7411](https://github.com/pagopa/io-app/issues/7411)) ([1e06c4a](https://github.com/pagopa/io-app/commit/1e06c4aef81095ede309b162b67568277e1e8787))
* [[IOPLT-1329](https://pagopa.atlassian.net/browse/IOPLT-1329)] Update `react-native-skia` + Ensure smoother animation playback on 120hz displays ([#7377](https://github.com/pagopa/io-app/issues/7377)) ([2571f91](https://github.com/pagopa/io-app/commit/2571f916a3c5370c962f20c228dafb297f832b9c))
* **IT Wallet:** [[SIW-3077](https://pagopa.atlassian.net/browse/SIW-3077)] Fix copy for "Documenti su IO" ([#7410](https://github.com/pagopa/io-app/issues/7410)) ([a8b30f4](https://github.com/pagopa/io-app/commit/a8b30f4707cd87522028672e38b269aa76e71b19))
* **release:** 3.15.0-rc.3 ([645bd3e](https://github.com/pagopa/io-app/commit/645bd3e0b0b0fc7cfb811997f250a834c7f9d12d))

## [3.15.0-rc.3](https://github.com/pagopa/io-app/compare/3.15.0-rc.1...3.15.0-rc.3) (2025-09-29)


### Bug Fixes

* **IT Wallet:** [[SIW-3989](https://pagopa.atlassian.net/browse/SIW-3989)] Remove "Recommended" badge from CIE+PIN identification method ([#7416](https://github.com/pagopa/io-app/issues/7416)) ([583551c](https://github.com/pagopa/io-app/commit/583551c67516ff1934afc1d0ab6ca9978b23c6a2))


### Chores

* **IT Wallet:** [[SIW-3077](https://pagopa.atlassian.net/browse/SIW-3077)] Fix copy for "Documenti su IO" ([#7410](https://github.com/pagopa/io-app/issues/7410)) ([99cde20](https://github.com/pagopa/io-app/commit/99cde20c181464fdaaa4efa852f973387097356b))
* **release:** 3.15.0-rc.2 ([1eca5d1](https://github.com/pagopa/io-app/commit/1eca5d1c38cff8f88189f970160e1a58639f6c3f))

## [3.15.0-rc.2](https://github.com/pagopa/io-app/compare/3.15.0-rc.1...3.15.0-rc.2) (2025-09-26)


### Features

* **IT Wallet:** [[SIW-3060](https://pagopa.atlassian.net/browse/SIW-3060)] Add CIE preparation screen for CAN ([#7398](https://github.com/pagopa/io-app/issues/7398)) ([f120712](https://github.com/pagopa/io-app/commit/f12071269cc6874b0de51f20425adf464edba11d)), closes [1#diff-2a2cc635f26942545dea3c3355f1f13368bf78610156f929b794b56d913e4a8](https://github.com/pagopa/1/issues/diff-2a2cc635f26942545dea3c3355f1f13368bf78610156f929b794b56d913e4a8)


### Chores

* **IT Wallet:** [[SIW-2866](https://pagopa.atlassian.net/browse/SIW-2866)] Add new CIE SDK in L2 identification flow ([#7273](https://github.com/pagopa/io-app/issues/7273)) ([76d76e2](https://github.com/pagopa/io-app/commit/76d76e2663ae1a738689e4e8a536c04269c2b336))

## [3.15.0-rc.1](https://github.com/pagopa/io-app/compare/3.15.0-rc.0...3.15.0-rc.1) (2025-09-26)


### Chores

* [[IOPID-3444](https://pagopa.atlassian.net/browse/IOPID-3444),[IOPID-3445](https://pagopa.atlassian.net/browse/IOPID-3445)] Refactor login headers logic and fix undefined header in test login ([#7396](https://github.com/pagopa/io-app/issues/7396)) ([d0f6fa6](https://github.com/pagopa/io-app/commit/d0f6fa69388ecbbb02bc582a209ac77d386ea815))

## [3.15.0-rc.0](https://github.com/pagopa/io-app/compare/3.14.0-rc.2...3.15.0-rc.0) (2025-09-25)


### Bug Fixes

* [[IOPLT-1348](https://pagopa.atlassian.net/browse/IOPLT-1348)] Fix `LoadingScreenContent` loose spacing ([#7401](https://github.com/pagopa/io-app/issues/7401)) ([d52899b](https://github.com/pagopa/io-app/commit/d52899bc9f19c6e05b9f8f0f87f82d345377af54))


### Chores

* [[IOPLT-1342](https://pagopa.atlassian.net/browse/IOPLT-1342)] Remove `react-native-responsive-screen` ([#7390](https://github.com/pagopa/io-app/issues/7390)) ([54d731b](https://github.com/pagopa/io-app/commit/54d731bdd038dc811b32d791e1863006db6ace67))
* **release:** 3.14.0-rc.3 ([6af667d](https://github.com/pagopa/io-app/commit/6af667d9ffc90e448a4e77083859d77fdae291a8))
* [[IOPID-2929](https://pagopa.atlassian.net/browse/IOPID-2929)] Active Session Login: Spid Flow ([#7376](https://github.com/pagopa/io-app/issues/7376)) ([aeab171](https://github.com/pagopa/io-app/commit/aeab17161f67362926654a2a1e8f48dc29b9916c))

## [3.14.0-rc.3](https://github.com/pagopa/io-app/compare/3.13.0-rc.10...3.14.0-rc.3) (2025-09-25)


### Bug Fixes

* [[IOBP-2017](https://pagopa.atlassian.net/browse/IOBP-2017)] CGN wrong header display ([#7394](https://github.com/pagopa/io-app/issues/7394)) ([0a7edab](https://github.com/pagopa/io-app/commit/0a7edabfd236bf8895d74e66402863ff97398a67))
* [[IOCOM-2617](https://pagopa.atlassian.net/browse/IOCOM-2617)] removal of SEND AAR flow  feature flag check for phase 1 ([#7393](https://github.com/pagopa/io-app/issues/7393)) ([c06aea6](https://github.com/pagopa/io-app/commit/c06aea61e5261d2626081caf15f1a359579a6249))


### Chores

* **release:** 3.14.0-rc.2 ([d11a503](https://github.com/pagopa/io-app/commit/d11a50335484c6e33f741c62cae0a6b9bc77b190))

## [3.14.0-rc.2](https://github.com/pagopa/io-app/compare/3.14.0-rc.1...3.14.0-rc.2) (2025-09-24)


### Features

* **IT Wallet:** [[SIW-2356](https://pagopa.atlassian.net/browse/SIW-2356),[SIW-3001](https://pagopa.atlassian.net/browse/SIW-3001),[SIW-3053](https://pagopa.atlassian.net/browse/SIW-3053)] Dedicated error message for an outdated IPZS driver’s license notification ([#7378](https://github.com/pagopa/io-app/issues/7378)) ([d401267](https://github.com/pagopa/io-app/commit/d401267fd9919afb1f9042771053eef6535a51b7))
* **IT Wallet:** [[SIW-2827](https://pagopa.atlassian.net/browse/SIW-2827)] View the available authentication methods to reactivate Documents on IO ([#7338](https://github.com/pagopa/io-app/issues/7338)) ([a8946df](https://github.com/pagopa/io-app/commit/a8946dfeefda70dd3800009b39d501eb93dd7aac))
* **IT Wallet:** [[SIW-2928](https://pagopa.atlassian.net/browse/SIW-2928)] Add haptic feedback for CIE read flow ([#7380](https://github.com/pagopa/io-app/issues/7380)) ([cf85f80](https://github.com/pagopa/io-app/commit/cf85f80ac0ccd981abf1386c157fd7a0281c8bde))


### Bug Fixes

* [[IOBP-2017](https://pagopa.atlassian.net/browse/IOBP-2017)] CGN wrong header display ([#7394](https://github.com/pagopa/io-app/issues/7394)) ([6997e96](https://github.com/pagopa/io-app/commit/6997e9603a38719e94d428fe1b01de0e8cffe117))
* **IT Wallet:** [[SIW-3051](https://pagopa.atlassian.net/browse/SIW-3051)] Fix `parseCredentialSdJwt` to support nested optional claims ([#7388](https://github.com/pagopa/io-app/issues/7388)) ([57a1721](https://github.com/pagopa/io-app/commit/57a1721619c710ae5274591e7f9e23ded56a6657))
* [[IOCOM-2617](https://pagopa.atlassian.net/browse/IOCOM-2617)] removal of SEND AAR flow  feature flag check for phase 1 ([#7393](https://github.com/pagopa/io-app/issues/7393)) ([614e0b9](https://github.com/pagopa/io-app/commit/614e0b97668ebae5d19854d55b41fadd35571744))

## [3.14.0-rc.1](https://github.com/pagopa/io-app/compare/3.14.0-rc.0...3.14.0-rc.1) (2025-09-24)

## [3.14.0-rc.0](https://github.com/pagopa/io-app/compare/3.13.0-rc.10...3.14.0-rc.0) (2025-09-24)


### Features

* **IT Wallet:** [[SIW-2759](https://pagopa.atlassian.net/browse/SIW-2759)] Add simplified ITW activation flow ([#7362](https://github.com/pagopa/io-app/issues/7362)) ([0ad1e9f](https://github.com/pagopa/io-app/commit/0ad1e9f04c4f5bd730c7712af88d5b303f48a451))
* **IT Wallet:** [[SIW-2945](https://pagopa.atlassian.net/browse/SIW-2945)] Add IT Wallet settings screen ([#7355](https://github.com/pagopa/io-app/issues/7355)) ([70bb278](https://github.com/pagopa/io-app/commit/70bb27818b2e662d5efbf351009eb9bdf04380b3))


### Bug Fixes

* **IT Wallet:** [[SIW-3040](https://pagopa.atlassian.net/browse/SIW-3040)] Inverts QR Codes colors to improve readability when dark mode is active ([#7382](https://github.com/pagopa/io-app/issues/7382)) ([066ee8c](https://github.com/pagopa/io-app/commit/066ee8c43d0fa7bba2f1144b4968d7a4e45df50a))
* [[IOPAE-1730](https://pagopa.atlassian.net/browse/IOPAE-1730)] Add accessibility `header` role to `EmptyState` ([#7374](https://github.com/pagopa/io-app/issues/7374)) ([d2aa08a](https://github.com/pagopa/io-app/commit/d2aa08ac7d278a0e6ce49a29ef51e3325edd83fc))

## [3.13.0-rc.10](https://github.com/pagopa/io-app/compare/3.13.0-rc.9...3.13.0-rc.10) (2025-09-18)


### Features

* [[IOPID-2649](https://pagopa.atlassian.net/browse/IOPID-2649)] Remove `cie_id` FF definition from the generated content definition file  ([#7357](https://github.com/pagopa/io-app/issues/7357)) ([4c77084](https://github.com/pagopa/io-app/commit/4c77084d885ba117b224937b010973ffd9d5d903))


### Bug Fixes

* **IT Wallet:** [[SIW-3005](https://pagopa.atlassian.net/browse/SIW-3005)] Fix offline wallet header for `session_expired` access reason ([#7373](https://github.com/pagopa/io-app/issues/7373)) ([f79c4b6](https://github.com/pagopa/io-app/commit/f79c4b6d1d81da9066ce3e2367730fb5b73c9ae8))

## [3.13.0-rc.9](https://github.com/pagopa/io-app/compare/3.13.0-rc.8...3.13.0-rc.9) (2025-09-18)


### Features

* **IT Wallet:** [[SIW-2949](https://pagopa.atlassian.net/browse/SIW-2949)] Add Residency to Mixpanel tracking ([#7370](https://github.com/pagopa/io-app/issues/7370)) ([4873334](https://github.com/pagopa/io-app/commit/48733343e308ab3caf6e6dfdb28f9d384607b7d3))
* [[IOCOM-2548](https://pagopa.atlassian.net/browse/IOCOM-2548),[IOCOM-2591](https://pagopa.atlassian.net/browse/IOCOM-2591)] SEND AAR master saga implementation and basic loading screen ([#7350](https://github.com/pagopa/io-app/issues/7350)) ([9193cb7](https://github.com/pagopa/io-app/commit/9193cb73ef3f8c0d199efe0721ffcbb346d53f78))
* **IT Wallet:** [[SIW-2707](https://pagopa.atlassian.net/browse/SIW-2707)] Add Residency credential ([#7332](https://github.com/pagopa/io-app/issues/7332)) ([a557973](https://github.com/pagopa/io-app/commit/a55797342637212d4c43f73680dbb53514bad03f))
* **IT Wallet:** [[SIW-2793](https://pagopa.atlassian.net/browse/SIW-2793)] ED and EE credentials mixpanel tracking ([#7344](https://github.com/pagopa/io-app/issues/7344)) ([44bc669](https://github.com/pagopa/io-app/commit/44bc6696176329a3891b3f6151f82e72ce94b45b))
* **IT Wallet:** [[SIW-2850](https://pagopa.atlassian.net/browse/SIW-2850)] Introduce an intermediate screen after a 5-second wait ([#7324](https://github.com/pagopa/io-app/issues/7324)) ([657d849](https://github.com/pagopa/io-app/commit/657d849001cf42d04ddf7b93c533733215f48695))
* **IT Wallet:** [[SIW-2909](https://pagopa.atlassian.net/browse/SIW-2909)] Mixpanel tracking for V3 credentials ([#7316](https://github.com/pagopa/io-app/issues/7316)) ([011daed](https://github.com/pagopa/io-app/commit/011daed8b8e050c7a25fb2666875f57e78da2549))
* **IT Wallet:** [[SIW-2927](https://pagopa.atlassian.net/browse/SIW-2927)] Add temporary ItwCredentialAuthSource to display new credentials `authSource` ([#7352](https://github.com/pagopa/io-app/issues/7352)) ([3aefbb3](https://github.com/pagopa/io-app/commit/3aefbb38cdd7e694702d0ede05d68d943908c489))
* **IT Wallet:** [[SIW-2934](https://pagopa.atlassian.net/browse/SIW-2934)] Improve non-federated entity detection while checking trust federation ([#7358](https://github.com/pagopa/io-app/issues/7358)) ([aa7c4ca](https://github.com/pagopa/io-app/commit/aa7c4caebffc270473e76b6ab8a227824d71816d))
* **IT Wallet:** [[SIW-2988](https://pagopa.atlassian.net/browse/SIW-2988)] Refactor hidden claims to support nested credentials ([#7364](https://github.com/pagopa/io-app/issues/7364)) ([938be6b](https://github.com/pagopa/io-app/commit/938be6bb4f86eac1015cdeaece7d4f817cc73bfb))
* [[IOBP-1949](https://pagopa.atlassian.net/browse/IOBP-1949)] IDPay detail Mixpanel events ([#7341](https://github.com/pagopa/io-app/issues/7341)) ([6c01f29](https://github.com/pagopa/io-app/commit/6c01f299f1c6729b158779d6350c67eb0a4f3778))


### Bug Fixes

* **IT Wallet:** [[SIW-2981](https://pagopa.atlassian.net/browse/SIW-2981)] Request mDL credentials sequentially to bypass async issuance problems ([#7366](https://github.com/pagopa/io-app/issues/7366)) ([4c410b4](https://github.com/pagopa/io-app/commit/4c410b4a2b04990dc426fa02be73e17d156c206c))
* [[IOBP-1948](https://pagopa.atlassian.net/browse/IOBP-1948)] Android payment webview intent linking ([#7369](https://github.com/pagopa/io-app/issues/7369)) ([12ae493](https://github.com/pagopa/io-app/commit/12ae493d3496cb1c468fa8a2acfeee23e8a0897d))
* **IT Wallet:** [[SIW-2942](https://pagopa.atlassian.net/browse/SIW-2942),[SIW-2885](https://pagopa.atlassian.net/browse/SIW-2885)] Update IPZS privacy webview ([#7367](https://github.com/pagopa/io-app/issues/7367)) ([c0774dd](https://github.com/pagopa/io-app/commit/c0774dd6fa41253210b04f8101a398e34be42fd1))
* **IT Wallet:** [[SIW-2966](https://pagopa.atlassian.net/browse/SIW-2966)] eID/PID issuing events property tracking ([#7353](https://github.com/pagopa/io-app/issues/7353)) ([0d48c99](https://github.com/pagopa/io-app/commit/0d48c99ac9e8b6ac03873188bcaa159387c0ca40))
* [[IOBP-1993](https://pagopa.atlassian.net/browse/IOBP-1993)] Disable CGN landing page webview caching ([#7365](https://github.com/pagopa/io-app/issues/7365)) ([66af742](https://github.com/pagopa/io-app/commit/66af74203cc11a76d0c098166b743c183f3ca624))
* **IT Wallet:** [[SIW-2991](https://pagopa.atlassian.net/browse/SIW-2991)] Fix bottom margin in credential details screen ([#7361](https://github.com/pagopa/io-app/issues/7361)) ([2386c48](https://github.com/pagopa/io-app/commit/2386c48c39813e6c648f851f3f3287329bd135c3))
* [[IOPID-3403](https://pagopa.atlassian.net/browse/IOPID-3403),[IOPID-3404](https://pagopa.atlassian.net/browse/IOPID-3404),[IOPID-3419](https://pagopa.atlassian.net/browse/IOPID-3419)] `javax.net.ssl.SSLHandshakeException` on different SDK provider and iOS Crash ([#7359](https://github.com/pagopa/io-app/issues/7359)) ([00b92d3](https://github.com/pagopa/io-app/commit/00b92d3f240ec0561f8facb9eff5d95fe324c46c))
* **IT Wallet:** [[SIW-3000](https://pagopa.atlassian.net/browse/SIW-3000)] Fix header top margin within credential details screen ([#7363](https://github.com/pagopa/io-app/issues/7363)) ([1e95750](https://github.com/pagopa/io-app/commit/1e957507d5946299b8a16754d06bb9d28b2af448))


### Chores

* [[IOBP-1901](https://pagopa.atlassian.net/browse/IOBP-1901)] Handle new IDPay backend errors types ([#7221](https://github.com/pagopa/io-app/issues/7221)) ([a5fda52](https://github.com/pagopa/io-app/commit/a5fda5214717b6950c560fc69e81b707a0906ac4))
* [[IOBP-1969](https://pagopa.atlassian.net/browse/IOBP-1969)] Add Mixpanel events for help center CaC banner ([#7368](https://github.com/pagopa/io-app/issues/7368)) ([6cb0af6](https://github.com/pagopa/io-app/commit/6cb0af6cb5dd2760d7b0e80f77b8f2488830ca55))
* [[IOBP-1995](https://pagopa.atlassian.net/browse/IOBP-1995)] Add `ListItemInfo` with badge as top element examples ([#7371](https://github.com/pagopa/io-app/issues/7371)) ([2d65224](https://github.com/pagopa/io-app/commit/2d652244c923133f33183638143ea1235cae7af0))
* [[IOPID-3332](https://pagopa.atlassian.net/browse/IOPID-3332)] Update active session login flow with final error code and header name ([#7340](https://github.com/pagopa/io-app/issues/7340)) ([d512245](https://github.com/pagopa/io-app/commit/d512245666c1cefab8d20d72bc66b1cd9be59820))

## [3.13.0-rc.8](https://github.com/pagopa/io-app/compare/3.13.0-rc.7...3.13.0-rc.8) (2025-09-16)


### Chores

* **IT Wallet:** [[SIW-2961](https://pagopa.atlassian.net/browse/SIW-2961)] Store whether IT-Wallet can be activated with the simplified flow ([#7337](https://github.com/pagopa/io-app/issues/7337)) ([661f535](https://github.com/pagopa/io-app/commit/661f5356488036e10ea76c1dcea7c6428cd5aaf8))

## [3.13.0-rc.7](https://github.com/pagopa/io-app/compare/3.13.0-rc.6...3.13.0-rc.7) (2025-09-15)


### Features

* **IT Wallet:** [[SIW-2952](https://pagopa.atlassian.net/browse/SIW-2952)] Replace custom multi credential icon with DS icon ([#7351](https://github.com/pagopa/io-app/issues/7351)) ([cf5abe0](https://github.com/pagopa/io-app/commit/cf5abe0cb3d214e05f2c007cc1033dec242663a3))
* [[IOBP-1908](https://pagopa.atlassian.net/browse/IOBP-1908)] IDPay onboarding Mixpanel events ([#7333](https://github.com/pagopa/io-app/issues/7333)) ([1ff162d](https://github.com/pagopa/io-app/commit/1ff162dc048bd3638dcbc2b603553524874d1a2f))
* [[IOBP-1976](https://pagopa.atlassian.net/browse/IOBP-1976),[IOBP-1984](https://pagopa.atlassian.net/browse/IOBP-1984)] Add IDPay user waiting list statuses inside the Services home screen ([#7349](https://github.com/pagopa/io-app/issues/7349)) ([09e5a45](https://github.com/pagopa/io-app/commit/09e5a4520857a3f3abf31083b9d07edbc0979a2a))
* [[IOPID-2928](https://pagopa.atlassian.net/browse/IOPID-2928)] Active Session Login: CIE + PIN flow ([#7311](https://github.com/pagopa/io-app/issues/7311)) ([20dd433](https://github.com/pagopa/io-app/commit/20dd43329e63efc4366e5fe53e9e17e702109307))
* **IT Wallet:** [[SIW-2904](https://pagopa.atlassian.net/browse/SIW-2904)] Implement feature unavailable toast ([#7334](https://github.com/pagopa/io-app/issues/7334)) ([942347b](https://github.com/pagopa/io-app/commit/942347b28fc9e7d67ac14d922ee340c17bfb9b7c))


### Bug Fixes

* [[IOPLT-1336](https://pagopa.atlassian.net/browse/IOPLT-1336)] Remove footer gradient from `ItwPresentationDetailsScreenBase` + Fix barcode ([#7347](https://github.com/pagopa/io-app/issues/7347)) ([da04434](https://github.com/pagopa/io-app/commit/da04434da8b5d3e6b68820cbba9edc54734531bb))


### Chores

* [[IOBP-1914](https://pagopa.atlassian.net/browse/IOBP-1914)] IDPay email banner mixpanel tap events ([#7346](https://github.com/pagopa/io-app/issues/7346)) ([be01909](https://github.com/pagopa/io-app/commit/be01909a1476a22212bf3f92c0bab73a80cb5c9b))

## [3.13.0-rc.6](https://github.com/pagopa/io-app/compare/3.13.0-rc.5...3.13.0-rc.6) (2025-09-12)


### Features

* [[IOCOM-2545](https://pagopa.atlassian.net/browse/IOCOM-2545)] handlePendingMessageState refactor ([#7342](https://github.com/pagopa/io-app/issues/7342)) ([2d1d0f3](https://github.com/pagopa/io-app/commit/2d1d0f321768d6650c5f336afd982a9cf4e7cda0))


### Bug Fixes

* **IT Wallet:** [[SIW-2921](https://pagopa.atlassian.net/browse/SIW-2921),[SIW-2922](https://pagopa.atlassian.net/browse/SIW-2922),[SIW-2923](https://pagopa.atlassian.net/browse/SIW-2923)] Fix IT Wallet Mixpanel Events ([#7327](https://github.com/pagopa/io-app/issues/7327)) ([11c7ec2](https://github.com/pagopa/io-app/commit/11c7ec2ca539a259279ee4b7cf113278ed536924))
* [[IOCOM-2589](https://pagopa.atlassian.net/browse/IOCOM-2589)] Update temporary AAR swagger ([#7343](https://github.com/pagopa/io-app/issues/7343)) ([847b5de](https://github.com/pagopa/io-app/commit/847b5de6f06634eb7290039bd71f67b7facb0b85))

## [3.13.0-rc.5](https://github.com/pagopa/io-app/compare/3.13.0-rc.4...3.13.0-rc.5) (2025-09-11)


### Features

* **IT Wallet:** [[SIW-2523](https://pagopa.atlassian.net/browse/SIW-2523),[SIW-2854](https://pagopa.atlassian.net/browse/SIW-2854),[SIW-2706](https://pagopa.atlassian.net/browse/SIW-2706)] Add support for Education Degrees and Education Enrollments credentials ([#7259](https://github.com/pagopa/io-app/issues/7259)) ([2f923e2](https://github.com/pagopa/io-app/commit/2f923e2f1983e9c35458544b089c1271c976b768))
* [[IOBP-1857](https://pagopa.atlassian.net/browse/IOBP-1857)] IDPay `TOO_MANY_REQUESTS` error flow ([#7198](https://github.com/pagopa/io-app/issues/7198)) ([b1a9acc](https://github.com/pagopa/io-app/commit/b1a9accfeeaa0640649790b5f6cef042e26f5ba4))
* [[IOCOM-2585](https://pagopa.atlassian.net/browse/IOCOM-2585)] Temporary swagger for AAR phase 2 ([#7329](https://github.com/pagopa/io-app/issues/7329)) ([e9f9fa2](https://github.com/pagopa/io-app/commit/e9f9fa228ebd8b5dec63a5141f08ff055818de05))


### Bug Fixes

* [[IOPLT-1331](https://pagopa.atlassian.net/browse/IOPLT-1331)] Remove extra thick border from `PaymentCard` expired state ([#7335](https://github.com/pagopa/io-app/issues/7335)) ([2b10404](https://github.com/pagopa/io-app/commit/2b1040403d46c15577ab6e250f46b9561c49d82b))
* **IT Wallet:** [[SIW-2950](https://pagopa.atlassian.net/browse/SIW-2950)] Move `useItwStatusIconColor` outside `useMemo` ([#7330](https://github.com/pagopa/io-app/issues/7330)) ([b2043c5](https://github.com/pagopa/io-app/commit/b2043c5dc45f4498cddd49dfba63add225801413))
* [[IOPAE-1741](https://pagopa.atlassian.net/browse/IOPAE-1741)] Improve accessibility for Service Lists ([#7315](https://github.com/pagopa/io-app/issues/7315)) ([d703a93](https://github.com/pagopa/io-app/commit/d703a934b7718880b29b4d9a110e0d5d2eb7f8d1))

## [3.13.0-rc.4](https://github.com/pagopa/io-app/compare/3.13.0-rc.3...3.13.0-rc.4) (2025-09-09)


### Features

* [[IOPID-3214](https://pagopa.atlassian.net/browse/IOPID-3214)] Offline wallet: startup timeout scenario ([#7282](https://github.com/pagopa/io-app/issues/7282)) ([f0d9368](https://github.com/pagopa/io-app/commit/f0d9368b39ad88d713f7479ea4d03e9f04916994))
* [[IOPLT-1291](https://pagopa.atlassian.net/browse/IOPLT-1291)] Enable the theme switch on global app preferences ([#7290](https://github.com/pagopa/io-app/issues/7290)) ([9adcfa9](https://github.com/pagopa/io-app/commit/9adcfa9bc13f8019216597fd2d54e2b19c9ce2db)), closes [pagopa/io-app-design-system#488](https://github.com/pagopa/io-app-design-system/issues/488)


### Bug Fixes

* [[IOPLT-1290](https://pagopa.atlassian.net/browse/IOPLT-1290)] Refactor the `FCI` flow + Add support for dark mode ([#7237](https://github.com/pagopa/io-app/issues/7237)) ([6377c1b](https://github.com/pagopa/io-app/commit/6377c1ba768a520213c5e24b9f6c692e2ff20bbf))

## [3.13.0-rc.3](https://github.com/pagopa/io-app/compare/3.13.0-rc.2...3.13.0-rc.3) (2025-09-08)


### Features

* [[IOBP-1898](https://pagopa.atlassian.net/browse/IOBP-1898)] Add show merchants button when webview url present ([#7323](https://github.com/pagopa/io-app/issues/7323)) ([bc8e2f4](https://github.com/pagopa/io-app/commit/bc8e2f451dcd6b922f91397bb0145f498cc216e0))
* [[SIW-2842](https://pagopa.atlassian.net/browse/SIW-2842)] Enable IT-Wallet for whitelisted users with PID L3 ([#7260](https://github.com/pagopa/io-app/issues/7260)) ([9d0042e](https://github.com/pagopa/io-app/commit/9d0042e71ea0765c0269f126492bd5a7b8bea1d9))


### Bug Fixes

* [[IOPLT-1311](https://pagopa.atlassian.net/browse/IOPLT-1311)] Fixes link issue on markdown rendering ([#7310](https://github.com/pagopa/io-app/issues/7310)) ([5071ff3](https://github.com/pagopa/io-app/commit/5071ff3c3df2928054ee58a0951d7e2c331700bd))


### Chores

* [[IOBP-1927](https://pagopa.atlassian.net/browse/IOBP-1927)] Improved the CGN webview playground usability, added a default user agent ([#7261](https://github.com/pagopa/io-app/issues/7261)) ([d0c4336](https://github.com/pagopa/io-app/commit/d0c4336786a1d1a077d48278edd8bb28df3a07ed))

## [3.13.0-rc.2](https://github.com/pagopa/io-app/compare/3.13.0-rc.1...3.13.0-rc.2) (2025-09-05)


### Features

* **IT Wallet:** [[SIW-2851](https://pagopa.atlassian.net/browse/SIW-2851)] Add trust federation step when reiussing inside eid machine ([#7312](https://github.com/pagopa/io-app/issues/7312)) ([cf1ea96](https://github.com/pagopa/io-app/commit/cf1ea967e543d880d1a3b44f04aa27a8d0ae9459))
* [[IOCOM-2546](https://pagopa.atlassian.net/browse/IOCOM-2546)] AAR Flow State reducer ([#7314](https://github.com/pagopa/io-app/issues/7314)) ([868f141](https://github.com/pagopa/io-app/commit/868f1410d8b81b9e9b0967211ec3d8d432fe747b))
* **ci:** [[IOAPPX-505](https://pagopa.atlassian.net/browse/IOAPPX-505)] Implement change detection to trigger nightly builds ([#7267](https://github.com/pagopa/io-app/issues/7267)) ([cf852e5](https://github.com/pagopa/io-app/commit/cf852e5140cad850abf1c4bb15cc6c917f2dff5f))
* **IT Wallet:** [[SIW-2924](https://pagopa.atlassian.net/browse/SIW-2924)] Increases screen brightness when displaying presentation QRCode ([#7313](https://github.com/pagopa/io-app/issues/7313)) ([c389354](https://github.com/pagopa/io-app/commit/c38935423aa8236f6129d62ef0f171376e27e572))


### Bug Fixes

* **IT Wallet:** [[SIW-2926](https://pagopa.atlassian.net/browse/SIW-2926)] Credentials upgrade badge not showing when offline ([#7317](https://github.com/pagopa/io-app/issues/7317)) ([9e58662](https://github.com/pagopa/io-app/commit/9e586624836bd1458f323a99a0f7c022368ec6e5))
* [[IOBP-1948](https://pagopa.atlassian.net/browse/IOBP-1948)] Intent navigation on android webview ([#7321](https://github.com/pagopa/io-app/issues/7321)) ([383f39f](https://github.com/pagopa/io-app/commit/383f39f058aa8fc76e46cb8ad0397933ee95b4d4))
* [[IOPLT-1323](https://pagopa.atlassian.net/browse/IOPLT-1323)] Update pluralization format ([#7320](https://github.com/pagopa/io-app/issues/7320)) ([3bb3888](https://github.com/pagopa/io-app/commit/3bb3888fb2147c8ea376b7d6a108e9e7f846145a))


### Chores

* [[IOPID-3288](https://pagopa.atlassian.net/browse/IOPID-3288)] bump `rn-keychain` to `10.0.0` ([#7303](https://github.com/pagopa/io-app/issues/7303)) ([44d70f4](https://github.com/pagopa/io-app/commit/44d70f4e804ed0f33bea8fe7f0b06c3f2489698e))
* **IT Wallet:** [[SIW-2902](https://pagopa.atlassian.net/browse/SIW-2902)] Disable credential upgrade flow when device is offline ([#7308](https://github.com/pagopa/io-app/issues/7308)) ([d3c53a1](https://github.com/pagopa/io-app/commit/d3c53a1ed96a026a42485414e7301b7dd791646e))
* [[IOBP-1892](https://pagopa.atlassian.net/browse/IOBP-1892)] Update biz events spec ([#7318](https://github.com/pagopa/io-app/issues/7318)) ([4b383c6](https://github.com/pagopa/io-app/commit/4b383c67ba52c755921d61b63b71471d9fdf08e4))

## [3.13.0-rc.1](https://github.com/pagopa/io-app/compare/3.13.0-rc.0...3.13.0-rc.1) (2025-09-04)


### Features

* [[IOCOM-2565](https://pagopa.atlassian.net/browse/IOCOM-2565)] Added AAR selector from local and remote value ([#7319](https://github.com/pagopa/io-app/issues/7319)) ([4f23303](https://github.com/pagopa/io-app/commit/4f23303ab6c94429ac593580440601a7c2836160))

## [3.13.0-rc.0](https://github.com/pagopa/io-app/compare/3.12.0-rc.6...3.13.0-rc.0) (2025-09-04)


### Features

* [[IOPLT-1288](https://pagopa.atlassian.net/browse/IOPLT-1288)] Replace i18n library with i18next ([#7277](https://github.com/pagopa/io-app/issues/7277)) ([c14c765](https://github.com/pagopa/io-app/commit/c14c76546b1af1f9d5762737da36ee704d6b1012))
* **IT Wallet:** [[SIW-2530](https://pagopa.atlassian.net/browse/SIW-2530)] Migrate all users to Credential Issuer API 1.0 ([#7280](https://github.com/pagopa/io-app/issues/7280)) ([1fe9465](https://github.com/pagopa/io-app/commit/1fe9465072383c1f67c41e63d0e8e9a4f0158121))
* [[IOBP-1899](https://pagopa.atlassian.net/browse/IOBP-1899)] IDPay initiative `USED` badge status ([#7219](https://github.com/pagopa/io-app/issues/7219)) ([c86ae75](https://github.com/pagopa/io-app/commit/c86ae754971e9ee03d4f4e580aa6b03e3cc6b4ed))
* [[IOCOM-2543](https://pagopa.atlassian.net/browse/IOCOM-2543)] AAR Feature Flag ([#7307](https://github.com/pagopa/io-app/issues/7307)) ([7681eee](https://github.com/pagopa/io-app/commit/7681eeeace36c5d36b3bd62ae0042f52a9d88602))
* **IT Wallet:** [[SIW-2152](https://pagopa.atlassian.net/browse/SIW-2152)] Implements credentials reissuance for IT Wallet upgrade flow ([#7027](https://github.com/pagopa/io-app/issues/7027)) ([2807a26](https://github.com/pagopa/io-app/commit/2807a262ffe0007807a8e4b3c7aa0bd0580460fe))
* [[IOBP-1943](https://pagopa.atlassian.net/browse/IOBP-1943)] IDPay assistance modal ([#7281](https://github.com/pagopa/io-app/issues/7281)) ([81b288f](https://github.com/pagopa/io-app/commit/81b288fb2e7d25cadc8334e6a1d69abb54afec21))
* **IT Wallet:** [[SIW-2814](https://pagopa.atlassian.net/browse/SIW-2814)] Implements credential upgrade flow ([#7254](https://github.com/pagopa/io-app/issues/7254)) ([bf5e9fc](https://github.com/pagopa/io-app/commit/bf5e9fc9c5c12959c9c97b12afd00406fdae97c8))


### Bug Fixes

* [[IOBP-1380](https://pagopa.atlassian.net/browse/IOBP-1380)] Add missing accessibility title focus on `IOListViewWithLargeHeader` component ([#7293](https://github.com/pagopa/io-app/issues/7293)) ([824187f](https://github.com/pagopa/io-app/commit/824187f524a6a6cce47ab7acd22cd0f077d5a1f9))
* [[IOBP-1947](https://pagopa.atlassian.net/browse/IOBP-1947)] IDPay removed default color from barcode label ([#7297](https://github.com/pagopa/io-app/issues/7297)) ([6d87b8a](https://github.com/pagopa/io-app/commit/6d87b8ab07bb18430f7a42eb91068432d7c463b2))
* [[IOPAE-1735](https://pagopa.atlassian.net/browse/IOPAE-1735)] Improve accessibility of the `FeaturedServiceList` section header ([#7306](https://github.com/pagopa/io-app/issues/7306)) ([e993a31](https://github.com/pagopa/io-app/commit/e993a31c3a2274434efd3067b5fba4dfc26ff6c3))
* [[IOPAE-1760](https://pagopa.atlassian.net/browse/IOPAE-1760)] Add accessibility label for website in service details metadata ([#7305](https://github.com/pagopa/io-app/issues/7305)) ([d4b0af6](https://github.com/pagopa/io-app/commit/d4b0af65b93d03d8e9b51566e962aa8c109b38e8))
* **IT Wallet:** [[SIW-2787](https://pagopa.atlassian.net/browse/SIW-2787)] A11y issues in `ItwHighlightBanner` component ([#7269](https://github.com/pagopa/io-app/issues/7269)) ([21866da](https://github.com/pagopa/io-app/commit/21866dab1dad81c340d98b7f4de80660f01f64c3))


### Chores

* **IT Wallet:** [[SIW-2906](https://pagopa.atlassian.net/browse/SIW-2906)] Update credential upgrade badge display criteria ([#7298](https://github.com/pagopa/io-app/issues/7298)) ([395a8e4](https://github.com/pagopa/io-app/commit/395a8e44c4aac4a70e5e4fd2e3c2648ab0987a20))
* [[IOPID-2253](https://pagopa.atlassian.net/browse/IOPID-2253)] change base path to `external.yaml` leftover APIs ([#7301](https://github.com/pagopa/io-app/issues/7301)) ([ac09f72](https://github.com/pagopa/io-app/commit/ac09f725840e7622d05d2aae59c1e4b098e8d636))
* [[SIW-2890](https://pagopa.atlassian.net/browse/SIW-2890)] update Wallet category filters' copy ([#7302](https://github.com/pagopa/io-app/issues/7302)) ([875c21a](https://github.com/pagopa/io-app/commit/875c21ae0412bdff6337f33520458488244e205e))
* **IT Wallet:** [[SIW-2727](https://pagopa.atlassian.net/browse/SIW-2727)] Refactors IT Wallet's `identification` sub-feature ([#7270](https://github.com/pagopa/io-app/issues/7270)) ([6dd545b](https://github.com/pagopa/io-app/commit/6dd545b478f40b1c70020878cd9f250e3e0441de))
* **IT Wallet:** [[SIW-2765](https://pagopa.atlassian.net/browse/SIW-2765)] New status assertion for EAAs ([#7227](https://github.com/pagopa/io-app/issues/7227)) ([cd27e96](https://github.com/pagopa/io-app/commit/cd27e960de39aed7376af38ce5b22aef5c046009))
* **IT Wallet:** [[SIW-2908](https://pagopa.atlassian.net/browse/SIW-2908)] Removal check on missing claims on PID / credential issuing ([#7300](https://github.com/pagopa/io-app/issues/7300)) ([b446214](https://github.com/pagopa/io-app/commit/b44621488ef0d21a5dba059f62bdc3eb640b4244))
* [[IOBP-1948](https://pagopa.atlassian.net/browse/IOBP-1948)] Add `intent://` schema inside the payments origin webview whitelist schemas ([#7294](https://github.com/pagopa/io-app/issues/7294)) ([6cb7da5](https://github.com/pagopa/io-app/commit/6cb7da5a744b05f8e5babaa1aecf5d533f575821))
* [[SIW-2824](https://pagopa.atlassian.net/browse/SIW-2824)] Track offline counter screen views ([#7284](https://github.com/pagopa/io-app/issues/7284)) ([d9133b5](https://github.com/pagopa/io-app/commit/d9133b5249440260d4d6409f42c72cb13c2b6733))
* [[SIW-2881](https://pagopa.atlassian.net/browse/SIW-2881)] Remove checkmark from itw cards ([#7285](https://github.com/pagopa/io-app/issues/7285)) ([8c923b4](https://github.com/pagopa/io-app/commit/8c923b4e6188b4649f62f6ae2b1a2d128e69ee98))
* [[SIW-2911](https://pagopa.atlassian.net/browse/SIW-2911)] align master branch with `SIW-2911-hotfix` ([#7304](https://github.com/pagopa/io-app/issues/7304)) ([152f851](https://github.com/pagopa/io-app/commit/152f851082d321ee2b7c87f0afd11f4ec05c2873))
* **IT Wallet:** [[SIW-2860](https://pagopa.atlassian.net/browse/SIW-2860)] Adds events tracking for credentials upgrade flow ([#7268](https://github.com/pagopa/io-app/issues/7268)) ([ae122f3](https://github.com/pagopa/io-app/commit/ae122f3805ed4899e5d060960ec68dec90e4f38e))

## [3.12.0-rc.7](https://github.com/pagopa/io-app/compare/3.12.0-rc.6...3.12.0-rc.7) (2025-09-02)


### Bug Fixes

* handle errors thrown in extractErrorMessageFromIssuerConf ([2e24f64](https://github.com/pagopa/io-app/commit/2e24f642c160c7dc443cf719381bd45490cce973))

## [3.12.0-rc.6](https://github.com/pagopa/io-app/compare/3.12.0-rc.5...3.12.0-rc.6) (2025-08-28)


### Bug Fixes

* **IT-Wallet:** [[SIW-2891](https://pagopa.atlassian.net/browse/SIW-2891)] IT-Wallet activation button ([#7289](https://github.com/pagopa/io-app/issues/7289)) ([05bf109](https://github.com/pagopa/io-app/commit/05bf10995d31044d1aec471de776c75de2142867))

## [3.12.0-rc.5](https://github.com/pagopa/io-app/compare/3.12.0-rc.4...3.12.0-rc.5) (2025-08-27)


### Features

* **IT Wallet:** [[SIW-2715](https://pagopa.atlassian.net/browse/SIW-2715)] Mixpanel events tracking for PID ([#7236](https://github.com/pagopa/io-app/issues/7236)) ([6f08cc3](https://github.com/pagopa/io-app/commit/6f08cc3b5358bbaf03924fb2cc6f0b1f49cb7233))
* **IT Wallet:** [[SIW-2805](https://pagopa.atlassian.net/browse/SIW-2805)] Added remove credential CTA in invalid MDL bottom sheet ([#7246](https://github.com/pagopa/io-app/issues/7246)) ([2a7ff38](https://github.com/pagopa/io-app/commit/2a7ff38dc2e813cebbee60e8e3b8bb02e99ec77f))


### Chores

* **IT Wallet:** [[SIW-2869](https://pagopa.atlassian.net/browse/SIW-2869)] Update copy for discovery info component ([#7287](https://github.com/pagopa/io-app/issues/7287)) ([e252e91](https://github.com/pagopa/io-app/commit/e252e91d8b9d456246a1ff7e2c7c8d604e704222))

## [3.12.0-rc.4](https://github.com/pagopa/io-app/compare/3.12.0-rc.3...3.12.0-rc.4) (2025-08-26)


### Features

* [[IOCOM-2532](https://pagopa.atlassian.net/browse/IOCOM-2532)] Universal/App link for SEND dev environment ([#7283](https://github.com/pagopa/io-app/issues/7283)) ([b35226d](https://github.com/pagopa/io-app/commit/b35226d524918463f7b6cd5052b523a21a7ce3ce))
* **IT Wallet:** [[SIW-2167](https://pagopa.atlassian.net/browse/SIW-2167),[SIW-2476](https://pagopa.atlassian.net/browse/SIW-2476)] Events tracking for credentials lifecycle ([#7222](https://github.com/pagopa/io-app/issues/7222)) ([fe7aaa1](https://github.com/pagopa/io-app/commit/fe7aaa18abe06cb469a3b1ddd1cb874a9096d863))
* **IT Wallet:** [[SIW-2428](https://pagopa.atlassian.net/browse/SIW-2428)] Display failure screen when the verifier app is untrusted ([#7158](https://github.com/pagopa/io-app/issues/7158)) ([2c30255](https://github.com/pagopa/io-app/commit/2c30255a0a7c8b9fc2bbf02d9ff1ef88415a9fb6))

## [3.12.0-rc.3](https://github.com/pagopa/io-app/compare/3.12.0-rc.2...3.12.0-rc.3) (2025-08-26)


### Features

* [[IOCOM-1834](https://pagopa.atlassian.net/browse/IOCOM-1834)] FimsClaims component automatic tests ([#7276](https://github.com/pagopa/io-app/issues/7276)) ([d4808d7](https://github.com/pagopa/io-app/commit/d4808d77ab7b021610ab305d4d69d1b627906820))
* [[IOCOM-1836](https://pagopa.atlassian.net/browse/IOCOM-1836)] FimsPrivacyInfo component automatic tests ([#7274](https://github.com/pagopa/io-app/issues/7274)) ([61d2bee](https://github.com/pagopa/io-app/commit/61d2bee09dc05981de0efc559438f098f6fee0fb))
* [[IOCOM-1838](https://pagopa.atlassian.net/browse/IOCOM-1838)] FIMS handleFimsAbortOrCancel saga automatic tests ([#7275](https://github.com/pagopa/io-app/issues/7275)) ([f494d4b](https://github.com/pagopa/io-app/commit/f494d4bb25f99a173be1f6fac7cc813beda63efa))
* [[IOCOM-2515](https://pagopa.atlassian.net/browse/IOCOM-2515)] FIMS singleSignOn automatic tests reducers ([#7272](https://github.com/pagopa/io-app/issues/7272)) ([76ad764](https://github.com/pagopa/io-app/commit/76ad76431cfe1765e8c8af3c66ad3fad1bcf171f))
* [[IOCOM-2516](https://pagopa.atlassian.net/browse/IOCOM-2516)] FIMS singleSignOn automatic tests selectors ([#7262](https://github.com/pagopa/io-app/issues/7262)) ([4e7b348](https://github.com/pagopa/io-app/commit/4e7b3486f2d91b7b52e4f85fb9183706a49de999))
* [[IOPLT-1286](https://pagopa.atlassian.net/browse/IOPLT-1286)] Refactor `MessageDetailsStickyFooter` to adopt `FooterActions` (and add dark mode support) ([#7230](https://github.com/pagopa/io-app/issues/7230)) ([4e17de1](https://github.com/pagopa/io-app/commit/4e17de1a9fa53b09c3c10eb28fef82b2197faa39))


### Bug Fixes

* **IT Wallet:** [[SIW-2865](https://pagopa.atlassian.net/browse/SIW-2865)] Claim labels not visible with dark theme on Android ([#7271](https://github.com/pagopa/io-app/issues/7271)) ([4732696](https://github.com/pagopa/io-app/commit/4732696a0a62dea8fd69543126a79bdb0c7d0c31))


### Chores

* [[IOBP-1886](https://pagopa.atlassian.net/browse/IOBP-1886)] IDPay update bonus flow copy ([#7265](https://github.com/pagopa/io-app/issues/7265)) ([c0408b5](https://github.com/pagopa/io-app/commit/c0408b5f7f42f8de8521a0b283b973c7fecc7637))

## [3.12.0-rc.2](https://github.com/pagopa/io-app/compare/3.12.0-rc.1...3.12.0-rc.2) (2025-08-07)

## [3.12.0-rc.1](https://github.com/pagopa/io-app/compare/3.12.0-rc.0...3.12.0-rc.1) (2025-08-07)


### Features

* [[IOPID-2927](https://pagopa.atlassian.net/browse/IOPID-2927)] Active session login - CieID flow ([#7240](https://github.com/pagopa/io-app/issues/7240)) ([0445751](https://github.com/pagopa/io-app/commit/0445751f68a2ac84fd5578b8031b17a05908ac84)), closes [/github.com/pagopa/io-app/pull/7240/files#diff-fbd0f324277d93d92d9eebf19335d6e6b5d28e45350fbe33ddee4e3de622f4d3](https://github.com/pagopa//github.com/pagopa/io-app/pull/7240/files/issues/diff-fbd0f324277d93d92d9eebf19335d6e6b5d28e45350fbe33ddee4e3de622f4d3) [/github.com/pagopa/io-app/pull/7240/files#diff-0a1b70a0de9f8ab34ff34ab8d4c4c3940aa65644b480abd066bb6bff8bd00d8](https://github.com/pagopa//github.com/pagopa/io-app/pull/7240/files/issues/diff-0a1b70a0de9f8ab34ff34ab8d4c4c3940aa65644b480abd066bb6bff8bd00d8)


### Bug Fixes

* **IT Wallet:** [[SIW-2843](https://pagopa.atlassian.net/browse/SIW-2843)] Add optional `operationType` in `obtainCredential` utility function ([#7255](https://github.com/pagopa/io-app/issues/7255)) ([4b1733e](https://github.com/pagopa/io-app/commit/4b1733e600e296fbfe3704a60b5494adafd5d21b))
* **IT Wallet:** [[SIW-2849](https://pagopa.atlassian.net/browse/SIW-2849)] Extract correct credential type from VCT in remote presentation ([#7257](https://github.com/pagopa/io-app/issues/7257)) ([4148577](https://github.com/pagopa/io-app/commit/41485775d0fbaa147fdaeb03a87fd96313ee078a))
* [[IOPLT-1301](https://pagopa.atlassian.net/browse/IOPLT-1301),[IOPLT-1172](https://pagopa.atlassian.net/browse/IOPLT-1172)] Fix header background bug after dark mode switch + Improve external keyboard support ([#7264](https://github.com/pagopa/io-app/issues/7264)) ([c2268b4](https://github.com/pagopa/io-app/commit/c2268b4cff05699f757c8f9c2a59bf986f43da04))
* [[SIW-2853](https://pagopa.atlassian.net/browse/SIW-2853)] Upgraded `io-react-native-wallet-v2` version ([#7263](https://github.com/pagopa/io-app/issues/7263)) ([1c334ca](https://github.com/pagopa/io-app/commit/1c334ca565512578127edb22c2b6e39e5abfcdcc))

## [3.12.0-rc.0](https://github.com/pagopa/io-app/compare/3.11.0-rc.4...3.12.0-rc.0) (2025-08-07)


### Features

* **IT Wallet:** [[SIW-2815](https://pagopa.atlassian.net/browse/SIW-2815)] Adds "pending upgrade" status for credential cards ([#7234](https://github.com/pagopa/io-app/issues/7234)) ([1193d64](https://github.com/pagopa/io-app/commit/1193d6499b81a6a1788dbc6678dd241def59a263))
* **IT Wallet:** [[SIW-2817](https://pagopa.atlassian.net/browse/SIW-2817)] Adds revocation CTA in the IT Wallet ID details screen ([#7239](https://github.com/pagopa/io-app/issues/7239)) ([b9a8d58](https://github.com/pagopa/io-app/commit/b9a8d5875241bf2b4746fd2cfba8712f5b8f439d)), closes [1#diff-85e939ce71e71f460fe654ed57a9b92c028315169e4c7338340854568c123669](https://github.com/pagopa/1/issues/diff-85e939ce71e71f460fe654ed57a9b92c028315169e4c7338340854568c123669)


### Bug Fixes

* **IT-Wallet:** [[SIW-2821](https://pagopa.atlassian.net/browse/SIW-2821)] Enable remote presentation for IT-Wallet only (PID L3) ([#7242](https://github.com/pagopa/io-app/issues/7242)) ([dbcb339](https://github.com/pagopa/io-app/commit/dbcb339021677abf7dfb4bd71d467ce95c5af9ee))
* [[IOBP-1940](https://pagopa.atlassian.net/browse/IOBP-1940)] Wrong banner and text layout alignment ([#7251](https://github.com/pagopa/io-app/issues/7251)) ([57188aa](https://github.com/pagopa/io-app/commit/57188aaa1ed57cf927825ebc9a191cabf4281a35))
* **IT Wallet:** [[SIW-2764](https://pagopa.atlassian.net/browse/SIW-2764)] Update CieID authUrlRegex to support L3 flow ([#7223](https://github.com/pagopa/io-app/issues/7223)) ([8124395](https://github.com/pagopa/io-app/commit/8124395d7d45cb240510e0451fe22c2396eb04e4))


### Chores

* **IT Wallet:** [[SIW-2714](https://pagopa.atlassian.net/browse/SIW-2714)] Update `proximity` feature to use `ISO18013` library ([#7253](https://github.com/pagopa/io-app/issues/7253)) ([21dbfbb](https://github.com/pagopa/io-app/commit/21dbfbbbe48281a041b69a39e481444fd5bc8175)), closes [/github.com/pagopa/io-app/blob/74a3944df164dc58594b76e95ef507034bfc8836/ts/features/itwallet/common/utils/itwCredentialIssuanceUtils.v2.ts#L179](https://github.com/pagopa//github.com/pagopa/io-app/blob/74a3944df164dc58594b76e95ef507034bfc8836/ts/features/itwallet/common/utils/itwCredentialIssuanceUtils.v2.ts/issues/L179)

## [3.11.0-rc.4](https://github.com/pagopa/io-app/compare/3.11.0-rc.3...3.11.0-rc.4) (2025-08-01)


### Features

* **IT Wallet:** [[SIW-2820](https://pagopa.atlassian.net/browse/SIW-2820)] Adds blocking logic when offline usage limit is reached ([#7244](https://github.com/pagopa/io-app/issues/7244)) ([178f1c1](https://github.com/pagopa/io-app/commit/178f1c1af692666b0e72be1002306a72f8d185d5))
* [[IOCOM-2517](https://pagopa.atlassian.net/browse/IOCOM-2517)] Update SEND AAR QRCode regex  ([#7247](https://github.com/pagopa/io-app/issues/7247)) ([e46ab0d](https://github.com/pagopa/io-app/commit/e46ab0d765d1a891f7ddf0bb206af732fa810921))
* **IT Wallet:** [[SIW-2819](https://pagopa.atlassian.net/browse/SIW-2819)] Adds access counter for offline wallet ([#7241](https://github.com/pagopa/io-app/issues/7241)) ([7193f42](https://github.com/pagopa/io-app/commit/7193f42ab9c5ce3b56f1b3fbe3835db1a0fbf7a6))

## [3.11.0-rc.3](https://github.com/pagopa/io-app/compare/3.11.0-rc.2...3.11.0-rc.3) (2025-07-31)


### Features

* [[IOCOM-2514](https://pagopa.atlassian.net/browse/IOCOM-2514)] FIMS singleSignOn automatic tests actions ([#7243](https://github.com/pagopa/io-app/issues/7243)) ([d8a21ed](https://github.com/pagopa/io-app/commit/d8a21ed69d1acd6ed6a5c07590f068454e99e0c9))
* **IT Wallet:** [[SIW-2283](https://pagopa.atlassian.net/browse/SIW-2283)] Implement trust verification during credential issuing ([#7213](https://github.com/pagopa/io-app/issues/7213)) ([4ed0a14](https://github.com/pagopa/io-app/commit/4ed0a14328fd81f949b8db10ecb9cb4b6486c78c))


### Bug Fixes

* [[IOPLT-1285](https://pagopa.atlassian.net/browse/IOPLT-1285)] Add dark mode support to `ItwRequestedClaimsList` ([#7226](https://github.com/pagopa/io-app/issues/7226)) ([0a5082e](https://github.com/pagopa/io-app/commit/0a5082e389356b92742f1b6e749b0b15f7d5ebbd))
* **IT Wallet:** [[SIW-2463](https://pagopa.atlassian.net/browse/SIW-2463)] Mixpanel credential status events ([#7069](https://github.com/pagopa/io-app/issues/7069)) ([f079bfe](https://github.com/pagopa/io-app/commit/f079bfed8d5b7b49e8c91701a24d8c542d09f017))
* **IT Wallet:** [[SIW-2813](https://pagopa.atlassian.net/browse/SIW-2813)] Split attestation utils between v1 and v2 ([#7235](https://github.com/pagopa/io-app/issues/7235)) ([1157970](https://github.com/pagopa/io-app/commit/1157970c34983ee8c93aff267c78cadcef84c2ad))

## [3.11.0-rc.2](https://github.com/pagopa/io-app/compare/3.11.0-rc.1...3.11.0-rc.2) (2025-07-30)


### Features

* **IT Wallet:** [[SIW-2559](https://pagopa.atlassian.net/browse/SIW-2559)] Include Wallet Attestation in remote presentation ([#7233](https://github.com/pagopa/io-app/issues/7233)) ([5166db5](https://github.com/pagopa/io-app/commit/5166db55df3772fd03dfde3931ef25031bededee))


### Bug Fixes

* **IT Wallet:** [[SIW-2788](https://pagopa.atlassian.net/browse/SIW-2788)] error handling in the new PID issuance flow ([#7214](https://github.com/pagopa/io-app/issues/7214)) ([8151db5](https://github.com/pagopa/io-app/commit/8151db57c7490861d85d4ad96c6570ec4ba11253))


### Chores

* **IT Wallet:** [[SIW-2816](https://pagopa.atlassian.net/browse/SIW-2816)] Update `io-react-native-crypto` and `io-react-native-wallet-v2` ([#7238](https://github.com/pagopa/io-app/issues/7238)) ([0f77cbe](https://github.com/pagopa/io-app/commit/0f77cbef8f01e0c274c044fa70dad8f459165c80))

## [3.11.0-rc.1](https://github.com/pagopa/io-app/compare/3.11.0-rc.0...3.11.0-rc.1) (2025-07-29)

## [3.11.0-rc.0](https://github.com/pagopa/io-app/compare/3.10.0-rc.6...3.11.0-rc.0) (2025-07-29)


### Features

* [[IOCOM-2460](https://pagopa.atlassian.net/browse/IOCOM-2460)] Business logic upon returning in app from SEND AAR ([#7216](https://github.com/pagopa/io-app/issues/7216)) ([a11e969](https://github.com/pagopa/io-app/commit/a11e969e7fb6a0f745ee2b9e90913e3e63fed0f0))
* [[IOCOM-2463](https://pagopa.atlassian.net/browse/IOCOM-2463)] SEND AAR flow push notifications engagement screen and logic ([#7225](https://github.com/pagopa/io-app/issues/7225)) ([4d9c0dc](https://github.com/pagopa/io-app/commit/4d9c0dc4430d6e92ae5ae7a67b2d21c1eaa56fc9))
* [[IOCOM-2480](https://pagopa.atlassian.net/browse/IOCOM-2480)] Min app version check on AAR ([#7209](https://github.com/pagopa/io-app/issues/7209)) ([bb4a38f](https://github.com/pagopa/io-app/commit/bb4a38f48d92e2bc9b69c283d469e89b809f3bbd))
* [[IOCOM-2487](https://pagopa.atlassian.net/browse/IOCOM-2487)] Analytics events for AAR phase 1 ([#7218](https://github.com/pagopa/io-app/issues/7218)) ([bcf70dd](https://github.com/pagopa/io-app/commit/bcf70dd449e12a1f9c093cbf1d9e02f43b0f40a4))
* [[IOCOM-2504](https://pagopa.atlassian.net/browse/IOCOM-2504)] Enable AAR phase 1 ([#7232](https://github.com/pagopa/io-app/issues/7232)) ([0600ca7](https://github.com/pagopa/io-app/commit/0600ca71e04dae7c9d17db0aa817e3ef81951bc5))
* **IT Wallet:** [[SIW-2708](https://pagopa.atlassian.net/browse/SIW-2708)] Implement Mixpanel events for Proximity Presentation ([#7192](https://github.com/pagopa/io-app/issues/7192)) ([bd94bb3](https://github.com/pagopa/io-app/commit/bd94bb33bc8d23f4639f99e2db6566b28cbca340))
* **IT-Wallet:** [[SIW-2525](https://pagopa.atlassian.net/browse/SIW-2525)] Align remote presentation to 1.0 specs ([#7220](https://github.com/pagopa/io-app/issues/7220)) ([dd8d7d6](https://github.com/pagopa/io-app/commit/dd8d7d695f69ce1141339fed1898f2f4ae596240))
* [[SIW-2596](https://pagopa.atlassian.net/browse/SIW-2596)] Add credential issuance flow v2 ([#7194](https://github.com/pagopa/io-app/issues/7194)) ([38bc425](https://github.com/pagopa/io-app/commit/38bc42532f9a813421f7695dc219b9248b4700f8))


### Bug Fixes

* **IT Wallet:** [[SIW-2766](https://pagopa.atlassian.net/browse/SIW-2766)] delete old eID when obtaining a new one ([#7217](https://github.com/pagopa/io-app/issues/7217)) ([74dfbbc](https://github.com/pagopa/io-app/commit/74dfbbcf73730a4b0b68d1f63f8c9110e98505c9))
* [[IOBP-1905](https://pagopa.atlassian.net/browse/IOBP-1905)] Adjust carousel spacing on empty transactions list ([#7228](https://github.com/pagopa/io-app/issues/7228)) ([86d33e1](https://github.com/pagopa/io-app/commit/86d33e18b2d902cd6278014858cb37bf32b5beee)), closes [/github.com/pagopa/io-dev-api-server/blob/0ec7f23a4fa4b1d0d53714280e6323e870b9f3fd/src/config.ts#L191](https://github.com/pagopa//github.com/pagopa/io-dev-api-server/blob/0ec7f23a4fa4b1d0d53714280e6323e870b9f3fd/src/config.ts/issues/L191)


### Chores

* [[IOPLT-1171](https://pagopa.atlassian.net/browse/IOPLT-1171)] Extend dark mode to the `TosScreen` ([#7084](https://github.com/pagopa/io-app/issues/7084)) ([1ceccc6](https://github.com/pagopa/io-app/commit/1ceccc66f4de1790857f6ebc2233a129e6bf142d))

## [3.10.0-rc.6](https://github.com/pagopa/io-app/compare/3.10.0-rc.5...3.10.0-rc.6) (2025-07-24)


### Bug Fixes

* **IT Wallet:** [[SIW-2786](https://pagopa.atlassian.net/browse/SIW-2786)] Fixes visual glitches in the L3 wallet screen ([#7210](https://github.com/pagopa/io-app/issues/7210)) ([05011a7](https://github.com/pagopa/io-app/commit/05011a7d6fa50dd8fe923caf143b023cfe004b0e))

## [3.10.0-rc.5](https://github.com/pagopa/io-app/compare/3.10.0-rc.4...3.10.0-rc.5) (2025-07-23)


### Features

* [[IOBP-1817](https://pagopa.atlassian.net/browse/IOBP-1817),[IOBP-1869](https://pagopa.atlassian.net/browse/IOBP-1869)] Add email notification banner after IdPay onboarding success ([#7168](https://github.com/pagopa/io-app/issues/7168)) ([aecdf83](https://github.com/pagopa/io-app/commit/aecdf8319e9b7fe090e9f83ca8826669012bf3e6))
* [[IOBP-1890](https://pagopa.atlassian.net/browse/IOBP-1890)] IDPay onboarding loading screen ([#7211](https://github.com/pagopa/io-app/issues/7211)) ([ea62db0](https://github.com/pagopa/io-app/commit/ea62db02f4e5b53425efbfd1af4bb249a1b28cc0))
* **IT Wallet:** [[SIW-2283](https://pagopa.atlassian.net/browse/SIW-2283)] Add trust federation checks when requesting PID ([#7185](https://github.com/pagopa/io-app/issues/7185)) ([31859a7](https://github.com/pagopa/io-app/commit/31859a762a2f93a7fe9cff661bc2fe54044482d9))


### Bug Fixes

* [[IOBP-1887](https://pagopa.atlassian.net/browse/IOBP-1887)] Add missing IDPay service data fetching to enable messages ([#7206](https://github.com/pagopa/io-app/issues/7206)) ([209b815](https://github.com/pagopa/io-app/commit/209b815ef6743c833a9e0acf9936e65143f262c0))
* [[IOBP-1889](https://pagopa.atlassian.net/browse/IOBP-1889)] IDPay back navigation logic ([#7207](https://github.com/pagopa/io-app/issues/7207)) ([200accb](https://github.com/pagopa/io-app/commit/200accbf953498362cf93c223698a6278b5b6df5))
* [[IOBP-1897](https://pagopa.atlassian.net/browse/IOBP-1897)] Cheaper PSP selected check improved ([#7215](https://github.com/pagopa/io-app/issues/7215)) ([8c30ff8](https://github.com/pagopa/io-app/commit/8c30ff802e8c6f07e95c412b4fefd6710a6554c1))
* **IT Wallet:** [[SIW-2757](https://pagopa.atlassian.net/browse/SIW-2757)] Add default space value to `VStack` components if not set ([#7205](https://github.com/pagopa/io-app/issues/7205)) ([02299fa](https://github.com/pagopa/io-app/commit/02299fab0280b77692e2aabd64027a3045ac93f1))
* **IT Wallet:** [[SIW-2767](https://pagopa.atlassian.net/browse/SIW-2767)] Copy regression in "Documenti su IO" ready banner ([#7204](https://github.com/pagopa/io-app/issues/7204)) ([a5dc4a8](https://github.com/pagopa/io-app/commit/a5dc4a8c4aee9d2ebb47dacf6673ea401f87a92b))

## [3.10.0-rc.4](https://github.com/pagopa/io-app/compare/3.10.0-rc.3...3.10.0-rc.4) (2025-07-21)


### Features

* [[IOBP-1875](https://pagopa.atlassian.net/browse/IOBP-1875)] Add remote configuration support for banner status message `label_cta` ([#7195](https://github.com/pagopa/io-app/issues/7195)) ([1bdb6b6](https://github.com/pagopa/io-app/commit/1bdb6b6e42bc21693e336af268c54e7f4248c5b5))
* [[IOCOM-2462](https://pagopa.atlassian.net/browse/IOCOM-2462)] SEND service activation screen from AAR ([#7201](https://github.com/pagopa/io-app/issues/7201)) ([e1cd414](https://github.com/pagopa/io-app/commit/e1cd41448b511a117ed0d9b99ebd6635449866fb))


### Bug Fixes

* **IT Wallet:** [[SIW-2703](https://pagopa.atlassian.net/browse/SIW-2703),[SIW-2748](https://pagopa.atlassian.net/browse/SIW-2748)]  Bottom sheet and keyboard layout on CIE PIN screen and copy update ([#7203](https://github.com/pagopa/io-app/issues/7203)) ([e1dcc3f](https://github.com/pagopa/io-app/commit/e1dcc3fffda97a0a662d57ada7b972d150090380))


### Chores

* **IT Wallet:** [[SIW-2220](https://pagopa.atlassian.net/browse/SIW-2220)] IT-Wallet activation success screen ([#7191](https://github.com/pagopa/io-app/issues/7191)) ([98b20fe](https://github.com/pagopa/io-app/commit/98b20feea6504114f3d0c30f2a656ac29286bc00))
* **IT Wallet:** [[SIW-2528](https://pagopa.atlassian.net/browse/SIW-2528),[SIW-2529](https://pagopa.atlassian.net/browse/SIW-2529),[SIW-2622](https://pagopa.atlassian.net/browse/SIW-2622),[SIW-2623](https://pagopa.atlassian.net/browse/SIW-2623),[SIW-2626](https://pagopa.atlassian.net/browse/SIW-2626),[SIW-2630](https://pagopa.atlassian.net/browse/SIW-2630)] Update IT Wallet copy  ([#7197](https://github.com/pagopa/io-app/issues/7197)) ([3bd7dff](https://github.com/pagopa/io-app/commit/3bd7dff26531a74cb1c9c9dcb9c6490fcd4a1a7c))

## [3.10.0-rc.3](https://github.com/pagopa/io-app/compare/3.10.0-rc.2...3.10.0-rc.3) (2025-07-18)


### Features

* **IT Wallet:** [[SIW-2216](https://pagopa.atlassian.net/browse/SIW-2216)] New CIE SDK implementation for CIE+PIN  ([#7155](https://github.com/pagopa/io-app/issues/7155)) ([19f558f](https://github.com/pagopa/io-app/commit/19f558f8e7b59e1018f17adafe35db55bd72c5b5))
* [[IOCOM-2461](https://pagopa.atlassian.net/browse/IOCOM-2461)] SEND scan success/redirect screen ([#7178](https://github.com/pagopa/io-app/issues/7178)) ([6a0ebe8](https://github.com/pagopa/io-app/commit/6a0ebe813496165032cf51bea96e6165d321b6d9))


### Bug Fixes

* **IT Wallet:** [[SIW-2742](https://pagopa.atlassian.net/browse/SIW-2742)] Rollback authentication URL regex inside CieID flow ([#7193](https://github.com/pagopa/io-app/issues/7193)) ([71f5861](https://github.com/pagopa/io-app/commit/71f5861e2d35c8272f11adba2a598d1b9456c366))
* [[IOCOM-2486](https://pagopa.atlassian.net/browse/IOCOM-2486)] Fix for images on IOMarkdown ([#7184](https://github.com/pagopa/io-app/issues/7184)) ([d0cf09f](https://github.com/pagopa/io-app/commit/d0cf09f374b9cb98067edbebbf90b0f087b6ddf4))


### Chores

* [[IOPLT-1263](https://pagopa.atlassian.net/browse/IOPLT-1263)] Replace `lottie-react-native` with `skottie` (`skia` library) ([#7187](https://github.com/pagopa/io-app/issues/7187)) ([bab0052](https://github.com/pagopa/io-app/commit/bab0052341d9ef1dab1418adc02e477fec958078))

## [3.10.0-rc.2](https://github.com/pagopa/io-app/compare/3.10.0-rc.1...3.10.0-rc.2) (2025-07-17)


### Features

* **IT Wallet:** [[SIW-2665](https://pagopa.atlassian.net/browse/SIW-2665)] Add IT-Wallet upgrade banner in MDL details ([#7161](https://github.com/pagopa/io-app/issues/7161)) ([e564740](https://github.com/pagopa/io-app/commit/e5647402e0b7bd63bbcf55e060b823cf2c74c047))


### Chores

* [[IOPLT-1166](https://pagopa.atlassian.net/browse/IOPLT-1166)] remove resolutions on types/react ([#7120](https://github.com/pagopa/io-app/issues/7120)) ([19ba684](https://github.com/pagopa/io-app/commit/19ba684bd81ba7e815d3a6fba39e7c135ef1840e)), closes [pagopa/io-app-design-system#482](https://github.com/pagopa/io-app-design-system/issues/482)
* **IT Wallet:** [[SIW-2218](https://pagopa.atlassian.net/browse/SIW-2218)] IT-Wallet preview screen ([#7189](https://github.com/pagopa/io-app/issues/7189)) ([2b1d7bc](https://github.com/pagopa/io-app/commit/2b1d7bc4d38f56dcca91e3f70ee03d491bc100d6))

## [3.10.0-rc.1](https://github.com/pagopa/io-app/compare/3.10.0-rc.0...3.10.0-rc.1) (2025-07-16)


### Features

* **IT Wallet:** [[SIW-2658](https://pagopa.atlassian.net/browse/SIW-2658)] Extract authentication level (L2/L3) from claim verification ([#7175](https://github.com/pagopa/io-app/issues/7175)) ([1d49b2a](https://github.com/pagopa/io-app/commit/1d49b2a756de3bea8bfefe7509aa0d035c73938b))
* [[IOCOM-2458](https://pagopa.atlassian.net/browse/IOCOM-2458),[IOCOM-2459](https://pagopa.atlassian.net/browse/IOCOM-2459)] Support for SEND's AAR QRCode when scanning a QRCode ([#7177](https://github.com/pagopa/io-app/issues/7177)) ([8856ae6](https://github.com/pagopa/io-app/commit/8856ae60fb8e9df3cb74230db1763d48889950fe)), closes [io-services-metadata#1006](https://github.com/pagopa/io-services-metadata/issues/1006) [io-dev-api-server#501](https://github.com/pagopa/io-dev-api-server/issues/501)


### Chores

* [[IOCOM-2479](https://pagopa.atlassian.net/browse/IOCOM-2479)] android crashing on pdf attachment opening ([#7170](https://github.com/pagopa/io-app/issues/7170)) ([2590402](https://github.com/pagopa/io-app/commit/25904023918b8583c187f6e610f2b7a5d34e52bd))

## [3.10.0-rc.0](https://github.com/pagopa/io-app/compare/3.9.0-rc.6...3.10.0-rc.0) (2025-07-15)


### Features

* **IT Wallet:** [[SIW-2217](https://pagopa.atlassian.net/browse/SIW-2217),[SIW-2554](https://pagopa.atlassian.net/browse/SIW-2554)] Integrate CieID L3 flow inside IT-Wallet ([#7165](https://github.com/pagopa/io-app/issues/7165)) ([95aa9a7](https://github.com/pagopa/io-app/commit/95aa9a74ab8217946b3b2519f03611dfa6d0ccc2))
* **IT Wallet:** [[SIW-2326](https://pagopa.atlassian.net/browse/SIW-2326)] Integrate trust federation with remote presentation flow ([#7137](https://github.com/pagopa/io-app/issues/7137)) ([537b40e](https://github.com/pagopa/io-app/commit/537b40e8d120237b790813465e5b9f0576ccd425))
* **IT Wallet:** [[SIW-2483](https://pagopa.atlassian.net/browse/SIW-2483),[SIW-2620](https://pagopa.atlassian.net/browse/SIW-2620)] Implement Mixpanel events for L3 Upgrade ([#7150](https://github.com/pagopa/io-app/issues/7150)) ([bb7eb97](https://github.com/pagopa/io-app/commit/bb7eb973827293fdf6a9f6148588db4bd5f4b382))
* [[IOBP-1824](https://pagopa.atlassian.net/browse/IOBP-1824)] Enable message screen on IDPay onboarding flow ([#7173](https://github.com/pagopa/io-app/issues/7173)) ([a63e32b](https://github.com/pagopa/io-app/commit/a63e32b207192a3e14be0b0642ef5069e9af7c9c))
* [[IOBP-1842](https://pagopa.atlassian.net/browse/IOBP-1842)] Introduce `Stepper` component into IDPay onboarding flow ([#7179](https://github.com/pagopa/io-app/issues/7179)) ([95e86d3](https://github.com/pagopa/io-app/commit/95e86d3d50346011b96693603ac2baf1f2b12756))
* **IT Wallet:** [[SIW-2524](https://pagopa.atlassian.net/browse/SIW-2524)] Add PID issuance compliant with spec v1.0 ([#7153](https://github.com/pagopa/io-app/issues/7153)) ([996c5bc](https://github.com/pagopa/io-app/commit/996c5bcee4b075208d093256964dce147814413f))
* **IT Wallet:** [[SIW-2595](https://pagopa.atlassian.net/browse/SIW-2595)] Add timeout error screen and progressive loading states for proximity flow ([#7141](https://github.com/pagopa/io-app/issues/7141)) ([79f9e61](https://github.com/pagopa/io-app/commit/79f9e6166a885024e23e4c12a9b131e9c8bba0e7)), closes [/github.com/pagopa/io-app/blob/1d673d7966421d97ca438a297fbe8db757f0c897/ts/features/itwallet/common/utils/itwCredentialUtils.ts#L101](https://github.com/pagopa//github.com/pagopa/io-app/blob/1d673d7966421d97ca438a297fbe8db757f0c897/ts/features/itwallet/common/utils/itwCredentialUtils.ts/issues/L101) [/github.com/pagopa/io-app/blob/1d673d7966421d97ca438a297fbe8db757f0c897/ts/features/itwallet/presentation/proximity/machine/actions.ts#L20](https://github.com/pagopa//github.com/pagopa/io-app/blob/1d673d7966421d97ca438a297fbe8db757f0c897/ts/features/itwallet/presentation/proximity/machine/actions.ts/issues/L20) [/github.com/pagopa/io-app/blob/1d673d7966421d97ca438a297fbe8db757f0c897/ts/features/itwallet/presentation/proximity/__mocks__/credentials.ts#L4](https://github.com/pagopa//github.com/pagopa/io-app/blob/1d673d7966421d97ca438a297fbe8db757f0c897/ts/features/itwallet/presentation/proximity/__mocks__/credentials.ts/issues/L4)


### Bug Fixes

* **IT Wallet:** [[SIW-2685](https://pagopa.atlassian.net/browse/SIW-2685)] parse `nationalities` claim ([#7182](https://github.com/pagopa/io-app/issues/7182)) ([3ff656b](https://github.com/pagopa/io-app/commit/3ff656b4818e3c113a45164482c7bf64a483da7b))


### Chores

* **IT Wallet:** [[SIW-2553](https://pagopa.atlassian.net/browse/SIW-2553)] Add proximity machine tests ([#7172](https://github.com/pagopa/io-app/issues/7172)) ([c5ea48f](https://github.com/pagopa/io-app/commit/c5ea48f1575acef3840c4551572b7f764bcbbbb6))
* [[IOBP-1828](https://pagopa.atlassian.net/browse/IOBP-1828)] Add error toast when selection is required but the value is empty ([#7181](https://github.com/pagopa/io-app/issues/7181)) ([6119563](https://github.com/pagopa/io-app/commit/61195639cb44484e09f58a9ad462df256818746e))
* [[IOBP-1861](https://pagopa.atlassian.net/browse/IOBP-1861)] Update localizations for IDPay push notification activation ([#7183](https://github.com/pagopa/io-app/issues/7183)) ([fe858b7](https://github.com/pagopa/io-app/commit/fe858b7f2fc0d4a7e136e8aac46a99e104705e51))
* [[IOCOM-2482](https://pagopa.atlassian.net/browse/IOCOM-2482)] Add Alessandro-Laregina to codeowners ([#7169](https://github.com/pagopa/io-app/issues/7169)) ([8a704fa](https://github.com/pagopa/io-app/commit/8a704fa7212f0e2f54fd9e97203fa500ad457337))
* [[IOPLT-1191](https://pagopa.atlassian.net/browse/IOPLT-1191)] Add dark mode to payment cards ([#7174](https://github.com/pagopa/io-app/issues/7174)) ([327e347](https://github.com/pagopa/io-app/commit/327e3477dc7e2ca65cba7d718aa35a82608d7be1))

## [3.9.0-rc.6](https://github.com/pagopa/io-app/compare/3.9.0-rc.5...3.9.0-rc.6) (2025-07-10)


### Features

* [[IOBP-1816](https://pagopa.atlassian.net/browse/IOBP-1816)] Enable push notification at IDPay onboarding process ([#7167](https://github.com/pagopa/io-app/issues/7167)) ([c20f8c8](https://github.com/pagopa/io-app/commit/c20f8c87e889dd265b5709a16fbdd7237273a249))


### Bug Fixes

* **IT Wallet:** [[SIW-2615](https://pagopa.atlassian.net/browse/SIW-2615)] Fix IPZS WebView not rendering on Android ([#7156](https://github.com/pagopa/io-app/issues/7156)) ([e33923b](https://github.com/pagopa/io-app/commit/e33923b03063c7f9923b931d432fedb654b1f23a))


### Chores

* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] bump jailmonkey to `2.8.3` ([#7129](https://github.com/pagopa/io-app/issues/7129)) ([bf1a9e8](https://github.com/pagopa/io-app/commit/bf1a9e892122b0f8302657b13f054e0da1571470))
* **IT Wallet:** [[SIW-2692](https://pagopa.atlassian.net/browse/SIW-2692)] Bypass identity match check in `pre` ([#7166](https://github.com/pagopa/io-app/issues/7166)) ([b801541](https://github.com/pagopa/io-app/commit/b8015418fd4a828abbb570d36bc8ce5d02edbc13))

## [3.9.0-rc.5](https://github.com/pagopa/io-app/compare/3.9.0-rc.4...3.9.0-rc.5) (2025-07-08)


### Features

* **IT Wallet:** [[SIW-2670](https://pagopa.atlassian.net/browse/SIW-2670)] New UX for CIE+PIN identification flow ([#7157](https://github.com/pagopa/io-app/issues/7157)) ([2502cb1](https://github.com/pagopa/io-app/commit/2502cb15316c92a697d782e5ba20a0e36cf1f294))


### Chores

* [[IOBP-1818](https://pagopa.atlassian.net/browse/IOBP-1818)] Hide IDPay timeline "show all" CTA when available only few operations ([#7163](https://github.com/pagopa/io-app/issues/7163)) ([a8a6500](https://github.com/pagopa/io-app/commit/a8a6500e91f90bc4f083eee1d754615159ed6ae1))
* [[IOBP-1822](https://pagopa.atlassian.net/browse/IOBP-1822)] Add IdPay CIE code remote feature flag ([#7164](https://github.com/pagopa/io-app/issues/7164)) ([3382046](https://github.com/pagopa/io-app/commit/3382046ba4e634103a75bf4a601a639750cb1271))

## [3.9.0-rc.4](https://github.com/pagopa/io-app/compare/3.9.0-rc.3...3.9.0-rc.4) (2025-07-07)

## [3.9.0-rc.3](https://github.com/pagopa/io-app/compare/3.9.0-rc.2...3.9.0-rc.3) (2025-07-04)


### Bug Fixes

* **IT Wallet:** [[SIW-2669](https://pagopa.atlassian.net/browse/SIW-2669)] Fix back navigation after choosing L2 identification fallback ([#7149](https://github.com/pagopa/io-app/issues/7149)) ([9786a3a](https://github.com/pagopa/io-app/commit/9786a3a6af6efe71280c6ba75d4f569fe6e6ce0a))


### Chores

* **IT Wallet:** [[SIW-2624](https://pagopa.atlassian.net/browse/SIW-2624)] Update copy for remote presentation and L3 upgrade ([#7152](https://github.com/pagopa/io-app/issues/7152)) ([432277b](https://github.com/pagopa/io-app/commit/432277b545a32aa6ae6df2dc87610f814c0f2a76))

## [3.9.0-rc.2](https://github.com/pagopa/io-app/compare/3.9.0-rc.1...3.9.0-rc.2) (2025-07-03)


### Features

* **IT Wallet:** [[SIW-2548](https://pagopa.atlassian.net/browse/SIW-2548)] Implement Mixpanel events for remote presentation ([#7132](https://github.com/pagopa/io-app/issues/7132)) ([7a07395](https://github.com/pagopa/io-app/commit/7a07395fb8906d45b5a4b314ea004d5b9def6491))
* [[SIW-2543](https://pagopa.atlassian.net/browse/SIW-2543)] IT-Wallet ID ([#7117](https://github.com/pagopa/io-app/issues/7117)) ([f034ba4](https://github.com/pagopa/io-app/commit/f034ba403d3257c92638ed3aed14d232bd2bb894)), closes [/github.com/pagopa/io-app/blob/master/ts/features/itwallet/common/utils/itwCredentialUtils.ts#L101](https://github.com/pagopa//github.com/pagopa/io-app/blob/master/ts/features/itwallet/common/utils/itwCredentialUtils.ts/issues/L101)


### Chores

* [[IOBP-1807](https://pagopa.atlassian.net/browse/IOBP-1807)] New bonus onboarding process ([#7146](https://github.com/pagopa/io-app/issues/7146)) ([da04909](https://github.com/pagopa/io-app/commit/da04909115ed258f4a1ad5cd29b12bb43b39270b))

## [3.9.0-rc.1](https://github.com/pagopa/io-app/compare/3.9.0-rc.0...3.9.0-rc.1) (2025-07-02)

## [3.9.0-rc.0](https://github.com/pagopa/io-app/compare/3.8.0-rc.9...3.9.0-rc.0) (2025-07-02)


### Features

* **IT Wallet:** [[SIW-2267](https://pagopa.atlassian.net/browse/SIW-2267)] Update tos screen title based on L3 ([#7148](https://github.com/pagopa/io-app/issues/7148)) ([5b93474](https://github.com/pagopa/io-app/commit/5b93474bd2eeeda3c5b50d7d06afedd78ccae8d5))
* **IT Wallet:** [[SIW-2430](https://pagopa.atlassian.net/browse/SIW-2430)] Add thank you screen after proximity presentation ([#7101](https://github.com/pagopa/io-app/issues/7101)) ([105d5c0](https://github.com/pagopa/io-app/commit/105d5c08714ed92d72074244d6a0f16f7ec366d8)), closes [/github.com/pagopa/io-app/blob/5f95677e94fb50a155b0879cd993884adc0bb283/ts/features/itwallet/common/utils/itwCredentialUtils.ts#L101](https://github.com/pagopa//github.com/pagopa/io-app/blob/5f95677e94fb50a155b0879cd993884adc0bb283/ts/features/itwallet/common/utils/itwCredentialUtils.ts/issues/L101) [/github.com/pagopa/io-app/blob/5f95677e94fb50a155b0879cd993884adc0bb283/ts/features/itwallet/presentation/proximity/machine/actions.ts#L23](https://github.com/pagopa//github.com/pagopa/io-app/blob/5f95677e94fb50a155b0879cd993884adc0bb283/ts/features/itwallet/presentation/proximity/machine/actions.ts/issues/L23) [/github.com/pagopa/io-app/blob/5f95677e94fb50a155b0879cd993884adc0bb283/ts/features/itwallet/presentation/proximity/__mocks__/credentials.ts#L4](https://github.com/pagopa//github.com/pagopa/io-app/blob/5f95677e94fb50a155b0879cd993884adc0bb283/ts/features/itwallet/presentation/proximity/__mocks__/credentials.ts/issues/L4)
* [[IOBP-1796](https://pagopa.atlassian.net/browse/IOBP-1796)] Added `withAppRequiredUpdate` HOC to handle feature-related min app version ([#7144](https://github.com/pagopa/io-app/issues/7144)) ([f0b5063](https://github.com/pagopa/io-app/commit/f0b5063117acee3c18d2e4d66294f00f109e3386))
* [[IOCOM-2465](https://pagopa.atlassian.net/browse/IOCOM-2465)] Global mocks for `react-native-screenshot-prevent` ([#7134](https://github.com/pagopa/io-app/issues/7134)) ([58851e1](https://github.com/pagopa/io-app/commit/58851e14cf17742d70c121ab31c2268fcd4ae0ae))


### Bug Fixes

* [[IOCOM-2464](https://pagopa.atlassian.net/browse/IOCOM-2464)] SEND timeline padding ([#7135](https://github.com/pagopa/io-app/issues/7135)) ([e44973e](https://github.com/pagopa/io-app/commit/e44973e97bad7cfca9aecea3b0bf33025dfb517d))
* **IT Wallet:** [[SIW-2663](https://pagopa.atlassian.net/browse/SIW-2663)] TypeError: Cannot convert undefined value to object ([#7142](https://github.com/pagopa/io-app/issues/7142)) ([f860d4c](https://github.com/pagopa/io-app/commit/f860d4ca2d7523a996da10caca7d877171a417ba))
* [[IOCOM-2163](https://pagopa.atlassian.net/browse/IOCOM-2163)] Accessibility focus on reminder ([#7130](https://github.com/pagopa/io-app/issues/7130)) ([03bf1a8](https://github.com/pagopa/io-app/commit/03bf1a804a7daf2155c4d8b1b9db5e89ce17aa2b))


### Chores

* [[IOBP-1790](https://pagopa.atlassian.net/browse/IOBP-1790)] Set always `payment_phase` MP tracking props ([#7133](https://github.com/pagopa/io-app/issues/7133)) ([a2d7610](https://github.com/pagopa/io-app/commit/a2d761061179cf2c18311fb04975e6ca149e85cd))
* [[IOBP-1800](https://pagopa.atlassian.net/browse/IOBP-1800)] Update wallet card categories order ([#7139](https://github.com/pagopa/io-app/issues/7139)) ([be01978](https://github.com/pagopa/io-app/commit/be019780ba6f9bdd78de36279b96a9b994d44a4a))
* [[IOPLT-1170](https://pagopa.atlassian.net/browse/IOPLT-1170)] Extend dark mode to the `MessageDetails…` components ([#7079](https://github.com/pagopa/io-app/issues/7079)) ([a42cc86](https://github.com/pagopa/io-app/commit/a42cc863e24184eaa420d3f72f9a9601dfab3f06))

## [3.8.0-rc.9](https://github.com/pagopa/io-app/compare/3.8.0-rc.8...3.8.0-rc.9) (2025-06-26)


### Bug Fixes

* [[IOPID-3209](https://pagopa.atlassian.net/browse/IOPID-3209),[IOPID-3228](https://pagopa.atlassian.net/browse/IOPID-3228)] Connectivity edge case ([#7124](https://github.com/pagopa/io-app/issues/7124)) ([cd508c8](https://github.com/pagopa/io-app/commit/cd508c844054b575553ac17c167316bf52a50ac9))
* [[IOPID-3227](https://pagopa.atlassian.net/browse/IOPID-3227)] Cannot update a component (CountdownProvider) while rendering ([#7125](https://github.com/pagopa/io-app/issues/7125)) ([fcdfabf](https://github.com/pagopa/io-app/commit/fcdfabf66e759df605a15a60e1b8699c5564c250))

## [3.8.0-rc.8](https://github.com/pagopa/io-app/compare/3.8.0-rc.7...3.8.0-rc.8) (2025-06-25)


### Features

* **IT Wallet:** [[SIW-2429](https://pagopa.atlassian.net/browse/SIW-2429),[SIW-2594](https://pagopa.atlassian.net/browse/SIW-2594)] Add user authorization via PIN/biometric for presenting requested data ([#7086](https://github.com/pagopa/io-app/issues/7086)) ([75baeb7](https://github.com/pagopa/io-app/commit/75baeb7a9e5e2dc77fc40e90facb877aabfd4422)), closes [/github.com/pagopa/io-app/blob/master/ts/features/itwallet/common/utils/itwCredentialUtils.ts#L101](https://github.com/pagopa//github.com/pagopa/io-app/blob/master/ts/features/itwallet/common/utils/itwCredentialUtils.ts/issues/L101)
* **IT Wallet:** [[SIW-2550](https://pagopa.atlassian.net/browse/SIW-2550)] Added new credential "Attestati di Laurea, Master e Dottorato" ([#7100](https://github.com/pagopa/io-app/issues/7100)) ([1528c00](https://github.com/pagopa/io-app/commit/1528c00af74f413f2d93eabd3003808efe335725))
* **IT Wallet:** [[SIW-2616](https://pagopa.atlassian.net/browse/SIW-2616)] Add playgrounds for new CIE SDK tests ([#7104](https://github.com/pagopa/io-app/issues/7104)) ([422a892](https://github.com/pagopa/io-app/commit/422a89261bd54af5d6102fe6edc38678713270ec))


### Bug Fixes

* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] metro config ([#7121](https://github.com/pagopa/io-app/issues/7121)) ([8e9472c](https://github.com/pagopa/io-app/commit/8e9472c2cb9d7a5d5fd5b7435e814a1719cb7758))
* [[IOCOM-2419](https://pagopa.atlassian.net/browse/IOCOM-2419)] Support for markdown reference-style link ([#7099](https://github.com/pagopa/io-app/issues/7099)) ([5d87461](https://github.com/pagopa/io-app/commit/5d8746135eeba94d130fe4bc1d5ce3e1b50fcfaf))
* [[IOPID-2998](https://pagopa.atlassian.net/browse/IOPID-2998),[IOPID-3000](https://pagopa.atlassian.net/browse/IOPID-3000),[IOPID-3001](https://pagopa.atlassian.net/browse/IOPID-3001),[IOPID-3002](https://pagopa.atlassian.net/browse/IOPID-3002),[IOPID-3008](https://pagopa.atlassian.net/browse/IOPID-3008),[IOPID-3009](https://pagopa.atlassian.net/browse/IOPID-3009),[IOPID-3016](https://pagopa.atlassian.net/browse/IOPID-3016)]: accessibility issues ([#7092](https://github.com/pagopa/io-app/issues/7092)) ([56ccfa2](https://github.com/pagopa/io-app/commit/56ccfa2deeafad46803d8142e658d1339d6b7cbd))
* **IT Wallet:** [[SIW-2619](https://pagopa.atlassian.net/browse/SIW-2619)] Restore CIE+PIN auth option for L2 authentication flow ([#7110](https://github.com/pagopa/io-app/issues/7110)) ([a7819e9](https://github.com/pagopa/io-app/commit/a7819e9bd0d6ff86c14d714ce35474bd0dd03c40))


### Chores

* [[IOAPPX-501](https://pagopa.atlassian.net/browse/IOAPPX-501)] Remove Detox ([#7105](https://github.com/pagopa/io-app/issues/7105)) ([6572de5](https://github.com/pagopa/io-app/commit/6572de5d73d55f6f7294dbf3899032cfd5573a60))
* [[IOPID-3199](https://pagopa.atlassian.net/browse/IOPID-3199)] Add MP events on the `CTA` and `BottomSheet` of `ShareDataScreen`s ([#7118](https://github.com/pagopa/io-app/issues/7118)) ([e270908](https://github.com/pagopa/io-app/commit/e2709081d9082513c3dc34a92a8915c972187607))

## [3.8.0-rc.7](https://github.com/pagopa/io-app/compare/3.8.0-rc.6...3.8.0-rc.7) (2025-06-24)


### Features

* [[IOCOM-2452](https://pagopa.atlassian.net/browse/IOCOM-2452)] Remove usages of legacy getVerificaRPT ([#7114](https://github.com/pagopa/io-app/issues/7114)) ([b4a03dd](https://github.com/pagopa/io-app/commit/b4a03ddc03bbc10dfc48832a939bf212db3b5df4))
* **IT Wallet:** [[SIW-2427](https://pagopa.atlassian.net/browse/SIW-2427)] Adds proximity communication ([#7073](https://github.com/pagopa/io-app/issues/7073)) ([f7e4938](https://github.com/pagopa/io-app/commit/f7e4938448524fde3c7f2897619247633afab7c9))


### Bug Fixes

* **IT Wallet:** [[SIW-2618](https://pagopa.atlassian.net/browse/SIW-2618)] Obtaining eID through L3 identification ([#7106](https://github.com/pagopa/io-app/issues/7106)) ([35ed3ab](https://github.com/pagopa/io-app/commit/35ed3ab5c31414feb2611f8f8f29620894f8bb6b))
* [[IOCOM-2450](https://pagopa.atlassian.net/browse/IOCOM-2450)] SEND banner optimistic render fix ([#7107](https://github.com/pagopa/io-app/issues/7107)) ([e61cd58](https://github.com/pagopa/io-app/commit/e61cd58fa1140aa53c6e78bafeb5da0ee9488881))


### Chores

* [[IOBP-1783](https://pagopa.atlassian.net/browse/IOBP-1783)] Increse TTL of the rptid saved ([#7113](https://github.com/pagopa/io-app/issues/7113)) ([ef67dff](https://github.com/pagopa/io-app/commit/ef67dff6dc1f198b3c3b39c000d61d293940e966))

## [3.8.0-rc.6](https://github.com/pagopa/io-app/compare/3.8.0-rc.5...3.8.0-rc.6) (2025-06-23)


### Features

* [[SIW-2221](https://pagopa.atlassian.net/browse/SIW-2221)] New Wallet L3 design ([#6991](https://github.com/pagopa/io-app/issues/6991)) ([16eee59](https://github.com/pagopa/io-app/commit/16eee595e17d3cca6e6a3533ad0ef9b379ce5835))


### Bug Fixes

* [[IOCOM-2451](https://pagopa.atlassian.net/browse/IOCOM-2451)] payment reminder alert empty focus ([#7109](https://github.com/pagopa/io-app/issues/7109)) ([129d09a](https://github.com/pagopa/io-app/commit/129d09ad8c945829fc41afc46911d499647a6e15))


### Chores

* [[IOPLT-0000](https://pagopa.atlassian.net/browse/IOPLT-0000)] Removes Sentry HttpClientErrors ([#7045](https://github.com/pagopa/io-app/issues/7045)) ([ce1ce97](https://github.com/pagopa/io-app/commit/ce1ce976df957a69be21d9590424f196bade360f))

## [3.8.0-rc.5](https://github.com/pagopa/io-app/compare/3.8.0-rc.4...3.8.0-rc.5) (2025-06-20)


### Chores

* **IT Wallet:** [[SIW-2593](https://pagopa.atlassian.net/browse/SIW-2593)] Persist `isFiscalCodeWhitelisted` across wallet resets ([#7098](https://github.com/pagopa/io-app/issues/7098)) ([e0e4aa9](https://github.com/pagopa/io-app/commit/e0e4aa9dda0a1b78beb35068cbc70a847280e5de))
* [[IOAPP-007](https://pagopa.atlassian.net/browse/IOAPP-007)] bump vision camera to `4.7.0` to have 16k page size support ([#7076](https://github.com/pagopa/io-app/issues/7076)) ([f3d4f0d](https://github.com/pagopa/io-app/commit/f3d4f0d863ab93cd29bc2571a149776753630817))
* [[IOBP-1753](https://pagopa.atlassian.net/browse/IOBP-1753)] Enable `about:*` wildcard schema inside the payment webview whitelist ([#7102](https://github.com/pagopa/io-app/issues/7102)) ([778bb53](https://github.com/pagopa/io-app/commit/778bb531bc70a5cda96eac74fe35178541f52765))

## [3.8.0-rc.4](https://github.com/pagopa/io-app/compare/3.8.0-rc.3...3.8.0-rc.4) (2025-06-19)


### Features

* **IT Wallet:** [[SIW-2219](https://pagopa.atlassian.net/browse/SIW-2219),[SIW-2275](https://pagopa.atlassian.net/browse/SIW-2275),[SIW-2277](https://pagopa.atlassian.net/browse/SIW-2277),[SIW-2278](https://pagopa.atlassian.net/browse/SIW-2278)] Handle L2 and L3 identification flow ([#6997](https://github.com/pagopa/io-app/issues/6997)) ([f9ed023](https://github.com/pagopa/io-app/commit/f9ed0234a27d379f1730aa8d4c67ee2bb59fd7e0))


### Bug Fixes

* [[IOBP-1752](https://pagopa.atlassian.net/browse/IOBP-1752)] Deeplink of CGN and payments infinite loading ([#7090](https://github.com/pagopa/io-app/issues/7090)) ([02ae085](https://github.com/pagopa/io-app/commit/02ae085bf2905502a99d0d69dd63a1a74426c95f))
* [[IOCOM-2408](https://pagopa.atlassian.net/browse/IOCOM-2408)] Proper scroll on SEND timeline ([#7096](https://github.com/pagopa/io-app/issues/7096)) ([c75fce8](https://github.com/pagopa/io-app/commit/c75fce8d0221027bfe8e1d02d88d053f066762f9))


### Chores

* **IT Wallet:** [[SIW-2493](https://pagopa.atlassian.net/browse/SIW-2493)] New failure screen for unexpected errors in remote presentation flow ([#7095](https://github.com/pagopa/io-app/issues/7095)) ([7879ee1](https://github.com/pagopa/io-app/commit/7879ee148ae966f06dff646bb96a9c96aab2fcc5))
* **IT Wallet:** [[SIW-2536](https://pagopa.atlassian.net/browse/SIW-2536)] Decouple `credentials` reducer migrations from store structure types ([#7068](https://github.com/pagopa/io-app/issues/7068)) ([0f8b8e3](https://github.com/pagopa/io-app/commit/0f8b8e380c6764603742df288ede77901aa32bba))

## [3.8.0-rc.3](https://github.com/pagopa/io-app/compare/3.8.0-rc.2...3.8.0-rc.3) (2025-06-18)


### Bug Fixes

* [[IOAPPX-500](https://pagopa.atlassian.net/browse/IOAPPX-500)] IOScrollView interpolated opacity check of NaN values ([#7094](https://github.com/pagopa/io-app/issues/7094)) ([7421de1](https://github.com/pagopa/io-app/commit/7421de12ef2c694645b01cd5f9b2fa2873eb82a8))
* **playground:** [[SIW-2573](https://pagopa.atlassian.net/browse/SIW-2573)] Fix crash in Documents on IO Playground section ([#7093](https://github.com/pagopa/io-app/issues/7093)) ([679395a](https://github.com/pagopa/io-app/commit/679395ab55fb84ae867760b8b4176d01c74e18b7))

## [3.8.0-rc.2](https://github.com/pagopa/io-app/compare/3.8.0-rc.1...3.8.0-rc.2) (2025-06-18)


### Features

* **IT Wallet:** [[SIW-2395](https://pagopa.atlassian.net/browse/SIW-2395)] Store Wallet Attestation in multiple formats ([#7077](https://github.com/pagopa/io-app/issues/7077)) ([24b8e5c](https://github.com/pagopa/io-app/commit/24b8e5cc8d6cbf8f1c3590639e4f3364c86b9294))
* [[IOBP-1744](https://pagopa.atlassian.net/browse/IOBP-1744)] Add the possibility to disable FIMS iOS cookie sharing ([#7074](https://github.com/pagopa/io-app/issues/7074)) ([283f66a](https://github.com/pagopa/io-app/commit/283f66abc1bd0f4c85108df6a21aa6be782f7ce9)), closes [/github.com/pagopa/io-services-metadata/blob/b4b3724d10b3645b2d7f5790c49cc0d7bb831ef2/status/backend.json#L55](https://github.com/pagopa//github.com/pagopa/io-services-metadata/blob/b4b3724d10b3645b2d7f5790c49cc0d7bb831ef2/status/backend.json/issues/L55) [/github.com/pagopa/io-dev-api-server/blob/3236722f6a72f034d5b4067417e368a4a7a0c0d0/src/payloads/backend.ts#L77](https://github.com/pagopa//github.com/pagopa/io-dev-api-server/blob/3236722f6a72f034d5b4067417e368a4a7a0c0d0/src/payloads/backend.ts/issues/L77)
* [[IOCOM-2152](https://pagopa.atlassian.net/browse/IOCOM-2152)] empty message search results should be announced ([#7081](https://github.com/pagopa/io-app/issues/7081)) ([e009468](https://github.com/pagopa/io-app/commit/e009468cf148a18c863df0f9e22c98c4a4d0db7b))


### Bug Fixes

* **iOS:** [[SIW-2558](https://pagopa.atlassian.net/browse/SIW-2558)] Restore `Images.xcassets` reference in `project.pbxproj` ([#7091](https://github.com/pagopa/io-app/issues/7091)) ([4e95479](https://github.com/pagopa/io-app/commit/4e9547950f2b432ff0fd466ce37eb2b3f6d9b932))

## [3.8.0-rc.1](https://github.com/pagopa/io-app/compare/3.8.0-rc.0...3.8.0-rc.1) (2025-06-17)


### Features

* [[SIW-2426](https://pagopa.atlassian.net/browse/SIW-2426),[SIW-2422](https://pagopa.atlassian.net/browse/SIW-2422)] Bluetooth proximity presentation ([#7057](https://github.com/pagopa/io-app/issues/7057)) ([c114acb](https://github.com/pagopa/io-app/commit/c114acba887657bf1433b1dcc60bdbf96acbd314))


### Bug Fixes

* [[IOBP-1755](https://pagopa.atlassian.net/browse/IOBP-1755)] IDPay missing initiative details route  ([#7089](https://github.com/pagopa/io-app/issues/7089)) ([b73373c](https://github.com/pagopa/io-app/commit/b73373c5646f69a31cf408974603ec6bf843d4eb))


### Chores

* [[IOCOM-2413](https://pagopa.atlassian.net/browse/IOCOM-2413)] SEND banner CTA screen hero picture update ([#7088](https://github.com/pagopa/io-app/issues/7088)) ([12d0add](https://github.com/pagopa/io-app/commit/12d0addb4e771a67e52e56703d0bb546c38a2d7b))

## [3.8.0-rc.0](https://github.com/pagopa/io-app/compare/3.7.0-rc.7...3.8.0-rc.0) (2025-06-17)


### Features

* [[IOCOM-2353](https://pagopa.atlassian.net/browse/IOCOM-2353)] SEND service status profile property ([#7075](https://github.com/pagopa/io-app/issues/7075)) ([39617ca](https://github.com/pagopa/io-app/commit/39617ca378a696d17f362d574365878d877d9871))
* **IT Wallet:** [[SIW-2498](https://pagopa.atlassian.net/browse/SIW-2498)] Add IT Wallet environments ([#7053](https://github.com/pagopa/io-app/issues/7053)) ([dda7f92](https://github.com/pagopa/io-app/commit/dda7f92dac1f1e104155ff75e0bc6c4de36b0630))


### Bug Fixes

* [[IOBP-1695](https://pagopa.atlassian.net/browse/IOBP-1695)] PAYMENT_HOME mixpanel event dispatched too many times ([#7082](https://github.com/pagopa/io-app/issues/7082)) ([6cc640c](https://github.com/pagopa/io-app/commit/6cc640cc9e95f9d068453951b23ca4c23d43dc8a))
* [[IOBP-1750](https://pagopa.atlassian.net/browse/IOBP-1750)] Replace radio group id property in IBAN list item ([#7078](https://github.com/pagopa/io-app/issues/7078)) ([a3e2f6d](https://github.com/pagopa/io-app/commit/a3e2f6d0e493a56a3c478f7fd7b3795921be8823))
* [[IOBP-1751](https://pagopa.atlassian.net/browse/IOBP-1751)] IDPay VirtualizedLists should never be nested inside plain ScrollViews ([#7083](https://github.com/pagopa/io-app/issues/7083)) ([96c4177](https://github.com/pagopa/io-app/commit/96c4177e5395e8887ce1a1fe8e35a1beea0ed0df))
* [[IOCOM-2439](https://pagopa.atlassian.net/browse/IOCOM-2439)] Message's eCommerce API ([#7087](https://github.com/pagopa/io-app/issues/7087)) ([bbb991b](https://github.com/pagopa/io-app/commit/bbb991b10c3b3fad8e7e31279b5c5a301dbec38b))


### Chores

* [[IOPID-3127](https://pagopa.atlassian.net/browse/IOPID-3127)] Update io-react-native-login-utils ([#7055](https://github.com/pagopa/io-app/issues/7055)) ([4e842f3](https://github.com/pagopa/io-app/commit/4e842f3c26cc70c29500342b130a437a7477aab6)), closes [/github.com/pagopa/io-app/pull/7055/files#diff-8cf30b709a866dcd52110f3b09388811e31649432aed91eea32f63279c0ed955](https://github.com/pagopa//github.com/pagopa/io-app/pull/7055/files/issues/diff-8cf30b709a866dcd52110f3b09388811e31649432aed91eea32f63279c0ed955)
* **IT Wallet:** [[SIW-2535](https://pagopa.atlassian.net/browse/SIW-2535)] Add tests for `credentials` reducer migrations ([#7067](https://github.com/pagopa/io-app/issues/7067)) ([b19205a](https://github.com/pagopa/io-app/commit/b19205abb3de332eee77d8a66d039f22d397e235))
* [[IOBP-1739](https://pagopa.atlassian.net/browse/IOBP-1739)] Add refetch latest receipts delay after closing the payment flow ([#7080](https://github.com/pagopa/io-app/issues/7080)) ([cac9db0](https://github.com/pagopa/io-app/commit/cac9db0222771321341105a84186633121d07ec6))
* [[IOBP-1746](https://pagopa.atlassian.net/browse/IOBP-1746)] Update cdc TOS ([#7072](https://github.com/pagopa/io-app/issues/7072)) ([2e501e7](https://github.com/pagopa/io-app/commit/2e501e73f6acd173a916f8cbee870866de2abde2))
* [[IOPLT-1169](https://pagopa.atlassian.net/browse/IOPLT-1169)] Add static version to `AnimatedPictogram` when `reduceMotion` is enabled ([#7071](https://github.com/pagopa/io-app/issues/7071)) ([098fdec](https://github.com/pagopa/io-app/commit/098fdecd504d2140a945459259caaba2ebc02472))

## [3.7.0-rc.7](https://github.com/pagopa/io-app/compare/3.7.0-rc.6...3.7.0-rc.7) (2025-06-12)


### Bug Fixes

* [[IOAPPX-499](https://pagopa.atlassian.net/browse/IOAPPX-499)] Ensure barcode scanner is re-enabled after closing file picker ([#7062](https://github.com/pagopa/io-app/issues/7062)) ([5f3ed46](https://github.com/pagopa/io-app/commit/5f3ed4685000872517f44c428dc83adfc066fe80))

## [3.7.0-rc.6](https://github.com/pagopa/io-app/compare/3.7.0-rc.5...3.7.0-rc.6) (2025-06-11)


### Features

* [[IOCOM-2301](https://pagopa.atlassian.net/browse/IOCOM-2301),[IOCOM-2414](https://pagopa.atlassian.net/browse/IOCOM-2414)] Message payments V2 ([#7054](https://github.com/pagopa/io-app/issues/7054)) ([38ee8aa](https://github.com/pagopa/io-app/commit/38ee8aa383bdb1f5c28b1062946cd18b1849e67e))


### Chores

* [[IOPID-2944](https://pagopa.atlassian.net/browse/IOPID-2944)] Add remote and local `activeSessionLogin` feature flags ([#7059](https://github.com/pagopa/io-app/issues/7059)) ([08ae802](https://github.com/pagopa/io-app/commit/08ae802e04fa37d4270b800376ece061f03a0c0f))
* **IT Wallet:** [[SIW-2533](https://pagopa.atlassian.net/browse/SIW-2533)] Add back online alert within offline wallet ([#7066](https://github.com/pagopa/io-app/issues/7066)) ([dd752e5](https://github.com/pagopa/io-app/commit/dd752e574575c1712ad42d12319d428e43d6ba1d))

## [3.7.0-rc.5](https://github.com/pagopa/io-app/compare/3.7.0-rc.4...3.7.0-rc.5) (2025-06-10)

## [3.7.0-rc.4](https://github.com/pagopa/io-app/compare/3.7.0-rc.3...3.7.0-rc.4) (2025-06-09)


### Features

* **IT Wallet:** [[SIW-2298](https://pagopa.atlassian.net/browse/SIW-2298)] Elimination local FF for L3 ([#6986](https://github.com/pagopa/io-app/issues/6986)) ([43b0099](https://github.com/pagopa/io-app/commit/43b0099bd14005d87b20ceb86cda1d5028c51caf))


### Bug Fixes

* [[IOAPPX-498](https://pagopa.atlassian.net/browse/IOAPPX-498)] Document picker not opening ([#7061](https://github.com/pagopa/io-app/issues/7061)) ([c81c0e6](https://github.com/pagopa/io-app/commit/c81c0e6b3960529efe1b58459ef2179a16a76815))


### Chores

* [[IOBP-1734](https://pagopa.atlassian.net/browse/IOBP-1734)] Add CdC mixpanel tracking events ([#7060](https://github.com/pagopa/io-app/issues/7060)) ([9954a45](https://github.com/pagopa/io-app/commit/9954a450ab5c2b2ed3de11b1c2e0d20afcddbb13))
* [[IOPLT-1106](https://pagopa.atlassian.net/browse/IOPLT-1106)] Specify the `space` value in the `Stack...` components if it is not already set ([#7051](https://github.com/pagopa/io-app/issues/7051)) ([4d09e6a](https://github.com/pagopa/io-app/commit/4d09e6a967584879a8ac8ba2d3bc81e82a71223b))

## [3.7.0-rc.3](https://github.com/pagopa/io-app/compare/3.7.0-rc.2...3.7.0-rc.3) (2025-06-06)


### Features

* **IT Wallet:** [[SIW-2259](https://pagopa.atlassian.net/browse/SIW-2259),[SIW-2473](https://pagopa.atlassian.net/browse/SIW-2473)] New driving license details ([#6989](https://github.com/pagopa/io-app/issues/6989)) ([af76816](https://github.com/pagopa/io-app/commit/af76816c331029f922b279e35711c84523ca974c))
* **IT Wallet:** [[SIW-2268](https://pagopa.atlassian.net/browse/SIW-2268),[SIW-2269](https://pagopa.atlassian.net/browse/SIW-2269),[SIW-2361](https://pagopa.atlassian.net/browse/SIW-2361)] Preparation screen for CIE flow using L3 as authentication method ([#6968](https://github.com/pagopa/io-app/issues/6968)) ([ef86fe5](https://github.com/pagopa/io-app/commit/ef86fe5e2df2a153b6a2200fb6b070aaddd436f8))
* [[IOBP-1598](https://pagopa.atlassian.net/browse/IOBP-1598)] Listitem swipe action component ([#6911](https://github.com/pagopa/io-app/issues/6911)) ([116a691](https://github.com/pagopa/io-app/commit/116a691f202c2d7b9610e6b0248b8105ab63514f))


### Bug Fixes

* **IT Wallet:** [[SIW-2492](https://pagopa.atlassian.net/browse/SIW-2492)] Infinite loading when starting a presentation while another one is pending ([#7042](https://github.com/pagopa/io-app/issues/7042)) ([49101ff](https://github.com/pagopa/io-app/commit/49101ffd019023a53529a8dc80fd51144c21e05d))


### Chores

* [[IOCOM-2412](https://pagopa.atlassian.net/browse/IOCOM-2412)] Remove Roboto ([#7056](https://github.com/pagopa/io-app/issues/7056)) ([adb498c](https://github.com/pagopa/io-app/commit/adb498cd9d0c308088922453e9069373a2fde24b))

## [3.7.0-rc.2](https://github.com/pagopa/io-app/compare/3.7.0-rc.1...3.7.0-rc.2) (2025-06-05)


### Chores

* [[IOCOM-2398](https://pagopa.atlassian.net/browse/IOCOM-2398),[IOCOM-2373](https://pagopa.atlassian.net/browse/IOCOM-2373)] update i18n and color for SEND engagement banner ([#7052](https://github.com/pagopa/io-app/issues/7052)) ([8b5af2a](https://github.com/pagopa/io-app/commit/8b5af2a4c3a1fe21e83e3bf6e4cedf01284d673b))

## [3.7.0-rc.1](https://github.com/pagopa/io-app/compare/3.7.0-rc.0...3.7.0-rc.1) (2025-06-04)


### Chores

* **CdC:** [[IOBP-1535](https://pagopa.atlassian.net/browse/IOBP-1535)] Add CdC FIMS with remote url and service configuration ([#7044](https://github.com/pagopa/io-app/issues/7044)) ([ba07e32](https://github.com/pagopa/io-app/commit/ba07e3204906cc96eb4d2a47645b7ff722497ef8)), closes [/#diff-cfa4376631b208ff63ccc712193e710058b0643d98742d83dc64111ed7854ebcR11-R19](https://github.com/pagopa///issues/diff-cfa4376631b208ff63ccc712193e710058b0643d98742d83dc64111ed7854ebcR11-R19) [/#diff-26cadf9600bdf09b95047a17d044bff33fd2cd638c7a958667bb5e60e02c6a68R1-R23](https://github.com/pagopa///issues/diff-26cadf9600bdf09b95047a17d044bff33fd2cd638c7a958667bb5e60e02c6a68R1-R23)

## [3.7.0-rc.0](https://github.com/pagopa/io-app/compare/3.6.0-rc.9...3.7.0-rc.0) (2025-06-04)


### Features

* [[IOPLT-1034](https://pagopa.atlassian.net/browse/IOPLT-1034)] Upgrade react-native to 0.78.2 ([#6888](https://github.com/pagopa/io-app/issues/6888)) ([bddf2ad](https://github.com/pagopa/io-app/commit/bddf2ad05e4b3d5be991d3fce834158f8ad90caa)), closes [pagopa/io-react-native-login-utils#20](https://github.com/pagopa/io-react-native-login-utils/issues/20)


### Bug Fixes

* [[IOBP-1726](https://pagopa.atlassian.net/browse/IOBP-1726)] Add missing key to Markdown Body element ([#7041](https://github.com/pagopa/io-app/issues/7041)) ([3370c7d](https://github.com/pagopa/io-app/commit/3370c7d3304ed059a92afbc96ad4954a9b5b144e))
* [[IOPLT-000](https://pagopa.atlassian.net/browse/IOPLT-000)] Restore icon and splash screen visualization ([#7043](https://github.com/pagopa/io-app/issues/7043)) ([9e2b700](https://github.com/pagopa/io-app/commit/9e2b700bfa481bb93ec742ca23f0dbcd6404fc2a))


### Chores

* [[IOBP-1723](https://pagopa.atlassian.net/browse/IOBP-1723)] Disable pagoPA UAT toggle if app is in local env ([#7040](https://github.com/pagopa/io-app/issues/7040)) ([3d2e8b7](https://github.com/pagopa/io-app/commit/3d2e8b7e6f6804f894d65c5a10b2f44a2586644d))
* [[IOCOM-2409](https://pagopa.atlassian.net/browse/IOCOM-2409)] Send engagement banner full logic ([#7048](https://github.com/pagopa/io-app/issues/7048)) ([0a3bc2c](https://github.com/pagopa/io-app/commit/0a3bc2ccfe6af8e8694afffea6ee6bc32905f473))
* [[IOPID-2962](https://pagopa.atlassian.net/browse/IOPID-2962)]: add logout events and fix logout logic ([#7031](https://github.com/pagopa/io-app/issues/7031)) ([d0a3ac6](https://github.com/pagopa/io-app/commit/d0a3ac6ad3a05df2a1e4a0cc76f7c78e0e2071db))
* [[IOPLT-1158](https://pagopa.atlassian.net/browse/IOPLT-1158)] Reduces connectivity polling time to fetch ([#7047](https://github.com/pagopa/io-app/issues/7047)) ([ab3d9d4](https://github.com/pagopa/io-app/commit/ab3d9d442be9c4ec0e0939c5f5f7b3580f5749d3))

## [3.6.0-rc.9](https://github.com/pagopa/io-app/compare/3.6.0-rc.8...3.6.0-rc.9) (2025-05-30)


### Bug Fixes

* [[IOBP-1722](https://pagopa.atlassian.net/browse/IOBP-1722)] CGN Barcode width scale ([#7039](https://github.com/pagopa/io-app/issues/7039)) ([75eb85e](https://github.com/pagopa/io-app/commit/75eb85e463a9268804180e76ee6773a4fe6d9d4f))


### Chores

* [[IOPLT-1155](https://pagopa.atlassian.net/browse/IOPLT-1155)] Add support for `AnimatedPictogram` in the `OperationResultScreenContent` ([#7023](https://github.com/pagopa/io-app/issues/7023)) ([50e7435](https://github.com/pagopa/io-app/commit/50e74356b46b9da695506b77ef3912483db32a16))

## [3.6.0-rc.8](https://github.com/pagopa/io-app/compare/3.6.0-rc.7...3.6.0-rc.8) (2025-05-30)


### Bug Fixes

* **IT Wallet:** [[SIW-2469](https://pagopa.atlassian.net/browse/SIW-2469)] Disable gesture navigation in the final presentation screen ([#7033](https://github.com/pagopa/io-app/issues/7033)) ([324cada](https://github.com/pagopa/io-app/commit/324cada85863f13997c74b073974a35dd5f62651))

## [3.6.0-rc.7](https://github.com/pagopa/io-app/compare/3.6.0-rc.6...3.6.0-rc.7) (2025-05-29)


### Features

* **IT Wallet:** [[SIW-2436](https://pagopa.atlassian.net/browse/SIW-2436)] Remote presentation failure screen for invalid credentials  ([#7021](https://github.com/pagopa/io-app/issues/7021)) ([6ac27e2](https://github.com/pagopa/io-app/commit/6ac27e2a3cfa317d2cd95be54d132c54264fa960))


### Bug Fixes

* **IT Wallet:** [[SIW-2349](https://pagopa.atlassian.net/browse/SIW-2349)] Fix double header glitch in offline wallet screen ([#7036](https://github.com/pagopa/io-app/issues/7036)) ([c8ac224](https://github.com/pagopa/io-app/commit/c8ac224995a10250cf3560bc25e6ead43572773a))
* **IT Wallet:** [[SIW-2445](https://pagopa.atlassian.net/browse/SIW-2445)] Infinite loading screen when starting presentation after full authentication ([#7030](https://github.com/pagopa/io-app/issues/7030)) ([08eab78](https://github.com/pagopa/io-app/commit/08eab78ae7fd5765f1c6589f80f3540e2e31b658))
* [[IOPLT-0](https://pagopa.atlassian.net/browse/IOPLT-0)] Missing dot in offline banner ([#7034](https://github.com/pagopa/io-app/issues/7034)) ([92b7696](https://github.com/pagopa/io-app/commit/92b7696b6a451e13343479c22334209a72fd9286))


### Chores

* [[IOPLT-1149](https://pagopa.atlassian.net/browse/IOPLT-1149)] Normalise threshold used to hide elements on smaller screens ([#7032](https://github.com/pagopa/io-app/issues/7032)) ([52f2ef9](https://github.com/pagopa/io-app/commit/52f2ef9cc8d9b19c6af4874818c98305f696988e))

## [3.6.0-rc.6](https://github.com/pagopa/io-app/compare/3.6.0-rc.5...3.6.0-rc.6) (2025-05-28)


### Bug Fixes

* **IT Wallet:** [[SIW-2349](https://pagopa.atlassian.net/browse/SIW-2349)] Fix double header glitch in offline wallet screen (Android) ([#7006](https://github.com/pagopa/io-app/issues/7006)) ([eb18993](https://github.com/pagopa/io-app/commit/eb18993eba06996d20c14bbd1531be87c8d9661a))


### Chores

* [[IOCOM-2368](https://pagopa.atlassian.net/browse/IOCOM-2368)] SEND banner i18n update ([#7029](https://github.com/pagopa/io-app/issues/7029)) ([92895e0](https://github.com/pagopa/io-app/commit/92895e0defa842d51970f71c9c84be37bbd6105d))
* [[IOPLT-1157](https://pagopa.atlassian.net/browse/IOPLT-1157)] Remove theme-related hooks ([#7028](https://github.com/pagopa/io-app/issues/7028)) ([fd55daa](https://github.com/pagopa/io-app/commit/fd55daa450741e3bf149ec2b3b738119a4de5e02))

## [3.6.0-rc.5](https://github.com/pagopa/io-app/compare/3.6.0-rc.4...3.6.0-rc.5) (2025-05-27)


### Features

* [[IOCOM-2146](https://pagopa.atlassian.net/browse/IOCOM-2146),[IOCOM-2149](https://pagopa.atlassian.net/browse/IOCOM-2149)] Announce archive/restore ([#7015](https://github.com/pagopa/io-app/issues/7015)) ([2374446](https://github.com/pagopa/io-app/commit/23744463854eb05d0ec22bd9339f3b2919fba046))
* **IT Wallet:** [[SIW-2444](https://pagopa.atlassian.net/browse/SIW-2444)] Add `useOfflineToastGuard` when opening FIMS from MDL details ([#7016](https://github.com/pagopa/io-app/issues/7016)) ([851da3c](https://github.com/pagopa/io-app/commit/851da3c88843c4ab30519c7d7c6a449733b1cae6))


### Bug Fixes

* [[IOBP-1700](https://pagopa.atlassian.net/browse/IOBP-1700)] Payment webview alert flow closed ([#7025](https://github.com/pagopa/io-app/issues/7025)) ([1b26fed](https://github.com/pagopa/io-app/commit/1b26fed89af7bb19bcdf778729d89235d890db17))


### Chores

* **IT Wallet:** [[SIW-2397](https://pagopa.atlassian.net/browse/SIW-2397)] Update actions in `ItwPaywallComponent` ([#7022](https://github.com/pagopa/io-app/issues/7022)) ([9dc7812](https://github.com/pagopa/io-app/commit/9dc7812c32d1eff4eeabb4ce8bfbbdeba16fbc5d))
* **IT Wallet:** [[SIW-2435](https://pagopa.atlassian.net/browse/SIW-2435)] Update discovery info component ([#7013](https://github.com/pagopa/io-app/issues/7013)) ([0d2ba95](https://github.com/pagopa/io-app/commit/0d2ba9595f061e5d59fe3f187242045b76d9bc5c))
* [[IOBP-1696](https://pagopa.atlassian.net/browse/IOBP-1696)] Add missing key in list render children ([#7018](https://github.com/pagopa/io-app/issues/7018)) ([acadb55](https://github.com/pagopa/io-app/commit/acadb550f6a53c7b9c6c3683570534d92f89222e))

## [3.6.0-rc.4](https://github.com/pagopa/io-app/compare/3.6.0-rc.3...3.6.0-rc.4) (2025-05-26)


### Features

* **IT Wallet:** [[SIW-2376](https://pagopa.atlassian.net/browse/SIW-2376)] Add FAQ link for devices that do not support NFC ([#7019](https://github.com/pagopa/io-app/issues/7019)) ([eb82b7f](https://github.com/pagopa/io-app/commit/eb82b7fd3b36dcc1be01ead40c167270f698e0fb))
* [[IOCOM-2372](https://pagopa.atlassian.net/browse/IOCOM-2372)] SEND banner copy + pictogram update ([#7020](https://github.com/pagopa/io-app/issues/7020)) ([6e89fb0](https://github.com/pagopa/io-app/commit/6e89fb00666adac99e254f9bb9b0b0027668c7ad))
* **IT Wallet:** [[SIW-2390](https://pagopa.atlassian.net/browse/SIW-2390)] Start upgrade flow with NFC status validation ([#6981](https://github.com/pagopa/io-app/issues/6981)) ([eddb546](https://github.com/pagopa/io-app/commit/eddb5463e6f587ff1571ce99616f29700ed9dcd5))
* [[IOPLT-1109](https://pagopa.atlassian.net/browse/IOPLT-1109)] Add the new `IOScrollViewWithReveal` specifically designed for IT Wallet ([#6992](https://github.com/pagopa/io-app/issues/6992)) ([84bc8b2](https://github.com/pagopa/io-app/commit/84bc8b293826eecc3d4905894317369845367edf))
* [[IOPLT-1140](https://pagopa.atlassian.net/browse/IOPLT-1140)] Blacklist routes logic to avoid status alert presentation ([#7008](https://github.com/pagopa/io-app/issues/7008)) ([82b76fc](https://github.com/pagopa/io-app/commit/82b76fcd81a243f8be635e24272a168a085b696d))
* [[IOPLT-1151](https://pagopa.atlassian.net/browse/IOPLT-1151)] Moves polling call to backend to native fetch instead of net info library ([#7012](https://github.com/pagopa/io-app/issues/7012)) ([bf2b5e3](https://github.com/pagopa/io-app/commit/bf2b5e3a401404b54bb478c5feee983183f98347))


### Bug Fixes

* [[IOCOM-2378](https://pagopa.atlassian.net/browse/IOCOM-2378)] Continuos registration of push notification's token ([#7009](https://github.com/pagopa/io-app/issues/7009)) ([b599b6f](https://github.com/pagopa/io-app/commit/b599b6f737b83a7a99eee2615151d68ed5dbca30))
* **IT Wallet:** [[SIW-2410](https://pagopa.atlassian.net/browse/SIW-2410)] Unrecognized attribute in presentation disclosures screen ([#7011](https://github.com/pagopa/io-app/issues/7011)) ([0d832cd](https://github.com/pagopa/io-app/commit/0d832cdc196763c84784f60221a6e6cd90c94d5d))
* **IT Wallet:** [[SIW-2421](https://pagopa.atlassian.net/browse/SIW-2421)] Fix wallet offline flow mixpanel tracking ([#7007](https://github.com/pagopa/io-app/issues/7007)) ([7956eef](https://github.com/pagopa/io-app/commit/7956eef7ea33e765bc0b7ce33edd2a962460b0bd))


### Chores

* [[IOBP-1335](https://pagopa.atlassian.net/browse/IOBP-1335)] Add CGN barcode while generating a discount code ([#7017](https://github.com/pagopa/io-app/issues/7017)) ([5611b05](https://github.com/pagopa/io-app/commit/5611b0555a22c22b134dcd3f94065f6c97f19de2))

## [3.6.0-rc.3](https://github.com/pagopa/io-app/compare/3.6.0-rc.2...3.6.0-rc.3) (2025-05-23)


### Bug Fixes

* [[IOPID-2953](https://pagopa.atlassian.net/browse/IOPID-2953)] Lollipop key generation tracking ([#7001](https://github.com/pagopa/io-app/issues/7001)) ([4b6226a](https://github.com/pagopa/io-app/commit/4b6226ac6212cb51cb82937a885f4e1091d09892))
* **IT Wallet:** [[SIW-2366](https://pagopa.atlassian.net/browse/SIW-2366)] Display image claims in the presentation disclosure screen ([#7002](https://github.com/pagopa/io-app/issues/7002)) ([f2a237e](https://github.com/pagopa/io-app/commit/f2a237ecf1d0323c4f4abcbb7e451dd3a18349c7))


### Chores

* [[IOPLT-805](https://pagopa.atlassian.net/browse/IOPLT-805)] Add iOS and Android app icons for the canary release ([#6930](https://github.com/pagopa/io-app/issues/6930)) ([e21c056](https://github.com/pagopa/io-app/commit/e21c05659e3ed60aa3deaa9991691605d737bfa7))

## [3.6.0-rc.2](https://github.com/pagopa/io-app/compare/3.6.0-rc.1...3.6.0-rc.2) (2025-05-22)


### Features

* **IT Wallet:** [[SIW-2347](https://pagopa.atlassian.net/browse/SIW-2347)] Enable attestation generation with fallback over TEE ([#6995](https://github.com/pagopa/io-app/issues/6995)) ([2e423e8](https://github.com/pagopa/io-app/commit/2e423e8165240743100b52eecae83e3ba398c365))
* **IT Wallet:** [[SIW-2411](https://pagopa.atlassian.net/browse/SIW-2411)] Track banner and tap events in offline banner ([#7003](https://github.com/pagopa/io-app/issues/7003)) ([8851cb0](https://github.com/pagopa/io-app/commit/8851cb00e6d157782e2cf9d966f51543a1ebc839))


### Chores

* **IT Wallet:** [[SIW-2424](https://pagopa.atlassian.net/browse/SIW-2424)] Remove banners within offline app ([#7000](https://github.com/pagopa/io-app/issues/7000)) ([bfd0288](https://github.com/pagopa/io-app/commit/bfd0288753b693bb1d6d021fcd6b4d18a49754e2))
* **IT Wallet:** [[SIW-2439](https://pagopa.atlassian.net/browse/SIW-2439)] Add missing test for store migration (43→44) ([#7005](https://github.com/pagopa/io-app/issues/7005)) ([6a88faa](https://github.com/pagopa/io-app/commit/6a88faad6f736c6aaf77f4b0f933c1a226c00bc1))

## [3.6.0-rc.1](https://github.com/pagopa/io-app/compare/3.6.0-rc.0...3.6.0-rc.1) (2025-05-21)

## [3.6.0-rc.0](https://github.com/pagopa/io-app/compare/3.5.0-rc.7...3.6.0-rc.0) (2025-05-21)


### Features

* **IT Wallet:** [[SIW-2407](https://pagopa.atlassian.net/browse/SIW-2407)] Add reducer, saga, and selector to detect NFC support ([#6985](https://github.com/pagopa/io-app/issues/6985)) ([a03550a](https://github.com/pagopa/io-app/commit/a03550ab5b0f7391761f92650f533099c1410226))
* [[IOCOM-2145](https://pagopa.atlassian.net/browse/IOCOM-2145),[IOCOM-2297](https://pagopa.atlassian.net/browse/IOCOM-2297)] Announce selected message when archiving ([#6984](https://github.com/pagopa/io-app/issues/6984)) ([d96aabe](https://github.com/pagopa/io-app/commit/d96aabea42e0ed63a6245871c53059438d523c36))
* [[IOCOM-2315](https://pagopa.atlassian.net/browse/IOCOM-2315)] Automatic pdf extension on messages' attachments ([#6965](https://github.com/pagopa/io-app/issues/6965)) ([e043731](https://github.com/pagopa/io-app/commit/e043731b1bb7c1d4e7a1d29146ec7e66ed47183e))
* [[IOPID-2958](https://pagopa.atlassian.net/browse/IOPID-2958)] add MP tracking on 404 error page ([#6987](https://github.com/pagopa/io-app/issues/6987)) ([61a924f](https://github.com/pagopa/io-app/commit/61a924f65d2a8155af8912f1403137bbb367468e))
* [[SIW-1971](https://pagopa.atlassian.net/browse/SIW-1971),[SIW-2255](https://pagopa.atlassian.net/browse/SIW-2255),[SIW-2258](https://pagopa.atlassian.net/browse/SIW-2258)] Remote presentation error handling ([#6917](https://github.com/pagopa/io-app/issues/6917)) ([8114179](https://github.com/pagopa/io-app/commit/8114179501e4bf5edd3de400caf8df12d1bccdcd))
* [[SIW-2327](https://pagopa.atlassian.net/browse/SIW-2327)] Auth Response Error ([#6963](https://github.com/pagopa/io-app/issues/6963)) ([9de2845](https://github.com/pagopa/io-app/commit/9de28454fa51f4cf4a3f04fdba3aaf5f93a7344f))


### Bug Fixes

* **IT Wallet:** [[SIW-000](https://pagopa.atlassian.net/browse/SIW-000)] Crash navigating to ITW discovery screen from CTAs ([#6990](https://github.com/pagopa/io-app/issues/6990)) ([b421e45](https://github.com/pagopa/io-app/commit/b421e451ec00ab7a5e22d142f1777e1db79de921))
* **IT Wallet:** [[SIW-2408](https://pagopa.atlassian.net/browse/SIW-2408)] Show dismissal dialog in missing credentials failure screen ([#6996](https://github.com/pagopa/io-app/issues/6996)) ([264210a](https://github.com/pagopa/io-app/commit/264210a49e6c689c1d758764042ecd8925d6aad8))
* [[IOCOM-2361](https://pagopa.atlassian.net/browse/IOCOM-2361)] Support for HTTP on messages and services IOMarkdown ([#6988](https://github.com/pagopa/io-app/issues/6988)) ([193dc24](https://github.com/pagopa/io-app/commit/193dc2449df691ba6de4bbd06447ba192c63abdd))
* [[IOPLT-1118](https://pagopa.atlassian.net/browse/IOPLT-1118)] Disable the iridescent effect on `ItwCredentialTrustmark` if `reduceMotion` is enabled ([#6947](https://github.com/pagopa/io-app/issues/6947)) ([019862c](https://github.com/pagopa/io-app/commit/019862c17836cc71d5c580604aa1f89c1c08ef93))


### Chores

* [[IOBP-1556](https://pagopa.atlassian.net/browse/IOBP-1556)] Add analytics for delete wallet payment method event ([#6982](https://github.com/pagopa/io-app/issues/6982)) ([0598197](https://github.com/pagopa/io-app/commit/059819715f5d9751fe8fd712002364c6d78795bb))
* [[IOBP-1606](https://pagopa.atlassian.net/browse/IOBP-1606),[IOBP-1609](https://pagopa.atlassian.net/browse/IOBP-1609)] Handled the payments ongoing error during the payment flow ([#6932](https://github.com/pagopa/io-app/issues/6932)) ([fa3aebe](https://github.com/pagopa/io-app/commit/fa3aebedbee914be5d19f7292ce4bf76a8652f1e))
* [[IOCOM-2337](https://pagopa.atlassian.net/browse/IOCOM-2337)] services selectors rename ([#6993](https://github.com/pagopa/io-app/issues/6993)) ([204902a](https://github.com/pagopa/io-app/commit/204902a5caae8d5b28011d2dc876a3a2a57d1164))
* **IT Wallet:** [[SIW-2008](https://pagopa.atlassian.net/browse/SIW-2008)] Remove offline wallet feature flag ([#6994](https://github.com/pagopa/io-app/issues/6994)) ([7e7e313](https://github.com/pagopa/io-app/commit/7e7e313d42a523daf7f70a1cfe38cfe4d767b505))
* [[IOPLT-981](https://pagopa.atlassian.net/browse/IOPLT-981)] Add dark mode version to some IDP logos ([#6750](https://github.com/pagopa/io-app/issues/6750)) ([7159162](https://github.com/pagopa/io-app/commit/7159162cec42a4dbb3a69926071ee7b02596ca36))

## [3.5.0-rc.8](https://github.com/pagopa/io-app/compare/3.5.0-rc.7...3.5.0-rc.8) (2025-05-19)


### Bug Fixes

* crash navigating to ITW discovery screen from CTAs ([f3ab596](https://github.com/pagopa/io-app/commit/f3ab5960ddbc30f6bf4da482c622ce96dfed47ee))


### Chores

* **release:** 3.5.0-rc.8 ([910a9c0](https://github.com/pagopa/io-app/commit/910a9c0bff5c29c667d9373b80877d41fef0ca55))

## [3.5.0-rc.7](https://github.com/pagopa/io-app/compare/3.5.0-rc.6...3.5.0-rc.7) (2025-05-15)


### Features

* **IT Wallet:** [[SIW-2107](https://pagopa.atlassian.net/browse/SIW-2107)] Implement Trial System to enable L3 features ([#6946](https://github.com/pagopa/io-app/issues/6946)) ([f109d3b](https://github.com/pagopa/io-app/commit/f109d3b3ba13fd1a608e20dee8790b84430074d3))
* **IT Wallet:** [[SIW-2224](https://pagopa.atlassian.net/browse/SIW-2224)] Implement wallet offline Mixpanel tracking  ([#6920](https://github.com/pagopa/io-app/issues/6920)) ([bd8baf7](https://github.com/pagopa/io-app/commit/bd8baf7bc0fe46d464ffd90fc88c35c61baf3222))
* **IT Wallet:** [[SIW-2270](https://pagopa.atlassian.net/browse/SIW-2270),[SIW-2271](https://pagopa.atlassian.net/browse/SIW-2271)] add CIE warning screen and related messages ([#6962](https://github.com/pagopa/io-app/issues/6962)) ([1aa386f](https://github.com/pagopa/io-app/commit/1aa386fbb6e7d8f5e6b8e7aed13bae0080b5a945))


### Bug Fixes

* [[IOAPPX-497](https://pagopa.atlassian.net/browse/IOAPPX-497)] Button foreground color on disable state update ([#6980](https://github.com/pagopa/io-app/issues/6980)) ([b86b000](https://github.com/pagopa/io-app/commit/b86b00020832aa51857946ac510b20422aff1435)), closes [/github.com/pagopa/io-app/pull/6750#issuecomment-2879310599](https://github.com/pagopa//github.com/pagopa/io-app/pull/6750/issues/issuecomment-2879310599) [/github.com/pagopa/io-app/pull/6750#issuecomment-2879310599](https://github.com/pagopa//github.com/pagopa/io-app/pull/6750/issues/issuecomment-2879310599)


### Chores

* [[IOBP-1646](https://pagopa.atlassian.net/browse/IOBP-1646)] Track MyBank PSP banner on mixpanel ([#6979](https://github.com/pagopa/io-app/issues/6979)) ([5c8dd40](https://github.com/pagopa/io-app/commit/5c8dd40a6d7daaad7dcd14186c72d6420d64d943))

## [3.5.0-rc.6](https://github.com/pagopa/io-app/compare/3.5.0-rc.5...3.5.0-rc.6) (2025-05-14)


### Features

* **IT Wallet:** [[SIW-2349](https://pagopa.atlassian.net/browse/SIW-2349)] Add `ItwPaywallComponent` ([#6954](https://github.com/pagopa/io-app/issues/6954)) ([4a69dab](https://github.com/pagopa/io-app/commit/4a69dabbf664048ccf44d93ec9a98e25ae676e85))
* [[IOCOM-2343](https://pagopa.atlassian.net/browse/IOCOM-2343)] SEND banner i18n update ([#6976](https://github.com/pagopa/io-app/issues/6976)) ([bc70cb5](https://github.com/pagopa/io-app/commit/bc70cb5623f5b165650b9a08d473c641ec95560d))
* **IT Wallet:** [[SIW-2281](https://pagopa.atlassian.net/browse/SIW-2281)] Add same device presentation ([#6970](https://github.com/pagopa/io-app/issues/6970)) ([7cd4979](https://github.com/pagopa/io-app/commit/7cd49797d24480442b3cef44b051256f5015e00a))
* [[IOCOM-2335](https://pagopa.atlassian.net/browse/IOCOM-2335)] addition of SEND preferences request to startupSaga ([#6971](https://github.com/pagopa/io-app/issues/6971)) ([320115b](https://github.com/pagopa/io-app/commit/320115bf78b6619413a3263a840bf1d3838e6256))
* **IT Wallet:** [[SIW-2301](https://pagopa.atlassian.net/browse/SIW-2301)] Track exception on sentry ([#6913](https://github.com/pagopa/io-app/issues/6913)) ([d9f213b](https://github.com/pagopa/io-app/commit/d9f213bd31a156a7f09df22ff89daba226126c13))


### Chores

* [[IOCOM-2364](https://pagopa.atlassian.net/browse/IOCOM-2364)] add `reason` to `PN_SERVICE_STATUS_CHANGE_ERROR` ([#6975](https://github.com/pagopa/io-app/issues/6975)) ([715d639](https://github.com/pagopa/io-app/commit/715d639a1a42ed79764713ebf9d9598466d7ce92))

## [3.5.0-rc.5](https://github.com/pagopa/io-app/compare/3.5.0-rc.4...3.5.0-rc.5) (2025-05-13)


### Features

* **IT Wallet:** [[SIW-2309](https://pagopa.atlassian.net/browse/SIW-2309)] Add link to offline FAQ on click of offline banner ([#6972](https://github.com/pagopa/io-app/issues/6972)) ([708186c](https://github.com/pagopa/io-app/commit/708186c50bcd375e5d80d535bcd856ee377faf71))


### Bug Fixes

* [[IOAPPX-496](https://pagopa.atlassian.net/browse/IOAPPX-496)] update design system version ([#6974](https://github.com/pagopa/io-app/issues/6974)) ([37c9950](https://github.com/pagopa/io-app/commit/37c99506eccce0ded1a1cc8371e142224072d2ae))
* [[IOPID-2806](https://pagopa.atlassian.net/browse/IOPID-2806)] Add `maxFontSizeMultiplier` to `EmailInsertScreen` ([#6969](https://github.com/pagopa/io-app/issues/6969)) ([503786a](https://github.com/pagopa/io-app/commit/503786aee802acde060e4b5087dfc98bbe7cbcd6))

## [3.5.0-rc.4](https://github.com/pagopa/io-app/compare/3.5.0-rc.3...3.5.0-rc.4) (2025-05-12)


### Features

* **IT Wallet:** [[SIW-2279](https://pagopa.atlassian.net/browse/SIW-2279)]  Add Informative Offline Usage Banner ([#6924](https://github.com/pagopa/io-app/issues/6924)) ([2e329d4](https://github.com/pagopa/io-app/commit/2e329d44c31e545ee9dfe5778d48f35f647fa2b9))
* [[IOCOM-2336](https://pagopa.atlassian.net/browse/IOCOM-2336)] SEND preferences update refactor ([#6960](https://github.com/pagopa/io-app/issues/6960)) ([19ee6b6](https://github.com/pagopa/io-app/commit/19ee6b657fe3bed6bae0e81d32f66723f4818d3e))


### Bug Fixes

* **IT Wallet:** [[SIW-2317](https://pagopa.atlassian.net/browse/SIW-2317)] Discovery banner not displayed when leaving eID issuance flow ([#6945](https://github.com/pagopa/io-app/issues/6945)) ([2750fef](https://github.com/pagopa/io-app/commit/2750fef32c191c06312f9ce22d1a82d19b7c8878))
* **ToS:** [[IOPID-2989](https://pagopa.atlassian.net/browse/IOPID-2989)] Fix onboarding ToS scrolling ([#6958](https://github.com/pagopa/io-app/issues/6958)) ([34e0d49](https://github.com/pagopa/io-app/commit/34e0d494a0a9a6a094b0182cae838bc8bbc692fc))

## [3.5.0-rc.3](https://github.com/pagopa/io-app/compare/3.5.0-rc.2...3.5.0-rc.3) (2025-05-09)


### Chores

* [[IOBP-1636](https://pagopa.atlassian.net/browse/IOBP-1636)] Copy and the privacy policy URL text update for payment summary page ([#6967](https://github.com/pagopa/io-app/issues/6967)) ([b25496e](https://github.com/pagopa/io-app/commit/b25496e4c0d43530bc5757a5dc8625f0b36ba76d))

## [3.5.0-rc.2](https://github.com/pagopa/io-app/compare/3.5.0-rc.1...3.5.0-rc.2) (2025-05-08)


### Features

* **IT Wallet:** [[SIW-2358](https://pagopa.atlassian.net/browse/SIW-2358)] Bump io-app-design-system to version 5.6.0 ([#6964](https://github.com/pagopa/io-app/issues/6964)) ([af78760](https://github.com/pagopa/io-app/commit/af787607453f64e851b7ff563409b51039c7009e))
* [[IOCOM-2334](https://pagopa.atlassian.net/browse/IOCOM-2334)] services reducer and selectors refactor ([#6938](https://github.com/pagopa/io-app/issues/6938)) ([aef91e3](https://github.com/pagopa/io-app/commit/aef91e376136a87d61a2dd8137c17bce96df07b3))
* **IT Wallet:** [[SIW-2211](https://pagopa.atlassian.net/browse/SIW-2211),[SIW-2273](https://pagopa.atlassian.net/browse/SIW-2273)] Add IT Wallet upgrade banner ([#6929](https://github.com/pagopa/io-app/issues/6929)) ([1420e35](https://github.com/pagopa/io-app/commit/1420e357580827941893d0d636ae6ac1de33231b))
* **IT Wallet:** [[SIW-2254](https://pagopa.atlassian.net/browse/SIW-2254)] Remote presentation add not trusted RP failure case ([#6903](https://github.com/pagopa/io-app/issues/6903)) ([f5131c5](https://github.com/pagopa/io-app/commit/f5131c57381364c6520045a62fabaee27f3df498))

## [3.5.0-rc.1](https://github.com/pagopa/io-app/compare/3.5.0-rc.0...3.5.0-rc.1) (2025-05-07)


### Chores

* [[IOAPPX-495](https://pagopa.atlassian.net/browse/IOAPPX-495)] Automatically configure Reactotron host with the local machine's IP ([#6949](https://github.com/pagopa/io-app/issues/6949)) ([e23706c](https://github.com/pagopa/io-app/commit/e23706c660f4a09297be965e250144c531e5f8e1))
* [[IOPLT-1096](https://pagopa.atlassian.net/browse/IOPLT-1096)] Replace all the buttons with unified `IOButton` ([#6919](https://github.com/pagopa/io-app/issues/6919)) ([dd782be](https://github.com/pagopa/io-app/commit/dd782bee82c17adeaa2d0407bc3be5e5351b803b))

## [3.5.0-rc.0](https://github.com/pagopa/io-app/compare/3.4.0-rc.5...3.5.0-rc.0) (2025-05-07)


### Features

* **IT Wallet:** [[SIW-1965](https://pagopa.atlassian.net/browse/SIW-1965),[SIW-2257](https://pagopa.atlassian.net/browse/SIW-2257)] Display missing credentials for presentation ([#6918](https://github.com/pagopa/io-app/issues/6918)) ([ec1b75e](https://github.com/pagopa/io-app/commit/ec1b75edd2d2770918ab140bcf05cf41280ae755))
* **IT Wallet:** [[SIW-2306](https://pagopa.atlassian.net/browse/SIW-2306)] Add `ItwHighlightBanner` component ([#6921](https://github.com/pagopa/io-app/issues/6921)) ([7994d2d](https://github.com/pagopa/io-app/commit/7994d2d53ed6d774ce6603af6a663c3c85283e70))
* [[IOCOM-2143](https://pagopa.atlassian.net/browse/IOCOM-2143),[IOCOM-2148](https://pagopa.atlassian.net/browse/IOCOM-2148)] Accessibility instruction for message archiving/unarchiving ([#6908](https://github.com/pagopa/io-app/issues/6908)) ([ba0b4f9](https://github.com/pagopa/io-app/commit/ba0b4f9de6760be5ea8041a57c25333737644ae6))
* [[IOPLT-1015](https://pagopa.atlassian.net/browse/IOPLT-1015)] Offline UI Feedback ([#6891](https://github.com/pagopa/io-app/issues/6891)) ([c307f7d](https://github.com/pagopa/io-app/commit/c307f7d71973b5e943fc14f4d7ced639efb0cb0b))
* **IT Wallet:** [[SIW-2157](https://pagopa.atlassian.net/browse/SIW-2157)] Add remote presentation ([#6879](https://github.com/pagopa/io-app/issues/6879)) ([f2c71e0](https://github.com/pagopa/io-app/commit/f2c71e06fdb7bfc1eb87e2be864c2209f505ca7b))
* **IT Wallet:** [[SIW-2213](https://pagopa.atlassian.net/browse/SIW-2213)] add L3 identification mode ([#6902](https://github.com/pagopa/io-app/issues/6902)) ([4b6cb45](https://github.com/pagopa/io-app/commit/4b6cb45518b2f9caa3c5121fa7ed545a20ce9562))


### Bug Fixes

* [[IOPLT-0000](https://pagopa.atlassian.net/browse/IOPLT-0000)] Disables ANR errors to Sentry from native layer config ([#6952](https://github.com/pagopa/io-app/issues/6952)) ([71201d7](https://github.com/pagopa/io-app/commit/71201d7c0ab9b96daa9af5afb5bb964548b6bc74))
* **IT Wallet:** [[SIW-2313](https://pagopa.atlassian.net/browse/SIW-2313)] Fix `flex` style on screens using `ForceScrollDownView` ([#6935](https://github.com/pagopa/io-app/issues/6935)) ([4e60522](https://github.com/pagopa/io-app/commit/4e605222a51023b9a1cc7d8671bc259a6442b486))
* **IT Wallet:** [[SIW-2314](https://pagopa.atlassian.net/browse/SIW-2314)] Presentation claims optimization for UI display ([#6939](https://github.com/pagopa/io-app/issues/6939)) ([4adbf9f](https://github.com/pagopa/io-app/commit/4adbf9f0fc60cb910ef6d15b123b30ea31aa72ff))
* **IT Wallet:** [[SIW-2339](https://pagopa.atlassian.net/browse/SIW-2339)] Disable status alert for offline mini-app ([#6950](https://github.com/pagopa/io-app/issues/6950)) ([c5a794c](https://github.com/pagopa/io-app/commit/c5a794c9e4be160ef95c4b1b3ae691d72de85bce))
* [[IOPID-2689](https://pagopa.atlassian.net/browse/IOPID-2689)] edit offline wallet bottomsheet button copy  ([#6936](https://github.com/pagopa/io-app/issues/6936)) ([a960ab9](https://github.com/pagopa/io-app/commit/a960ab9f1495a430e2614ec4c6a25c5aad935651))
* [[SIW-2312](https://pagopa.atlassian.net/browse/SIW-2312)] Fix visual glitches in some remote presentation's screens transitions ([#6937](https://github.com/pagopa/io-app/issues/6937)) ([f474a6b](https://github.com/pagopa/io-app/commit/f474a6b747f2e50dbc7f7b388ffcc1ba2d7ff105))


### Chores

* [[IOBP-1600](https://pagopa.atlassian.net/browse/IOBP-1600)] Adjust payment checkout tos EN text ([#6953](https://github.com/pagopa/io-app/issues/6953)) ([56c51a6](https://github.com/pagopa/io-app/commit/56c51a6e9a04b3ea274fd153cef01a507969c8ef))
* [[IOBP-1612](https://pagopa.atlassian.net/browse/IOBP-1612)] Add payments receipt copy items with long press gesture ([#6951](https://github.com/pagopa/io-app/issues/6951)) ([87408b5](https://github.com/pagopa/io-app/commit/87408b514060ad63e8eb226b547496048831b943))
* [[IOBP-1616](https://pagopa.atlassian.net/browse/IOBP-1616)] Add payment webview mixpanel tracking events ([#6943](https://github.com/pagopa/io-app/issues/6943)) ([711a84f](https://github.com/pagopa/io-app/commit/711a84f51f71e4a391b0ea1f6f706b2817205c61))
* **IT Wallet:** [[SIW-2305](https://pagopa.atlassian.net/browse/SIW-2305)] Add remote presentation machine tests ([#6931](https://github.com/pagopa/io-app/issues/6931)) ([c8eaec2](https://github.com/pagopa/io-app/commit/c8eaec2f05d1f18b9eaa8b23c97facd7b3352a25))
* [[IOPLT-1092](https://pagopa.atlassian.net/browse/IOPLT-1092)] Add dark mode support for the `ItwCredentialTrustmark` ([#6898](https://github.com/pagopa/io-app/issues/6898)) ([0ac28f5](https://github.com/pagopa/io-app/commit/0ac28f55b194683089a2767af844da94e67df25f))

## [3.4.0-rc.5](https://github.com/pagopa/io-app/compare/3.4.0-rc.4...3.4.0-rc.5) (2025-04-29)


### Features

* [[IOPID-2968](https://pagopa.atlassian.net/browse/IOPID-2968)] offline wallet: session expired scenario  ([#6916](https://github.com/pagopa/io-app/issues/6916)) ([92c5e89](https://github.com/pagopa/io-app/commit/92c5e8905f7c819dc5fce5310d9ad56f9b91b906))


### Chores

* [[IOBP-1581](https://pagopa.atlassian.net/browse/IOBP-1581)] Add more metadata to track inside the CGN debug mode ([#6925](https://github.com/pagopa/io-app/issues/6925)) ([3fca667](https://github.com/pagopa/io-app/commit/3fca667b183185cd8419b37ae07e8ff9ef2bf144))
* [[IOPID-2663](https://pagopa.atlassian.net/browse/IOPID-2663)]: Track help center links ([#6927](https://github.com/pagopa/io-app/issues/6927)) ([ed9412d](https://github.com/pagopa/io-app/commit/ed9412d3e869439d2d8ba03980eaee70f5585172))

## [3.4.0-rc.4](https://github.com/pagopa/io-app/compare/3.4.0-rc.3...3.4.0-rc.4) (2025-04-28)


### Chores

* [[IOPLT-1102](https://pagopa.atlassian.net/browse/IOPLT-1102),[IOCOM-2328](https://pagopa.atlassian.net/browse/IOCOM-2328)] Remove `IOStyles` utility classes from the codebase. Fix `Alert` component flickering on message details ([#6907](https://github.com/pagopa/io-app/issues/6907)) ([0819bf5](https://github.com/pagopa/io-app/commit/0819bf5cd7577715193a5b3820f6a0aec45d1b3e))

## [3.4.0-rc.3](https://github.com/pagopa/io-app/compare/3.4.0-rc.2...3.4.0-rc.3) (2025-04-25)

## [3.4.0-rc.2](https://github.com/pagopa/io-app/compare/3.4.0-rc.1...3.4.0-rc.2) (2025-04-24)


### Bug Fixes

* **IT Wallet:** [[SIW-2290](https://pagopa.atlassian.net/browse/SIW-2290)] Disable wallet offline access when no credentials are stored ([#6910](https://github.com/pagopa/io-app/issues/6910)) ([79d3c83](https://github.com/pagopa/io-app/commit/79d3c83a2d730cc721b5abece3d225cd22e0fcd8))

## [3.4.0-rc.1](https://github.com/pagopa/io-app/compare/3.4.0-rc.0...3.4.0-rc.1) (2025-04-23)


### Chores

* **Cross:** [[IOAPPX-357](https://pagopa.atlassian.net/browse/IOAPPX-357)] Upgrade `@gorhom/bottom-sheet` library ([#6062](https://github.com/pagopa/io-app/issues/6062)) ([6c288f7](https://github.com/pagopa/io-app/commit/6c288f7e5e5c85a0fcbe0c1ad30b062b4f707fb3))

## [3.4.0-rc.0](https://github.com/pagopa/io-app/compare/3.3.0-rc.8...3.4.0-rc.0) (2025-04-23)


### Features

*  [[IOPID-2814](https://pagopa.atlassian.net/browse/IOPID-2814),[IOPID-2759](https://pagopa.atlassian.net/browse/IOPID-2759)] add helpful resources bottomsheet on LandingScreen and refactor test login  ([#6904](https://github.com/pagopa/io-app/issues/6904)) ([84c86aa](https://github.com/pagopa/io-app/commit/84c86aac0951490de884733cdc6ceea6a2566722))
* [[IOBP-1578](https://pagopa.atlassian.net/browse/IOBP-1578)] Payment webview flow ([#6899](https://github.com/pagopa/io-app/issues/6899)) ([f9538a5](https://github.com/pagopa/io-app/commit/f9538a5f8c7771645f6ea019338aabc662a55a56))
* [[IOBP-1593](https://pagopa.atlassian.net/browse/IOBP-1593)] Add header payment webview ([#6906](https://github.com/pagopa/io-app/issues/6906)) ([907c8a0](https://github.com/pagopa/io-app/commit/907c8a011f08630aa22587ace2fa671d8ffd41ae))


### Bug Fixes

* [[IOCOM-2296](https://pagopa.atlassian.net/browse/IOCOM-2296)] Accessibility header role for IO-COM sections ([#6897](https://github.com/pagopa/io-app/issues/6897)) ([03ad593](https://github.com/pagopa/io-app/commit/03ad59309767675ddfcd40339f8e2b0278692386))
* [[IOCOM-2327](https://pagopa.atlassian.net/browse/IOCOM-2327)] Global mock for I18n ([#6909](https://github.com/pagopa/io-app/issues/6909)) ([940773c](https://github.com/pagopa/io-app/commit/940773c526fe3ecfbb59743bead02a9112185247))
* [[IOPID-2949](https://pagopa.atlassian.net/browse/IOPID-2949)] keep `cie` and `connectivityStatus` after logout ([#6912](https://github.com/pagopa/io-app/issues/6912)) ([b0d9851](https://github.com/pagopa/io-app/commit/b0d9851790509ef3bd5cc132afbd71c0501ae5a9))


### Chores

* **IT Wallet:** [[SIW-2055](https://pagopa.atlassian.net/browse/SIW-2055)] Update iPatente cta url with saved driving license number ([#6886](https://github.com/pagopa/io-app/issues/6886)) ([4aee01e](https://github.com/pagopa/io-app/commit/4aee01e5ac8f9ba81832316c2e068dd39b6faee1))

## [3.3.0-rc.8](https://github.com/pagopa/io-app/compare/3.3.0-rc.7...3.3.0-rc.8) (2025-04-17)


### Bug Fixes

* [[IOCOM-2142](https://pagopa.atlassian.net/browse/IOCOM-2142)] Fix external keyboard focus on message logo ([#6894](https://github.com/pagopa/io-app/issues/6894)) ([086f516](https://github.com/pagopa/io-app/commit/086f5165be548f5ff5d2449f462dff001e476287))
* [[IOCOM-2224](https://pagopa.atlassian.net/browse/IOCOM-2224)] Proper tracking of the push notification opening analytics event ([#6878](https://github.com/pagopa/io-app/issues/6878)) ([3481cd7](https://github.com/pagopa/io-app/commit/3481cd75c5dd5004281124928279dbc20633b2fa))


### Chores

* **IT Wallet:** [[SIW-228](https://pagopa.atlassian.net/browse/SIW-228)] Track wallet bad state ([#6905](https://github.com/pagopa/io-app/issues/6905)) ([b734a91](https://github.com/pagopa/io-app/commit/b734a9127f0667bad156afd38b84d12fb21bf85c))

## [3.3.0-rc.7](https://github.com/pagopa/io-app/compare/3.3.0-rc.6...3.3.0-rc.7) (2025-04-16)


### Features

* **IT Wallet:** [[SIW-2207](https://pagopa.atlassian.net/browse/SIW-2207)] Remote presentation, inactive IT-Wallet failure screen ([#6900](https://github.com/pagopa/io-app/issues/6900)) ([e908a22](https://github.com/pagopa/io-app/commit/e908a22e83c01e9f116c8fd28b5d940670b0c0b1))
* **IT Wallet:** [[SIW-2208](https://pagopa.atlassian.net/browse/SIW-2208)] Remote presentation, update copy eID expired screen ([#6901](https://github.com/pagopa/io-app/issues/6901)) ([c7aadaf](https://github.com/pagopa/io-app/commit/c7aadaf3782f2e00fe4ff25b2ac6e72c20e5cec7))

## [3.3.0-rc.6](https://github.com/pagopa/io-app/compare/3.3.0-rc.5...3.3.0-rc.6) (2025-04-15)


### Features

* [[IOCOM-2219](https://pagopa.atlassian.net/browse/IOCOM-2219)] UI/UX for message CTA decoding failure ([#6887](https://github.com/pagopa/io-app/issues/6887)) ([be046c9](https://github.com/pagopa/io-app/commit/be046c9867ad1fd67d175eb3ff79e89fe9318907))

## [3.3.0-rc.5](https://github.com/pagopa/io-app/compare/3.3.0-rc.4...3.3.0-rc.5) (2025-04-14)


### Chores

* **IT Wallet:** [[SIW-2250](https://pagopa.atlassian.net/browse/SIW-2250)] Track Wi revocation reason and attestation failure on Mixpanel ([#6893](https://github.com/pagopa/io-app/issues/6893)) ([d388fca](https://github.com/pagopa/io-app/commit/d388fca613ae37a692a7cb373019a673ff7ccc33))
* [[IOBP-1577](https://pagopa.atlassian.net/browse/IOBP-1577)] Add remote feature flag to enable the payment webview flow ([#6895](https://github.com/pagopa/io-app/issues/6895)) ([a61c31b](https://github.com/pagopa/io-app/commit/a61c31bb2ae0e6f9b9e34107f378f8a8a4d29aab))

## [3.3.0-rc.4](https://github.com/pagopa/io-app/compare/3.3.0-rc.3...3.3.0-rc.4) (2025-04-11)


### Features

* **IT Wallet:** [[SIW-2048](https://pagopa.atlassian.net/browse/SIW-2048),[SIW-2192](https://pagopa.atlassian.net/browse/SIW-2192)] Implement reactivation banner  ([#6889](https://github.com/pagopa/io-app/issues/6889)) ([d709777](https://github.com/pagopa/io-app/commit/d7097770a52e73415b7df520d4b7eeaf64b6621c))


### Bug Fixes

* [[IOBP-1552](https://pagopa.atlassian.net/browse/IOBP-1552)] Saved payment methods profile property with right value ([#6890](https://github.com/pagopa/io-app/issues/6890)) ([c37d5f5](https://github.com/pagopa/io-app/commit/c37d5f5352bc196b4dfc85bd05d35891e439f35f))


### Chores

* [[IOPLT-1048](https://pagopa.atlassian.net/browse/IOPLT-1048)] Remove local `BannerErrorState` + Update types used to render `Avatar` ([#6856](https://github.com/pagopa/io-app/issues/6856)) ([807552b](https://github.com/pagopa/io-app/commit/807552b2d848983b5204a0ba57a5cc173f9c9630))
* [[IOPLT-1073](https://pagopa.atlassian.net/browse/IOPLT-1073)] Add dark mode support for featured service cards ([#6865](https://github.com/pagopa/io-app/issues/6865)) ([574eb51](https://github.com/pagopa/io-app/commit/574eb515061e4ba347c1d5c2532311229f2bced8))
* [[IOPLT-1076](https://pagopa.atlassian.net/browse/IOPLT-1076)] Add dark mode support for CGN screens and modules ([#6874](https://github.com/pagopa/io-app/issues/6874)) ([dc1d00e](https://github.com/pagopa/io-app/commit/dc1d00e98a2e1c94954c6a30ea9e212befcd856d))
* [[IOPLT-1078](https://pagopa.atlassian.net/browse/IOPLT-1078)] Add dark mode support for `ListItemMessage` ([#6885](https://github.com/pagopa/io-app/issues/6885)) ([5ef1245](https://github.com/pagopa/io-app/commit/5ef124505e4765c6ffb211f2d893fd8e65c10eb0))

## [3.3.0-rc.3](https://github.com/pagopa/io-app/compare/3.3.0-rc.2...3.3.0-rc.3) (2025-04-10)


### Features

* [[IOBP-1419](https://pagopa.atlassian.net/browse/IOBP-1419)] CDC activation screen ([#6848](https://github.com/pagopa/io-app/issues/6848)) ([2d9fb5c](https://github.com/pagopa/io-app/commit/2d9fb5ceba44fc81d40e1ba27b326da96dd350e8))

## [3.3.0-rc.2](https://github.com/pagopa/io-app/compare/3.3.0-rc.1...3.3.0-rc.2) (2025-04-09)


### Chores

* [[IOPLT-1045](https://pagopa.atlassian.net/browse/IOPLT-1045)] Update `reanimated`, `react-native-svg` and `react-native-skia` dependencies ([#6844](https://github.com/pagopa/io-app/issues/6844)) ([df3f44c](https://github.com/pagopa/io-app/commit/df3f44cdbf78bdea8964057db28d451bb680c20c))

## [3.3.0-rc.1](https://github.com/pagopa/io-app/compare/3.3.0-rc.0...3.3.0-rc.1) (2025-04-08)


### Features

* [[IOBP-1563](https://pagopa.atlassian.net/browse/IOBP-1563)] Add remote banner specific for payment method PSP screen ([#6883](https://github.com/pagopa/io-app/issues/6883)) ([1b0fd47](https://github.com/pagopa/io-app/commit/1b0fd470fd0bd474efaec77d2a381fb2414ed335))


### Chores

* **IT Wallet:** [[SIW-2164](https://pagopa.atlassian.net/browse/SIW-2164)] Update PID machine for L3 Wallet ([#6875](https://github.com/pagopa/io-app/issues/6875)) ([fbca924](https://github.com/pagopa/io-app/commit/fbca9247c0ea91e58ffaf67c6f463ee28eb1889e))
* [[IOBP-263](https://pagopa.atlassian.net/browse/IOBP-263)] add missing `IdPay` prefix to the appropriate files ([#6882](https://github.com/pagopa/io-app/issues/6882)) ([95ecac4](https://github.com/pagopa/io-app/commit/95ecac4703db95c737359a95b97632fe0f9e2604))
* [[IOPAE-1189](https://pagopa.atlassian.net/browse/IOPAE-1189)] Replace `getService` with `getServiceById` ([#6884](https://github.com/pagopa/io-app/issues/6884)) ([264dc39](https://github.com/pagopa/io-app/commit/264dc399fe7fa8b6349cd87cd32d85e377c14157))

## [3.3.0-rc.0](https://github.com/pagopa/io-app/compare/3.2.0-rc.8...3.3.0-rc.0) (2025-04-08)


### Bug Fixes

* **IT Wallet:** [[SIW-2204](https://pagopa.atlassian.net/browse/SIW-2204)] Fix crash in credential detail with a dynamic error when the language is not italian ([#6876](https://github.com/pagopa/io-app/issues/6876)) ([638ce10](https://github.com/pagopa/io-app/commit/638ce104e6bf176cbecbeef2a00588d7ca57d935))
* [[IOBP-1560](https://pagopa.atlassian.net/browse/IOBP-1560)] Mixpanel `organization_fiscal_code` property ([#6873](https://github.com/pagopa/io-app/issues/6873)) ([308a2e6](https://github.com/pagopa/io-app/commit/308a2e67c61931091e8bb6d0afbc7afd8bd9fac4))
* [[IOPLT-965](https://pagopa.atlassian.net/browse/IOPLT-965)] Fix `Overlay` visual regression ([#6880](https://github.com/pagopa/io-app/issues/6880)) ([264283a](https://github.com/pagopa/io-app/commit/264283ac4c9dde0485e77f2da29888d1be324f59))


### Chores

* [[IOBP-1561](https://pagopa.atlassian.net/browse/IOBP-1561)] Adjust `payment_method_selected` mixpanel property ([#6877](https://github.com/pagopa/io-app/issues/6877)) ([b5e44a1](https://github.com/pagopa/io-app/commit/b5e44a140481200a7bb80374f722551b3ad1ed18))
* **IT Wallet:** [[SIW-2198](https://pagopa.atlassian.net/browse/SIW-2198)]  Improve serializeFailureReason for Mixpanel tracking   ([#6870](https://github.com/pagopa/io-app/issues/6870)) ([74589be](https://github.com/pagopa/io-app/commit/74589bebce92e67ae4130812f2caebbc41624d7d))
* [[IOBP-1550](https://pagopa.atlassian.net/browse/IOBP-1550)] Align `CGN_MERCHANTS_DETAIL` screen with dark mode ([#6864](https://github.com/pagopa/io-app/issues/6864)) ([e99c9b4](https://github.com/pagopa/io-app/commit/e99c9b4a1d3ecc6adc420d9d19b7f88b63811336))
* [[IOBP-1559](https://pagopa.atlassian.net/browse/IOBP-1559)] `payment_status` always set to `paid` – removed from analytics ([#6872](https://github.com/pagopa/io-app/issues/6872)) ([7bdfb55](https://github.com/pagopa/io-app/commit/7bdfb55e5ffedc3f2e92696670196bf3ff8cfc6e))
* [[IOPLT-965](https://pagopa.atlassian.net/browse/IOPLT-965)] Add dark mode support to `AlertModal` ([#6862](https://github.com/pagopa/io-app/issues/6862)) ([c398ef0](https://github.com/pagopa/io-app/commit/c398ef0b2105729fbc7a79269183c7fc3ac65d14))

## [3.2.0-rc.8](https://github.com/pagopa/io-app/compare/3.2.0-rc.7...3.2.0-rc.8) (2025-04-03)


### Chores

* **IT Wallet:** [[SIW-2169](https://pagopa.atlassian.net/browse/SIW-2169)] Add temporary local FF for L3 features ([#6858](https://github.com/pagopa/io-app/issues/6858)) ([9ca16c3](https://github.com/pagopa/io-app/commit/9ca16c387fe94568be2baf8bbbd1b91c93b35824))
* [[IOBP-1551](https://pagopa.atlassian.net/browse/IOBP-1551)] Replace `GradientScrollView` with `IOScrollView` ([#6868](https://github.com/pagopa/io-app/issues/6868)) ([779e0e1](https://github.com/pagopa/io-app/commit/779e0e1e71d95b0d734c9b2332073098e2d1369d))
* **IT Wallet:** [[SIW-2174](https://pagopa.atlassian.net/browse/SIW-2174)] Remove lifecycle state ([#6846](https://github.com/pagopa/io-app/issues/6846)) ([49198d0](https://github.com/pagopa/io-app/commit/49198d0fa48db91a08b63eb715b1a027432a06dd))
* [[IOBP-1542](https://pagopa.atlassian.net/browse/IOBP-1542)] Adapt receipt preview PDF background color for the dark mode ([#6861](https://github.com/pagopa/io-app/issues/6861)) ([024dc98](https://github.com/pagopa/io-app/commit/024dc98e546a01462a4a7102e46ae1ca5f13f621))
* [[IOBP-1545](https://pagopa.atlassian.net/browse/IOBP-1545)] CGN information tos dark mode action button ([#6863](https://github.com/pagopa/io-app/issues/6863)) ([5fc1b0d](https://github.com/pagopa/io-app/commit/5fc1b0dbd5bf734a440afe25ab51e513936a0010))
* [[IOPAE-1950](https://pagopa.atlassian.net/browse/IOPAE-1950)]: Revert keyExtractor in the services search ([#6866](https://github.com/pagopa/io-app/issues/6866)) ([247c77e](https://github.com/pagopa/io-app/commit/247c77e398168d0144e6abdbbeb094e1cbecc3a8))

## [3.2.0-rc.7](https://github.com/pagopa/io-app/compare/3.2.0-rc.6...3.2.0-rc.7) (2025-04-02)


### Features

* [[IOPAE-1865](https://pagopa.atlassian.net/browse/IOPAE-1865)] Display the total search result count ([#6839](https://github.com/pagopa/io-app/issues/6839)) ([0297b03](https://github.com/pagopa/io-app/commit/0297b03b048ffa04a38e30754bb61c67debd898c))


### Chores

* [[IOBP-1443](https://pagopa.atlassian.net/browse/IOBP-1443)] Adjust accessibility for `CGN` and `EYCA` status label ([#6841](https://github.com/pagopa/io-app/issues/6841)) ([09f27de](https://github.com/pagopa/io-app/commit/09f27de5895705408f91f0a24ec8907f8ede5b83))
* [[IOBP-1516](https://pagopa.atlassian.net/browse/IOBP-1516)] Add CGN webview landing page debug error logger ([#6859](https://github.com/pagopa/io-app/issues/6859)) ([d3b2038](https://github.com/pagopa/io-app/commit/d3b20389d17ae4e383b2445004596b9fa5dc755a))

## [3.2.0-rc.6](https://github.com/pagopa/io-app/compare/3.2.0-rc.5...3.2.0-rc.6) (2025-04-01)


### Chores

* [[IOBP-1530](https://pagopa.atlassian.net/browse/IOBP-1530)] Update locales for Receipt screen tab and outcome text ([#6857](https://github.com/pagopa/io-app/issues/6857)) ([c31000a](https://github.com/pagopa/io-app/commit/c31000a860c536f0a775d5d11388c8ceb6e9314e))

## [3.2.0-rc.5](https://github.com/pagopa/io-app/compare/3.2.0-rc.4...3.2.0-rc.5) (2025-03-31)


### Bug Fixes

* [[IOBP-1528](https://pagopa.atlassian.net/browse/IOBP-1528)] Receipt organization fiscal code mixpanel tracking ([#6855](https://github.com/pagopa/io-app/issues/6855)) ([5810d2d](https://github.com/pagopa/io-app/commit/5810d2d097c8eb16bf4617eecc65618a9c1233ad))
* [[IOCOM-2284](https://pagopa.atlassian.net/browse/IOCOM-2284)] Proper tracking of the CTA decoding failure analytics  ([#6850](https://github.com/pagopa/io-app/issues/6850)) ([244e7c4](https://github.com/pagopa/io-app/commit/244e7c4a17af893e7525a9b26afdc79515959b76))

## [3.2.0-rc.4](https://github.com/pagopa/io-app/compare/3.2.0-rc.3...3.2.0-rc.4) (2025-03-31)


### Bug Fixes

* [[IOCOM-2279](https://pagopa.atlassian.net/browse/IOCOM-2279)] logout misbehaviour for SEND banner dismissal ([#6854](https://github.com/pagopa/io-app/issues/6854)) ([85fbdba](https://github.com/pagopa/io-app/commit/85fbdbaa3c93aa0b9a19de8fa15b55046b08928b))


### Chores

* **IT Wallet:** [[SIW-2081](https://pagopa.atlassian.net/browse/SIW-2081)] Handle inconsistent wallet instance states, eID present and integrity key missing ([#6852](https://github.com/pagopa/io-app/issues/6852)) ([9f1b9e7](https://github.com/pagopa/io-app/commit/9f1b9e78eec61b6b60303db161e7fb098525dbd1))

## [3.2.0-rc.3](https://github.com/pagopa/io-app/compare/3.2.0-rc.2...3.2.0-rc.3) (2025-03-27)


### Features

* **IT Wallet:** [[SIW-2048](https://pagopa.atlassian.net/browse/SIW-2048)] Add new device re-enable itw banner ([#6833](https://github.com/pagopa/io-app/issues/6833)) ([6c22c3f](https://github.com/pagopa/io-app/commit/6c22c3fc8ba3731edba3f924ca63ff73edd2ca24))

## [3.2.0-rc.2](https://github.com/pagopa/io-app/compare/3.2.0-rc.1...3.2.0-rc.2) (2025-03-26)


### Features

* [[IOCOM-2282](https://pagopa.atlassian.net/browse/IOCOM-2282)] New copy for denied calendar permission popup ([#6845](https://github.com/pagopa/io-app/issues/6845)) ([8f75461](https://github.com/pagopa/io-app/commit/8f75461549a12e4229ebe7e7dd6436e7d451b21f))


### Chores

* [[IOBP-1303](https://pagopa.atlassian.net/browse/IOBP-1303),[IOBP-1411](https://pagopa.atlassian.net/browse/IOBP-1411),[IOBP-1412](https://pagopa.atlassian.net/browse/IOBP-1412)] Enhance CGN lists with ordinal and total element announcements for accessibility ([#6824](https://github.com/pagopa/io-app/issues/6824)) ([79b6514](https://github.com/pagopa/io-app/commit/79b651458e66ee8840d9033c0be0c9f422c62495))
* [[IOBP-1305](https://pagopa.atlassian.net/browse/IOBP-1305)] Adjust a11y tab filters into CGN category list screen ([#6849](https://github.com/pagopa/io-app/issues/6849)) ([315fa3c](https://github.com/pagopa/io-app/commit/315fa3cbc62dfd92050cf5bc686ec39940f90571))

## [3.2.0-rc.1](https://github.com/pagopa/io-app/compare/3.2.0-rc.0...3.2.0-rc.1) (2025-03-25)


### Features

* [[IOCOM-2235](https://pagopa.atlassian.net/browse/IOCOM-2235),[IOCOM-2240](https://pagopa.atlassian.net/browse/IOCOM-2240)] Push token absence tracking and fix for missing token on iOS ([#6815](https://github.com/pagopa/io-app/issues/6815)) ([5b26240](https://github.com/pagopa/io-app/commit/5b262407aff58f5001ccf4811125f53916314503))

## [3.2.0-rc.0](https://github.com/pagopa/io-app/compare/3.1.0-rc.3...3.2.0-rc.0) (2025-03-25)


### Features

* [[IOCOM-2100](https://pagopa.atlassian.net/browse/IOCOM-2100)] Common FIMS start API ([#6740](https://github.com/pagopa/io-app/issues/6740)) ([24b4838](https://github.com/pagopa/io-app/commit/24b4838542a5e0b8ebec412c86eb0f8278ee9ce3))
* [[IOCOM-2174](https://pagopa.atlassian.net/browse/IOCOM-2174)] Delayed push token registration attempt ([#6774](https://github.com/pagopa/io-app/issues/6774)) ([6fb3723](https://github.com/pagopa/io-app/commit/6fb372389294034f91096f1ffd5fb1a8b54d7324))
* [[IOCOM-2211](https://pagopa.atlassian.net/browse/IOCOM-2211)] Add `date_sent` parameter on `OPEN_MESSAGE` event ([#6811](https://github.com/pagopa/io-app/issues/6811)) ([3b1d7d3](https://github.com/pagopa/io-app/commit/3b1d7d33077552960adeb2fbf82d37cca97b8113))


### Bug Fixes

* [[IOCOM-2160](https://pagopa.atlassian.net/browse/IOCOM-2160)] Service button accessibility role in message details ([#6758](https://github.com/pagopa/io-app/issues/6758)) ([6151a92](https://github.com/pagopa/io-app/commit/6151a92b8a86480c120fd6bf764c5d221f5a85e6))
* [[IOPAE-1727](https://pagopa.atlassian.net/browse/IOPAE-1727)] Fixed accessibility issue in services search ([#6800](https://github.com/pagopa/io-app/issues/6800)) ([b234033](https://github.com/pagopa/io-app/commit/b2340336d00d309ee284a34d62e7ce72e91ae6b7))


### Chores

* [[IOAPPX-494](https://pagopa.atlassian.net/browse/IOAPPX-494)] Update node binary script detection on iOS ([#6840](https://github.com/pagopa/io-app/issues/6840)) ([0f1a911](https://github.com/pagopa/io-app/commit/0f1a9118d89480f25c866e5b1898209e1d3ef299))
* [[IOBP-1242](https://pagopa.atlassian.net/browse/IOBP-1242)] Announce `Tab` role and position for screen readers ([#6837](https://github.com/pagopa/io-app/issues/6837)) ([7ad3e0e](https://github.com/pagopa/io-app/commit/7ad3e0e1f081bfbb9994882b54c4fb2b31112372))
* [[IOBP-1445](https://pagopa.atlassian.net/browse/IOBP-1445)] Update locales for `WAITING_CONFIRMATION_EMAIL` outcome  ([#6832](https://github.com/pagopa/io-app/issues/6832)) ([7318a43](https://github.com/pagopa/io-app/commit/7318a4343fc6358dc059ddc183a08084300f4734))
* [[IOBP-1487](https://pagopa.atlassian.net/browse/IOBP-1487)] Enhance Mixpanel analytics for payment events ([#6843](https://github.com/pagopa/io-app/issues/6843)) ([0634b2d](https://github.com/pagopa/io-app/commit/0634b2d9656c71a55629c5b724f84d172ec1616a))
* [[IOCOM-2087](https://pagopa.atlassian.net/browse/IOCOM-2087)] Show reminder (on message details) ignoring payment status ([#6761](https://github.com/pagopa/io-app/issues/6761)) ([ff6c450](https://github.com/pagopa/io-app/commit/ff6c450c60793d07b3bdd9d64e8b4fa01de64210))
* [[IOCOM-2187](https://pagopa.atlassian.net/browse/IOCOM-2187)] Remove unused code for payments on messages ([#6765](https://github.com/pagopa/io-app/issues/6765)) ([4168148](https://github.com/pagopa/io-app/commit/4168148f13699ba31c49deb7b0263e2c1ff94978))
* [[IOPLT-991](https://pagopa.atlassian.net/browse/IOPLT-991)] Remove `rn-placeholder` dependency ([#6805](https://github.com/pagopa/io-app/issues/6805)) ([8f84e72](https://github.com/pagopa/io-app/commit/8f84e72b422fbb189b96bee39b09f5f4305b7050))

## [3.1.0-rc.3](https://github.com/pagopa/io-app/compare/3.1.0-rc.2...3.1.0-rc.3) (2025-03-20)


### Features

* [[IOPID-2688](https://pagopa.atlassian.net/browse/IOPID-2688)] Offline wallet: retrive error during session refresh  ([#6826](https://github.com/pagopa/io-app/issues/6826)) ([3c101b6](https://github.com/pagopa/io-app/commit/3c101b6caec2127b6d940b538748e3b8387decda))


### Bug Fixes

* **a11y:** [[IOPID-2096](https://pagopa.atlassian.net/browse/IOPID-2096),[IOPID-2099](https://pagopa.atlassian.net/browse/IOPID-2099)] Add explicit accessibility roles ([#6828](https://github.com/pagopa/io-app/issues/6828)) ([a73ca66](https://github.com/pagopa/io-app/commit/a73ca66bc901fae4d141e196b152c3258e97002c))

## [3.1.0-rc.2](https://github.com/pagopa/io-app/compare/3.1.0-rc.1...3.1.0-rc.2) (2025-03-20)


### Features

* [[IOCOM-2185](https://pagopa.atlassian.net/browse/IOCOM-2185)] SEND reminder banner landing UI and banner activation ([#6834](https://github.com/pagopa/io-app/issues/6834)) ([4a189a6](https://github.com/pagopa/io-app/commit/4a189a60f854394498bbe8f2657a60cf354629ba))


### Bug Fixes

* [[IOPLT-1023](https://pagopa.atlassian.net/browse/IOPLT-1023)] Fixes accessibility issues on cross components and support screens ([#6823](https://github.com/pagopa/io-app/issues/6823)) ([0692c79](https://github.com/pagopa/io-app/commit/0692c790aa3d486e0cc9864a80a9426a69398cf2))


### Chores

* **IT Wallet:** [[SIW-2099](https://pagopa.atlassian.net/browse/SIW-2099)] Allow offline wallet access with session refresh failure ([#6814](https://github.com/pagopa/io-app/issues/6814)) ([eb6eef3](https://github.com/pagopa/io-app/commit/eb6eef31748fb92124a8e4ecd670f3520841f8a7))
* [[IOPLT-964](https://pagopa.atlassian.net/browse/IOPLT-964)] Add support for dark mode to the bottom sheet ([#6830](https://github.com/pagopa/io-app/issues/6830)) ([34e9100](https://github.com/pagopa/io-app/commit/34e9100a323174c18a12450d225303425fb925f5))

## [3.1.0-rc.1](https://github.com/pagopa/io-app/compare/3.1.0-rc.0...3.1.0-rc.1) (2025-03-19)


### Features

* [[IOCOM-2183](https://pagopa.atlassian.net/browse/IOCOM-2183)] SEND banner mixpanel events ([#6829](https://github.com/pagopa/io-app/issues/6829)) ([d42370f](https://github.com/pagopa/io-app/commit/d42370f810f08ea1b2d76d95c4950005451f8bd6))
* [[IOCOM-2184](https://pagopa.atlassian.net/browse/IOCOM-2184)] addition of loading and result UI for SEND banner flow ([#6821](https://github.com/pagopa/io-app/issues/6821)) ([fc62819](https://github.com/pagopa/io-app/commit/fc6281994d49f521f815c1193b8352b2c0589e38))
* [[IOPID-595](https://pagopa.atlassian.net/browse/IOPID-595)] Add new 404 page ([#6819](https://github.com/pagopa/io-app/issues/6819)) ([e079133](https://github.com/pagopa/io-app/commit/e0791337cb7a677f6c510ed147a8665230760755))


### Bug Fixes

* [IOBP-1379,IOBP-IOBP-1380] Disable CGN header transparency when screen reader is enabled ([#6817](https://github.com/pagopa/io-app/issues/6817)) ([1f055cc](https://github.com/pagopa/io-app/commit/1f055cceaedcafec0e9180a10a93942916643c51))
* [[IOPID-2100](https://pagopa.atlassian.net/browse/IOPID-2100)] Adjust wrong accessibility focus on modal closure in iOS devices ([#6812](https://github.com/pagopa/io-app/issues/6812)) ([6daacbb](https://github.com/pagopa/io-app/commit/6daacbb5d5566535fd59b78312792b422ac74775))
* [[IOPID-2102](https://pagopa.atlassian.net/browse/IOPID-2102)] Change Carousel dots style ([#6813](https://github.com/pagopa/io-app/issues/6813)) ([4826817](https://github.com/pagopa/io-app/commit/48268170dfc4dabd23257d843a72bc331b5b96b4))


### Chores

* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] Bump @babel/runtime from 7.26.0 to 7.26.10 ([#6822](https://github.com/pagopa/io-app/issues/6822)) ([b5efa2b](https://github.com/pagopa/io-app/commit/b5efa2b8307a13046e6b32f7b4604967d33290f9))
* [[IOBP-1414](https://pagopa.atlassian.net/browse/IOBP-1414)] Adjust a11y discount validity dates label ([#6825](https://github.com/pagopa/io-app/issues/6825)) ([15cf2e8](https://github.com/pagopa/io-app/commit/15cf2e85a37d1995e8b70966aada83730756c181))
* **IT Wallet:** [[SIW-2108](https://pagopa.atlassian.net/browse/SIW-2108)] Added hide values action in full screen view of skeuomorphic card  ([#6810](https://github.com/pagopa/io-app/issues/6810)) ([738f390](https://github.com/pagopa/io-app/commit/738f39030c3fc2e5a14b25301dc7214a6b074497))
* [[IOBP-1211](https://pagopa.atlassian.net/browse/IOBP-1211),[IOBP-1207](https://pagopa.atlassian.net/browse/IOBP-1207)] Payment checkout screen `TextInputValidation` focus ([#6818](https://github.com/pagopa/io-app/issues/6818)) ([c583009](https://github.com/pagopa/io-app/commit/c583009c31e8db66fb916c3f09ccc8f34cc2038f))
* [[IOPLT-998](https://pagopa.atlassian.net/browse/IOPLT-998)] Remove legacy components from the codebase ([#6777](https://github.com/pagopa/io-app/issues/6777)) ([511dd9f](https://github.com/pagopa/io-app/commit/511dd9f4973044bac228c7bcb00b940eaba5b297))

## [3.1.0-rc.0](https://github.com/pagopa/io-app/compare/3.0.0-rc.8...3.1.0-rc.0) (2025-03-14)


### Features

* [[IOAPPX-491](https://pagopa.atlassian.net/browse/IOAPPX-491)] New remote feature flag for IOMarkdown ([#6789](https://github.com/pagopa/io-app/issues/6789)) ([490c5b7](https://github.com/pagopa/io-app/commit/490c5b75d9f3f3ce0fc04c788609bea43bb0d246))
* [[IOBP-1257](https://pagopa.atlassian.net/browse/IOBP-1257),[IOBP-1258](https://pagopa.atlassian.net/browse/IOBP-1258)] Add outcome screen when all payment methods are expired ([#6809](https://github.com/pagopa/io-app/issues/6809)) ([797808c](https://github.com/pagopa/io-app/commit/797808c0e2a1c90649333dd742d7d4c8fd49e99d))
* [[IOPID-2687](https://pagopa.atlassian.net/browse/IOPID-2687)] Offline wallet: no internet connection scenario ([#6767](https://github.com/pagopa/io-app/issues/6767)) ([6bf41de](https://github.com/pagopa/io-app/commit/6bf41de2b276a53e6df1294615417466965f4175))
* [[IOPLT-784](https://pagopa.atlassian.net/browse/IOPLT-784)] Request App feedback to user ([#6617](https://github.com/pagopa/io-app/issues/6617)) ([00722fc](https://github.com/pagopa/io-app/commit/00722fc39ab9a66b88a395ae7ba28e5b3eb6392c)), closes [pagopa/io-services-metadata#928](https://github.com/pagopa/io-services-metadata/issues/928) [pagopa/io-dev-api-server#464](https://github.com/pagopa/io-dev-api-server/issues/464)


### Bug Fixes

* [[IOAPPX-000](https://pagopa.atlassian.net/browse/IOAPPX-000)] `package.json` format ([#6816](https://github.com/pagopa/io-app/issues/6816)) ([88e399b](https://github.com/pagopa/io-app/commit/88e399bb0ca809226fd513c15d6d3cc0075ad4dc))
* [[IOBP-1238](https://pagopa.atlassian.net/browse/IOBP-1238)] a11y label to the ReceiptListItemTransaction component ([#6780](https://github.com/pagopa/io-app/issues/6780)) ([36bd208](https://github.com/pagopa/io-app/commit/36bd2083b434c04fce3e3f3d6762f4c29621dfcd))
* [[IOBP-1360](https://pagopa.atlassian.net/browse/IOBP-1360)] Banner error state text align ([#6795](https://github.com/pagopa/io-app/issues/6795)) ([690232d](https://github.com/pagopa/io-app/commit/690232de476b15d17bceb6c245f70b6fb9a9b293))
* [[IOBP-1361](https://pagopa.atlassian.net/browse/IOBP-1361)] CGN webview referer unused header ([#6791](https://github.com/pagopa/io-app/issues/6791)) ([86fdf44](https://github.com/pagopa/io-app/commit/86fdf44fb94986004b31f7ef065e2a4c0815c7d0))
* [[IOBP-1363](https://pagopa.atlassian.net/browse/IOBP-1363)] IDPay multi value prerequisites value mapping ([#6798](https://github.com/pagopa/io-app/issues/6798)) ([78ebae1](https://github.com/pagopa/io-app/commit/78ebae173f53538b4184462e53374220e7b83687))
* [[IOCOM-2099](https://pagopa.atlassian.net/browse/IOCOM-2099)] Fix a runtime crash when receiving invalid front matter ([#6697](https://github.com/pagopa/io-app/issues/6697)) ([b3d5164](https://github.com/pagopa/io-app/commit/b3d5164f318f19d7d329c5399860bc7d0ae1a8d4))
* [[IOPLT-989](https://pagopa.atlassian.net/browse/IOPLT-989)] Add proper configuration of `threshold` value to the `ForceScrollDownView` component ([#6787](https://github.com/pagopa/io-app/issues/6787)) ([8aac1c8](https://github.com/pagopa/io-app/commit/8aac1c8837498c380a822df2b65a096684bd5666))
* removes extra spaces from package.json ([97fc453](https://github.com/pagopa/io-app/commit/97fc453eafd4335613a21473071163e64fcb3a31))
* **IT Wallet:** [[SIW-2083](https://pagopa.atlassian.net/browse/SIW-2083)] Fix async issuance double navigation within issuer trust screen ([#6793](https://github.com/pagopa/io-app/issues/6793)) ([3377aae](https://github.com/pagopa/io-app/commit/3377aae97a14509dea964ce3181093370cc0dc32))


### Chores

* [[IOBP-1299](https://pagopa.atlassian.net/browse/IOBP-1299)] CGN discount screen `a11y` focus on title ([#6802](https://github.com/pagopa/io-app/issues/6802)) ([2e8c8a7](https://github.com/pagopa/io-app/commit/2e8c8a7dc11a6c6475544c0588ac3c7cdc90b383))
* [[IOBP-1302](https://pagopa.atlassian.net/browse/IOBP-1302)] CGN adjust `a11y` module discount label ([#6808](https://github.com/pagopa/io-app/issues/6808)) ([54ac508](https://github.com/pagopa/io-app/commit/54ac5081d5d049ac4a6801421d4b0d4535354469))
* [[IOBP-1384](https://pagopa.atlassian.net/browse/IOBP-1384)] Track organization full name inside the CGN discount details page ([#6806](https://github.com/pagopa/io-app/issues/6806)) ([6bfd8b3](https://github.com/pagopa/io-app/commit/6bfd8b3438af442d396e291e341bb418617d26ac))
* [[IOCOM-2230](https://pagopa.atlassian.net/browse/IOCOM-2230)] Copy update for Reminder setting ([#6807](https://github.com/pagopa/io-app/issues/6807)) ([ab85874](https://github.com/pagopa/io-app/commit/ab85874e961b210b72573e63f663c7d5656368ab))
* **IT Wallet:** [[SIW-2036](https://pagopa.atlassian.net/browse/SIW-2036)] Prevent user interactions with components requiring internet access ([#6782](https://github.com/pagopa/io-app/issues/6782)) ([9d79e57](https://github.com/pagopa/io-app/commit/9d79e57c6f2318955f62353e3a2af51fe584375b))
* **IT Wallet:** [[SIW-2063](https://pagopa.atlassian.net/browse/SIW-2063)] Hidden values on the skeumorphic cards ([#6794](https://github.com/pagopa/io-app/issues/6794)) ([2e710e2](https://github.com/pagopa/io-app/commit/2e710e2fc0724fbb9699a63511c118e3a9074399))
* **IT Wallet:** [[SIW-2073](https://pagopa.atlassian.net/browse/SIW-2073)] Add ITW_CREDENTIAL_COPY_LIST_ITEM event ([#6801](https://github.com/pagopa/io-app/issues/6801)) ([900dfbc](https://github.com/pagopa/io-app/commit/900dfbc20d63793085a860bf5f206724396557bb))
* **IT Wallet:** [[SIW-2109](https://pagopa.atlassian.net/browse/SIW-2109)] Add phases to ITW_DATA_SHARE and ITW_DATA_SHARE_ACCEPTED events ([#6804](https://github.com/pagopa/io-app/issues/6804)) ([466335c](https://github.com/pagopa/io-app/commit/466335c3dade0e40e71f341cda25f26e72fcbfbf))
* [[IOBP-1185](https://pagopa.atlassian.net/browse/IOBP-1185),[IOBP-1188](https://pagopa.atlassian.net/browse/IOBP-1188)] Announce title for screens with no header title ([#6790](https://github.com/pagopa/io-app/issues/6790)) ([dd76346](https://github.com/pagopa/io-app/commit/dd763465b2db6c9addb3029654005707dd5fd02e))
* [[IOBP-1186](https://pagopa.atlassian.net/browse/IOBP-1186),[IOBP-1187](https://pagopa.atlassian.net/browse/IOBP-1187)] Add a11y announcement when sorting the PSP list ([#6775](https://github.com/pagopa/io-app/issues/6775)) ([2e129b0](https://github.com/pagopa/io-app/commit/2e129b0c414811c613a121f0f43dc3e2f1011dff))
* [[IOBP-1218](https://pagopa.atlassian.net/browse/IOBP-1218)] `mixpanel` success download receipt event ([#6797](https://github.com/pagopa/io-app/issues/6797)) ([96b2c15](https://github.com/pagopa/io-app/commit/96b2c15d361b1c994cb001e636187414a8062f63))
* [[IOBP-1236](https://pagopa.atlassian.net/browse/IOBP-1236)] Adjust `a11y` RadioGroup item price label ([#6792](https://github.com/pagopa/io-app/issues/6792)) ([c2d6e84](https://github.com/pagopa/io-app/commit/c2d6e84d39da4b6f1715253d814e176dbd746df6))
* [[IOBP-1243](https://pagopa.atlassian.net/browse/IOBP-1243),[IOBP-1244](https://pagopa.atlassian.net/browse/IOBP-1244),[IOBP-1241](https://pagopa.atlassian.net/browse/IOBP-1241)] a11y improvements on payment method details card preview ([#6779](https://github.com/pagopa/io-app/issues/6779)) ([3010dea](https://github.com/pagopa/io-app/commit/3010dea4d4193a1bdb5e33360ac58fd6506b9cf8))
* Adds a parser rule for json in prettier config ([#6803](https://github.com/pagopa/io-app/issues/6803)) ([4a41096](https://github.com/pagopa/io-app/commit/4a4109661a01133d6cd47c6e62196188315a0076))
* **IT Wallet:** [[SIW-2072](https://pagopa.atlassian.net/browse/SIW-2072)] Ensure ITW is ready when app enters offline mode ([#6778](https://github.com/pagopa/io-app/issues/6778)) ([fcb56a4](https://github.com/pagopa/io-app/commit/fcb56a406d1741ae2edc07fcc19cf9a6b2d7b9fe))
* **release:** 3.0.1-rc.0 ([7462327](https://github.com/pagopa/io-app/commit/74623277bf0ba2662b74f1faca24b28daff282a7))

### [3.0.1-rc.0](https://github.com/pagopa/io-app/compare/3.0.0-rc.8...3.0.1-rc.0) (2025-03-11)


### Bug Fixes

* [[IOBP-1361](https://pagopa.atlassian.net/browse/IOBP-1361)] CGN webview referer unused header ([#6791](https://github.com/pagopa/io-app/issues/6791)) ([71873eb](https://github.com/pagopa/io-app/commit/71873eb6ed5ecd6973bde0fce3a28a08af3b11a3))

## [3.0.0-rc.8](https://github.com/pagopa/io-app/compare/3.0.0-rc.7...3.0.0-rc.8) (2025-03-06)


### Bug Fixes

* [[PE-998](https://pagopa.atlassian.net/browse/PE-998),[PE-999](https://pagopa.atlassian.net/browse/PE-999),[PE-1000](https://pagopa.atlassian.net/browse/PE-1000),[PE-1001](https://pagopa.atlassian.net/browse/PE-1001)] CGN list item `a11y` ([#6773](https://github.com/pagopa/io-app/issues/6773)) ([4653284](https://github.com/pagopa/io-app/commit/4653284bfee25cca814d7989c23b70730e237040))


### Chores

* **IT Wallet:** [[SIW-2022](https://pagopa.atlassian.net/browse/SIW-2022)] Increased serialization for unexpected errors during eID issuance ([#6770](https://github.com/pagopa/io-app/issues/6770)) ([5a91614](https://github.com/pagopa/io-app/commit/5a916149b41e38c0619125efd81f2e56f3d320e0))
* [[IOBP-1190](https://pagopa.atlassian.net/browse/IOBP-1190)] Add a11y announcement inside the payment method details screen ([#6776](https://github.com/pagopa/io-app/issues/6776)) ([c69bce7](https://github.com/pagopa/io-app/commit/c69bce721e929800a61007de5d58691674b5dd57))

## [3.0.0-rc.7](https://github.com/pagopa/io-app/compare/3.0.0-rc.6...3.0.0-rc.7) (2025-03-05)


### Features

* [[IOCOM-2096](https://pagopa.atlassian.net/browse/IOCOM-2096)] New lines on messages' IOMarkdown, when a `br` tag is encountered ([#6783](https://github.com/pagopa/io-app/issues/6783)) ([a3d4e93](https://github.com/pagopa/io-app/commit/a3d4e93e13993628b177589094ec0b50ba65355a))
* [[IOPID-2797](https://pagopa.atlassian.net/browse/IOPID-2797)] Add `LoginExpirationBanner` events  ([#6786](https://github.com/pagopa/io-app/issues/6786)) ([ae6c924](https://github.com/pagopa/io-app/commit/ae6c92462d32796fce52ad91bd3bc4cd7f7e267f))
* [[IOPID-2798](https://pagopa.atlassian.net/browse/IOPID-2798)] Add new copy on logout alert if there is an active wallet instance  ([#6772](https://github.com/pagopa/io-app/issues/6772)) ([f591e0a](https://github.com/pagopa/io-app/commit/f591e0a8762193fc88ecd25d8da2629f38dc7ecb))


### Chores

* [[IOPLT-940](https://pagopa.atlassian.net/browse/IOPLT-940)] Bumps @pagopa/react-native-zendesk to 0.3.30 to upgrade dependency on android ([#6785](https://github.com/pagopa/io-app/issues/6785)) ([8db6f35](https://github.com/pagopa/io-app/commit/8db6f35eaf49f18270d29f1edcbb245f806e29fb))
* [[IOPLT-989](https://pagopa.atlassian.net/browse/IOPLT-989)] Remove local `ForceScrollDownView` from the codebase ([#6784](https://github.com/pagopa/io-app/issues/6784)) ([087c872](https://github.com/pagopa/io-app/commit/087c8729bcc67c66e29756752a71683d00f16b72))

## [3.0.0-rc.6](https://github.com/pagopa/io-app/compare/3.0.0-rc.5...3.0.0-rc.6) (2025-03-04)


### Chores

* **IT Wallet:** [[SIW-2055](https://pagopa.atlassian.net/browse/SIW-2055)] Update Mixpanel events ITW_DATA_SHARE and ITW_DATA_SHARE_ACCEPTED for async driving license flow ([#6757](https://github.com/pagopa/io-app/issues/6757)) ([f66da68](https://github.com/pagopa/io-app/commit/f66da68d66eba94b4712bf89f23eb5133e19cc6d))
* [[IOPLT-999](https://pagopa.atlassian.net/browse/IOPLT-999)] Update iOS/Android splash screens to new UI ([#6781](https://github.com/pagopa/io-app/issues/6781)) ([33d350b](https://github.com/pagopa/io-app/commit/33d350b32c884f16c2cedec63394266fd124d55f))
* **IT Wallet:** [[SIW-2032](https://pagopa.atlassian.net/browse/SIW-2032)] Add collapsible credential claims in RP trust screen ([#6749](https://github.com/pagopa/io-app/issues/6749)) ([48e3be8](https://github.com/pagopa/io-app/commit/48e3be80fd80be308e5678f2a4573109f028969a))

## [3.0.0-rc.5](https://github.com/pagopa/io-app/compare/3.0.0-rc.4...3.0.0-rc.5) (2025-03-03)


### Features

* **IT Wallet:** [[SIW-2042](https://pagopa.atlassian.net/browse/SIW-2042)] Use IOMarkdown when displaying a remote message inside credential presentation  ([#6768](https://github.com/pagopa/io-app/issues/6768)) ([d15e769](https://github.com/pagopa/io-app/commit/d15e769cd4168cde2733b63ce70b7d09791ee3ad))


### Bug Fixes

* [[IOPID-2484](https://pagopa.atlassian.net/browse/IOPID-2484)] Fix `MIXPANEL_SET_ENABLED` event tracking in the onBoarding flow ([#6766](https://github.com/pagopa/io-app/issues/6766)) ([8e26261](https://github.com/pagopa/io-app/commit/8e2626195acde1aa763b3d54019540b009608ffa))


### Chores

* [[IOBP-1231](https://pagopa.atlassian.net/browse/IOBP-1231)] Removed total amount from IdPayCard if reward type is `EXPENSE` ([#6771](https://github.com/pagopa/io-app/issues/6771)) ([191a24e](https://github.com/pagopa/io-app/commit/191a24ea70b8fa73c18faae143eea2a1ddf08b73))
* **IT Wallet:** [[SIW-2019](https://pagopa.atlassian.net/browse/SIW-2019)] Improve integrity service warm up and availability check ([#6746](https://github.com/pagopa/io-app/issues/6746)) ([085181b](https://github.com/pagopa/io-app/commit/085181ba76299a59301013957c1d3856f829e3cf))

## [3.0.0-rc.4](https://github.com/pagopa/io-app/compare/3.0.0-rc.3...3.0.0-rc.4) (2025-02-28)


### Features

* [[PE-988](https://pagopa.atlassian.net/browse/PE-988),[PE-919](https://pagopa.atlassian.net/browse/PE-919),[IOBP-1193](https://pagopa.atlassian.net/browse/IOBP-1193)] CGN merchants swipe back, `IOListViewWithLargeHeader ` ([#6764](https://github.com/pagopa/io-app/issues/6764)) ([a49b20e](https://github.com/pagopa/io-app/commit/a49b20e1e5315c826dda74f9be8746a3e7247e16))


### Bug Fixes

* [[IOPLT-996](https://pagopa.atlassian.net/browse/IOPLT-996)] Enable quick dev access in the `IdentificationLockScreen` with screen reader enabled ([#6769](https://github.com/pagopa/io-app/issues/6769)) ([2da6efc](https://github.com/pagopa/io-app/commit/2da6efce71aaef12883a705218d380bfba91a446))


### Chores

* [[IOAPPX-476](https://pagopa.atlassian.net/browse/IOAPPX-476)] Change `StatusBar` style according to the current color scheme ([#6680](https://github.com/pagopa/io-app/issues/6680)) ([04d2853](https://github.com/pagopa/io-app/commit/04d2853a3b061562465eca2aab189a5ced8f195b))
* [[PE-996](https://pagopa.atlassian.net/browse/PE-996)] Accessibility for CGN loading component ([#6754](https://github.com/pagopa/io-app/issues/6754)) ([c72ba19](https://github.com/pagopa/io-app/commit/c72ba1935ee943656c42f72e394f26d5a9e4d578))

## [3.0.0-rc.3](https://github.com/pagopa/io-app/compare/3.0.0-rc.2...3.0.0-rc.3) (2025-02-27)


### Chores

* [[IOAPPX-487](https://pagopa.atlassian.net/browse/IOAPPX-487)] Latest version of `react-native-device-info` ([#6753](https://github.com/pagopa/io-app/issues/6753)) ([99a2fbc](https://github.com/pagopa/io-app/commit/99a2fbcd7ca5d80b1e3ae0138c1f022df5253d37))

## [3.0.0-rc.2](https://github.com/pagopa/io-app/compare/3.0.0-rc.1...3.0.0-rc.2) (2025-02-26)


### Features

* [[IOCOM-2086](https://pagopa.atlassian.net/browse/IOCOM-2086)] addition of SEND activation banner ([#6756](https://github.com/pagopa/io-app/issues/6756)) ([2cbb289](https://github.com/pagopa/io-app/commit/2cbb289e262227f37e20c9d317a5ac21168f288c))
* [[IOPID-2740](https://pagopa.atlassian.net/browse/IOPID-2740)] Add support for external campaign tracking ([#6738](https://github.com/pagopa/io-app/issues/6738)) ([d70b544](https://github.com/pagopa/io-app/commit/d70b544a691e1bf617fbb197ff670c64e42e8c22)), closes [/#diff-b215994f68a368f1dc322f668b2937aeede527cbaa9242f10a9896526d1982aaR66](https://github.com/pagopa///issues/diff-b215994f68a368f1dc322f668b2937aeede527cbaa9242f10a9896526d1982aaR66) [/#diff-b215994f68a368f1dc322f668b2937aeede527cbaa9242f10a9896526d1982aaR97](https://github.com/pagopa///issues/diff-b215994f68a368f1dc322f668b2937aeede527cbaa9242f10a9896526d1982aaR97) [/#diff-b215994f68a368f1dc322f668b2937aeede527cbaa9242f10a9896526d1982aaL122-R125](https://github.com/pagopa///issues/diff-b215994f68a368f1dc322f668b2937aeede527cbaa9242f10a9896526d1982aaL122-R125) [/#diff-fa995360b02f1b9964e18e579b05ae55ee852d765d264ac9733cb929fa4a58caR1-R34](https://github.com/pagopa///issues/diff-fa995360b02f1b9964e18e579b05ae55ee852d765d264ac9733cb929fa4a58caR1-R34) [/#diff-8ffd33dd28dd9183ce57e6c092f399f95ee4843340c184fe84f0659ed9a1b66aL10-R10](https://github.com/pagopa///issues/diff-8ffd33dd28dd9183ce57e6c092f399f95ee4843340c184fe84f0659ed9a1b66aL10-R10) [/#diff-8ffd33dd28dd9183ce57e6c092f399f95ee4843340c184fe84f0659ed9a1b66aR36-R37](https://github.com/pagopa///issues/diff-8ffd33dd28dd9183ce57e6c092f399f95ee4843340c184fe84f0659ed9a1b66aR36-R37) [/#diff-8ffd33dd28dd9183ce57e6c092f399f95ee4843340c184fe84f0659ed9a1b66aR140-R154](https://github.com/pagopa///issues/diff-8ffd33dd28dd9183ce57e6c092f399f95ee4843340c184fe84f0659ed9a1b66aR140-R154) [/#diff-6d3727c4000eb50e5a58a25a8209be045a27818db1832518820cfc4caf24fa05R6](https://github.com/pagopa///issues/diff-6d3727c4000eb50e5a58a25a8209be045a27818db1832518820cfc4caf24fa05R6) [/#diff-6d3727c4000eb50e5a58a25a8209be045a27818db1832518820cfc4caf24fa05R22-R25](https://github.com/pagopa///issues/diff-6d3727c4000eb50e5a58a25a8209be045a27818db1832518820cfc4caf24fa05R22-R25) [/#diff-10c9841de377572536ae14fb004623c793cc3c78ad7947684f9c0c8d7801acffR7](https://github.com/pagopa///issues/diff-10c9841de377572536ae14fb004623c793cc3c78ad7947684f9c0c8d7801acffR7) [/#diff-10c9841de377572536ae14fb004623c793cc3c78ad7947684f9c0c8d7801acffR30](https://github.com/pagopa///issues/diff-10c9841de377572536ae14fb004623c793cc3c78ad7947684f9c0c8d7801acffR30)


### Bug Fixes

* [[IOAPPX-489](https://pagopa.atlassian.net/browse/IOAPPX-489)] Enable the new typeface in the `ItwCredentialCard` ([#6762](https://github.com/pagopa/io-app/issues/6762)) ([360de61](https://github.com/pagopa/io-app/commit/360de615259e8980bf565ad0227adfe6a2e0b87c))


### Chores

* [[IOBP-1192](https://pagopa.atlassian.net/browse/IOBP-1192),[IOBP-1223](https://pagopa.atlassian.net/browse/IOBP-1223),[IOBP-1224](https://pagopa.atlassian.net/browse/IOBP-1224)] a11y improvements on payment method selection screen ([#6751](https://github.com/pagopa/io-app/issues/6751)) ([9932ddb](https://github.com/pagopa/io-app/commit/9932ddb5ae6d7b298a21f94f423efe6638aafc13))
* [[IOBP-1194](https://pagopa.atlassian.net/browse/IOBP-1194),[IOBP-1196](https://pagopa.atlassian.net/browse/IOBP-1196)] a11y focus improvements on Barcode scan screen ([#6759](https://github.com/pagopa/io-app/issues/6759)) ([c75273a](https://github.com/pagopa/io-app/commit/c75273a1c50951ccc645b547168de0dc03de0bbb))

## [3.0.0-rc.1](https://github.com/pagopa/io-app/compare/3.0.0-rc.0...3.0.0-rc.1) (2025-02-25)

## [3.0.0-rc.0](https://github.com/pagopa/io-app/compare/2.83.0-rc.7...3.0.0-rc.0) (2025-02-25)


### Features

* [[IOAPPX-453](https://pagopa.atlassian.net/browse/IOAPPX-453)] Add the new static `Appearance` profile screen ([#6573](https://github.com/pagopa/io-app/issues/6573)) ([92390c8](https://github.com/pagopa/io-app/commit/92390c8b28eb0d1b2c4dbf6b3e3d580e1b06173e))
* [[IOAPPX-458](https://pagopa.atlassian.net/browse/IOAPPX-458)] Enable the new UI + Add dynamic typeface selection ([#6590](https://github.com/pagopa/io-app/issues/6590)) ([90f891b](https://github.com/pagopa/io-app/commit/90f891b8e2f42aa2758ffc8a946a09f9fac12fcf))
* [[IOPLT-951](https://pagopa.atlassian.net/browse/IOPLT-951)] Add the new typeface selection banner to the `Settings` screen ([#6695](https://github.com/pagopa/io-app/issues/6695)) ([b4e78a7](https://github.com/pagopa/io-app/commit/b4e78a74fcb0b8c613d3a9c2839067f24387f063))
* [[IOPLT-959](https://pagopa.atlassian.net/browse/IOPLT-959)] Implements the Offline check loop feature ([#6734](https://github.com/pagopa/io-app/issues/6734)) ([fe2edab](https://github.com/pagopa/io-app/commit/fe2edab575dee8e006798469b1f083afd97bafef)), closes [pagopa/io-backend#1184](https://github.com/pagopa/io-backend/issues/1184)


### Bug Fixes

* [[IOBP-1206](https://pagopa.atlassian.net/browse/IOBP-1206),[IOBP-1209](https://pagopa.atlassian.net/browse/IOBP-1209)] Payment checkout accessibility input text ([#6745](https://github.com/pagopa/io-app/issues/6745)) ([4f5acaf](https://github.com/pagopa/io-app/commit/4f5acaf2ad8cbb2eb4079e278dd6fb13646c1cad))
* [[IOBP-1216](https://pagopa.atlassian.net/browse/IOBP-1216)] Add missing contextual help properties ([#6748](https://github.com/pagopa/io-app/issues/6748)) ([69c0c48](https://github.com/pagopa/io-app/commit/69c0c48420e8542e8be7b623c58c00a389352607))
* [[IOCOM-2095](https://pagopa.atlassian.net/browse/IOCOM-2095)] Preconditions scroll ([#6718](https://github.com/pagopa/io-app/issues/6718)) ([6d90444](https://github.com/pagopa/io-app/commit/6d90444197817f686d5f39c62a0cc3ea90080b95))
* [[IOPID-2632](https://pagopa.atlassian.net/browse/IOPID-2632)] Identification modal regressions ([#6743](https://github.com/pagopa/io-app/issues/6743)) ([ac1be07](https://github.com/pagopa/io-app/commit/ac1be077361a3fea399cfe3ab0021af59d327b8f))
* package.json generating changes ([#6755](https://github.com/pagopa/io-app/issues/6755)) ([64216b4](https://github.com/pagopa/io-app/commit/64216b4c90fb1087442451f52c306d12a2eab198))


### Chores

* [[IOBP-1217](https://pagopa.atlassian.net/browse/IOBP-1217)] Add mixpanel tracking help center CTA on payment checkout failure screen ([#6752](https://github.com/pagopa/io-app/issues/6752)) ([65a8c57](https://github.com/pagopa/io-app/commit/65a8c57507b3b19bcee23064dc2b2554dee14e34))
* [[IOPID-2612](https://pagopa.atlassian.net/browse/IOPID-2612)] edit publiccode.yml file ([#6723](https://github.com/pagopa/io-app/issues/6723)) ([a80ec32](https://github.com/pagopa/io-app/commit/a80ec32bd1c9c7ad382eb07567bf57498b0c6b88))
* **IT Wallet:** [[SIW-1990](https://pagopa.atlassian.net/browse/SIW-1990)] Persist user preference for hiding claim values in credential details ([#6742](https://github.com/pagopa/io-app/issues/6742)) ([47e4257](https://github.com/pagopa/io-app/commit/47e4257fb8dce0ad1dca219b62c9b7f971182824))
* **IT Wallet:** [[SIW-2016](https://pagopa.atlassian.net/browse/SIW-2016)] Remove remote feature flag from linking options ([#6706](https://github.com/pagopa/io-app/issues/6706)) ([82033be](https://github.com/pagopa/io-app/commit/82033be86f1c29478c8ecbf941c32cb6adb7d9ab))
* [[IOPLT-973](https://pagopa.atlassian.net/browse/IOPLT-973)] Improve formatting of `IOMarkdown` for messages/services ([#6737](https://github.com/pagopa/io-app/issues/6737)) ([ec8e3b2](https://github.com/pagopa/io-app/commit/ec8e3b2207c456389257daba7846daf989abc796))
* **IT Wallet:** [[SIW-2037](https://pagopa.atlassian.net/browse/SIW-2037)] Add alert with modal in offline wallet screen ([#6739](https://github.com/pagopa/io-app/issues/6739)) ([6548fab](https://github.com/pagopa/io-app/commit/6548fab01c849e491063dd1a321136a2ed845e4d))
