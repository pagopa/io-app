<h1 align="center">
  <img src="assets/imgs/readme/main_screen.png" alt="io-dev-api-server">
  <br>
  IO dev API server
  <br>
</h1>

<h4 align="center">Mock server of <a href="https://github.com/pagopa/io-backend">io-backend</a> for <a href="https://github.com/pagopa/io-app">io-app</a> development.</h4>

<p align="center">
  <a href="https://app.codecov.io/gh/pagopa/io-dev-api-server">
    <img src="https://codecov.io/gh/pagopa/io-dev-api-server/branch/master/graph/badge.svg"
         alt="codecov">
  </a>
</p>

## Table of contents
* [Features](#features)
* [Local setup](#local-setup)
* [Docker setup](#docker-setup)
* [Usage with the app](#usage-with-the-app)

## Features
The test server has been created to make the app development process easier and more productive. Therefore you can:
- Run it on local machines without an internet connection;
- Change response payloads to test and stress the app;
- Add new paths and handlers to integrate and test features not yet released;
- Understand flows and data exchanged between app and backend.

<details>
   <summary>Login</summary>
   The current login implementation by-passes SPID authentication: when the user asks for a login with a certain SPID Identity Provider, the server responses with a redirect containing the session token. The user will be immediately logged in.
   <br><br>
   <img src="assets/imgs/readme/login.gif" height="400" />
</details>

<details>
   <summary>Session</summary>
   When the client asks for a session, a valid session is always returned. Of course the developer could implement a logic to return an expired session response to test different scenarios.
</details>


## Local setup
We recommend the use of a virtual environment, [nodenv](https://github.com/nodenv/nodenv) is the chosen virtual environment for this guide, along with [pnpm](https://pnpm.io/) for managing dependencies. From your command line, run:

```bash
# Clone io-app monorepo
$ git clone https://github.com/pagopa/io-app

# CD into the monorepo
$ cd io-app

# Install node with nodenv, the returned version should match the one in the .node-version file
$ nodenv install && nodenv version

# Install pnpm and rehash to install shims
$ npm install -g pnpm && nodenv rehash

# Install dependencies
# Run this only while setting up and when dependencies change
$ pnpm nx run @io-app/main-app:setup

# Generate API definitions
# Run this only while setting up and when io-backend specs change
$ pnpm nx run @io-app/api-types:generate

# Start the server
$ pnpm nx run @io-app/dev-api-server:start
```
***Note***: The default port (3000) can be changed in the [server.ts](src/utils/server.ts) file.
## Docker setup
A [Docker](https://www.docker.com/get-started) image is also available for local dev purposes. From your command line, run:
```bash
# Login into the GitHub container registry
# Reference: https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry
$ echo <GITHUB_TOKEN> | docker login ghcr.io -u <YOUR_GITHUB_USERNAME> --password-stdin

# Pull the latest Docker image 
# Other versions can be found here: https://github.com/pagopa/io-dev-api-server/pkgs/container/io-dev-api-server%2Fio-dev-api-server
$ docker pull ghcr.io/pagopa/io-dev-api-server/io-dev-api-server:latest

# Run the Docker container at http://127.0.0.1:<YOUR_HOST_PORT>/
$ docker run -d -p <YOUR_HOST_PORT>:3000 ghcr.io/pagopa/io-dev-api-server/io-dev-api-server:latest
```

## Usage with the app
Run the server, either locally on via Docker. Then, from your command line:
```bash
# CD into the app folder
$ cd io-app

# Use the local env 
# You can edit the server endpoint on your needs
$ cp .env.local .env 

# Run the app on iOS or Android
$ pnpm nx run @io-app/main-app:run-ios (or pnpm nx run @io-app/main-app:dev-run-android)
```

## Carta della Cultura (CdC) workshop

Follow the [app setup instructions](../../README.md) to target the local server.
Start `pnpm --filter @io-app/dev-api-server dev:cdc` from the repository root.
Use one server per group: the scenario is shared by all clients on that server.
Keep `features.bonus.cdc.enabled` and `services.specialServices.cdc` enabled
in the mock configuration and `CDC_ENABLED=YES` in the local app build.
Set the server and simulator to the same time zone
(e.g. `Europe/Rome`) and date. Sign in once with the mock user.

Change the scenario without restarting either process or clearing the app data:

```sh
curl -fsS -X PUT http://localhost:3000/mock/cdc/scenario/tomorrow
curl -i http://localhost:3000/api/cdc-support/v1/status
```

Workshop scenarios hide payment cards, IDPay initiatives and CGN from the wallet
without deleting them. Pull down to refresh **Portafoglio** after switching:
the CdC card is no longer stacked, so its expiry is visible. In `dev:cdc` mode
the other cards stay hidden even at startup and after selecting `default`. To
restore the regular wallet, restart with `pnpm --filter @io-app/dev-api-server dev`.

Replace `tomorrow` in the first command with any row below. For each row,
open **Portafoglio**, then look up **Carta Della Cultura** in **Servizi**.
Record the displayed date, card visibility, service button and tap destination.
Compare them with the agreed design, not just with the HTTP response.

| Scenario | What the mock serves | What to check in IO |
| --- | --- | --- |
| `tomorrow` | `200`, one card expiring tomorrow at local noon | Check the date and try both entry points. |
| `today` | `200`, one card expiring today at local noon | Check the last day of validity, including whether the actions still work. |
| `yesterday` | `200`, one card with a past expiry | Check whether IO still displays the card and offers access. This is **not** a `404`. |
| `not-found` | Status `404`, remote flags unchanged | Check the wallet independently of the service button. |
| `closed` | Status `404`, CdC remote access disabled for current app versions, service still in the catalogue | Switch directly from `tomorrow`, return to IO, then cold-start with the same account. Check for a stale card or service button after metadata refresh. |
| `default` | Original random card count and future date, original flags | Restore the starting state; restarting the server also resets the scenario. |

Use the server log to check when IO actually fetches `/api/cdc-support/v1/status`
and `/static_contents/status/backend.json`. After closure the app may skip the
status request once it has fetched the new flags. Record what you see before
and after refresh separately. The `closed` combination is a workshop hypothesis,
not the production shutdown contract. The local FIMS landing page can confirm
navigation, not the content or availability of the real service.

### Request a card through the local web app (iOS Simulator)

For one mock citizen, run the following in separate terminals, from the
indicated checkout. This mode does not contact the real CdC service.

| Checkout | Command | Purpose |
| --- | --- | --- |
| `cdc-fase2-test-be` | `CDC_WEB_TEST=1 node server.js` (first run `npm ci`) | Local web API on IPv4 loopback, port 3001 |
| `io-cdc` | `pnpm --filter frontend dev:cdc` | Registration UI on IPv4 loopback, port 5173 |
| `io-app` | `pnpm --filter @io-app/dev-api-server dev:cdc-web` | IO and FIMS mock, port 3000 |

Use the local app build as above. Sign in, refresh **Portafoglio** (no CdC),
then open **Servizi > Carta Della Cultura > Vai al servizio**. Complete the
mock FIMS consent if prompted, select **2025**, continue and tap **Chiudi**.
Refresh **Portafoglio**: the mock immediately assigns one card after a
successful request. `GET /api/cdc-support/v1/status` on the IO mock changes
from `404` to `200`. A `502` means the web API could not serve the wallet status.
Restart the web API to reset the request. Do not mix this mode with manual
workshop scenarios. Only the `cdc-local` Vite development mode ignores the
historical registration deadline; no system clock changes are needed.

To test **registration rather than assignment**, use the sibling `io-cdc`
checkout's backend-func README, section "Submit a registration from the web
UI (local only)". With `CDC_LOCAL_PROFILE` pointing to the local-registration
directory, `dev:cdc-web` creates a fresh handoff for each opening and hands
off to the Function's test session and reads its local issuer status. It
reports no card until `node control.mjs assign YEAR` is run for a verified
request in the backend-func `local-registration` directory.

## Lollipop
Server is able to verify lollipop header's signatures on incoming requests, provided a previously valid login that set both public key and public assertion (`GET /login` endpoint).

In order to enable lollipop on an endpoint, just wrap the middleware function that handles such endpoint with the `lollipopMiddleware` function (`src/middleware/lollipopMiddleware.ts`).
```
// Handler without lollipop
addHandler(
  messageRouter,
  "get",
  addApiV1Prefix("/third-party-messages/:id/precondition"),
  (req, res) => {...}
)

// Handler with lollipop
addHandler(
  messageRouter,
  "get",
  addApiV1Prefix("/third-party-messages/:id/precondition"),
  lollipopMiddleware((req, res) => {...})
)
```

The lollipop middleware runs before the wrapped function and automatically rejects-and-block any request that is not lollipop compliant (so the wrapped function is not executed in such case).
Public key and Assertion Ref can be retrieved using `getPublicKey` and `getAssertionRef` (`src/persistence/lollipop.ts` - provided a previously valid login on the GET /login endpoint).

Regardless of how many endpoints have been wrapped, the lollipop middleware can be globally disabled using the `config.feature.lollipop.enabled` flag (default true).

## FastLogin
Server is able to perform a FastLogin.
A FastLogin is a type of login that provides a very short session which is automatically renewed by calling the `fastlogin` endpoint. 

To enable this feature, you must set the FeatureFlag to a minimum version higher than `0.0.0` in `src/payloads/backend.ts`
```
fastLogin: {
      min_app_version: {
        ios: "1.0.0",
        android: "1.0.0"
      }
    }

```
If you want, you can specify a different minimum supported version for ios and android.

To enable Fast Login Opt-In screen, you must set its feature flag to a minimum version higher than `0.0.0` as shown below:

```
fastLogin: {
  min_app_version: {        
    ios: "1.0.0",
    android: "1.0.0"
  },
  opt_in: {
    min_app_version: {          
      ios: "1.0.0",
      android: "1.0.0"
    }
  }
```

It will be possible to renew the session via the `fastlogin` endpoint until the expiration date of the `assertionRef`.

You can configure the duration of the session by associating a value in MS to `sessionTTLinMS` in the `config.ts` file > `features/fastlogin`.

In the same file it is possible to configure the duration of the `assertionRef`, giving a value in MS to the key `lollipop/assertionRefValidityMS`. If no value is specified for this key, `assertionRef` gets infinite validity.

## Email Validation
Server is able to validate/invalidate an email address with the below endpoints:

```
POST /validate-profile-email with body { value: boolean }
```

## Email Already Taken
Server is able to set/reset if an email address is already taken with the below endpoints:

```
POST /set-email-already-taken with body { value: boolean }
```
## Uniqueness of email validation flow test
In order to test the uniqueness of email validation flow, the `config/config.json` file must use configurations (of course you can edit them as you need): 

```
{
  "profile": {
    "attrs": {
      "name": "Gian Maria",
      "is_email_validated": false,
      "is_email_already_taken": false, 
      "fiscal_code": "AAAAAA00A00A000M"
    }
  }
}

```
and to validate/invalidate the email or make the email already taken you have to navigate from the browser to `http://localhost:3000/`
