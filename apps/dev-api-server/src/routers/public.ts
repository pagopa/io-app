/* eslint-disable @typescript-eslint/no-misused-promises */
import { JwkPublicKey, parseJwkOrError } from "@pagopa/ts-commons/lib/jwk";
import chalk from "chalk";
import { Request, Response, Router } from "express";
import * as E from "fp-ts/lib/Either";
import { calculateJwkThumbprint } from "jose";
import { parseStringPromise } from "xml2js";
/** This router serves all public API (those ones don't need session) */
import * as zlib from "zlib";

import { assetsFolder, ioDevServerConfig } from "../config";
import { WALLET_ONBOARDING_PATH } from "../features/payments/utils/onboarding";
import { WALLET_PAYMENT_PATH } from "../features/payments/utils/payment";
import { backendInfo } from "../payloads/backend";
import {
  AppUrlLoginScheme,
  authorizePath,
  errorRedirectUrl,
  ioRedirectPath,
  loginLolliPopRedirect,
  redirectUrl
} from "../payloads/login";
import { addHandler } from "../payloads/response";
import { clearSessionTokens } from "../payloads/session";
import { clearAppInfo, setAppInfo } from "../persistence/appInfo";
import {
  clearEphemeralLollipopInfo,
  clearLollipopInfo,
  concretizeEphemeralInfo,
  setLollipopInfo,
  setLollipopInfoEphemeral
} from "../persistence/lollipop";
import {
  setProfileEmailAlreadyTaken,
  setProfileEmailValidated
} from "../persistence/profile/profile";
import {
  clearLoginSessionTokenInfo,
  createOrRefreshEverySessionToken,
  getLoginSessionToken,
  setSessionAuthenticationProvider,
  setSessionAuthenticationProviderFromIdp,
  setSessionLoginType,
  setSessionLoginTypeFromReserve
} from "../persistence/sessionInfo";
import { readFileAsJSON, sendFileFromRootPath } from "../utils/file";
import { getSamlRequest } from "../utils/login";
import {
  addApiAuthV1Prefix,
  addApiAuthV2Prefix,
  uuidv4
} from "../utils/strings";
import { resetCgn } from "./features/cgn";
import { isFeatureFlagWithMinVersionEnabled } from "./features/featureFlagUtils";
import { resetProfile } from "./profile";
import { resetWalletV2 } from "./walletsV2";

export const publicRouter = Router();

export const DEFAULT_LOLLIPOP_HASH_ALGORITHM = "sha256";
const DEFAULT_HEADER_LOLLIPOP_PUB_KEY = "x-pagopa-lollipop-pub-key";
const DEFAULT_HEADER_LOLLIPOP_ASSERTION_REF = "x-pagopa-lollipop-assertion-ref";

const handleLogin = async (req: Request, res: Response) => {
  setAppInfo(req);
  setSessionLoginType(req);
  setSessionAuthenticationProvider(req);

  const lollipopPublicKeyHeaderValue = req.get(DEFAULT_HEADER_LOLLIPOP_PUB_KEY);
  const lollipopHashAlgorithmHeaderValue = req.get(
    "x-pagopa-lollipop-pub-key-hash-algo"
  );
  if (!lollipopPublicKeyHeaderValue || !lollipopHashAlgorithmHeaderValue) {
    const samlRequest = getSamlRequest();
    handleLollipopLoginRedirect(res, samlRequest);
    return;
  }

  const jwkPK = parseJwkOrError(lollipopPublicKeyHeaderValue);

  if (E.isLeft(jwkPK) || !JwkPublicKey.is(jwkPK.right)) {
    res.sendStatus(400);
    return;
  }

  const thumbprint = await calculateJwkThumbprint(
    jwkPK.right,
    DEFAULT_LOLLIPOP_HASH_ALGORITHM
  );

  setLollipopInfoEphemeral(thumbprint, jwkPK.right);

  const samlRequest = getSamlRequest(
    DEFAULT_LOLLIPOP_HASH_ALGORITHM,
    thumbprint
  );
  handleLollipopLoginRedirect(res, samlRequest, thumbprint);
};

addHandler(publicRouter, "get", addApiAuthV1Prefix("/login"), handleLogin);
addHandler(publicRouter, "get", addApiAuthV2Prefix("/login"), handleLogin);

/** Prefix of the ACR values, followed by the auth level (e.g. `SpidL2`) */
const ACR_VALUES_PREFIX = "https://www.spid.gov.it/";
/** Min auth level used when the `/reserve` request does not specify one */
const DEFAULT_MIN_AUTH_LEVEL = "SpidL2";

const handleReserve = async (req: Request, res: Response) => {
  const encodedLollipopPublicKey = req.body.lollipop_pub_key;
  const jwkPK = parseJwkOrError(encodedLollipopPublicKey);

  if (E.isLeft(jwkPK) || !JwkPublicKey.is(jwkPK.right)) {
    res.sendStatus(400);
    return;
  }

  const decodedLollipopPublicKey = jwkPK.right;
  const thumbprint = await calculateJwkThumbprint(
    decodedLollipopPublicKey,
    DEFAULT_LOLLIPOP_HASH_ALGORITHM
  );
  setLollipopInfoEphemeral(thumbprint, decodedLollipopPublicKey);
  setSessionLoginTypeFromReserve(req.body.login_type);

  const state = uuidv4();
  const nonce = uuidv4();
  const clientId = uuidv4();
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  const minAuthLevel = req.body.min_auth_level ?? DEFAULT_MIN_AUTH_LEVEL;
  res.json({
    acr_values: `${ACR_VALUES_PREFIX}${minAuthLevel}`,
    client_id: clientId,
    redirect_uri: `${baseUrl}${ioRedirectPath}`,
    authorization_endpoint: `${baseUrl}${authorizePath}`,
    state,
    nonce
  });
};

addHandler(publicRouter, "post", addApiAuthV1Prefix("/reserve"), handleReserve);
addHandler(publicRouter, "post", addApiAuthV2Prefix("/reserve"), handleReserve);

addHandler(publicRouter, "get", authorizePath, (req, res) => {
  const lollipopAssertionRefHeaderValue = req.get(
    DEFAULT_HEADER_LOLLIPOP_ASSERTION_REF
  );
  const assertionRefPrefix = `${DEFAULT_LOLLIPOP_HASH_ALGORITHM}-`;

  if (
    !lollipopAssertionRefHeaderValue ||
    !lollipopAssertionRefHeaderValue.startsWith(assertionRefPrefix)
  ) {
    res.sendStatus(400);
    return;
  }
  setAppInfo(req);
  setSessionAuthenticationProviderFromIdp(req.query.idp);

  const thumbprint = lollipopAssertionRefHeaderValue.slice(
    assertionRefPrefix.length
  );
  const samlRequest = getSamlRequest(
    DEFAULT_LOLLIPOP_HASH_ALGORITHM,
    thumbprint
  );

  handleLollipopLoginRedirect(res, samlRequest, thumbprint);
});

addHandler(publicRouter, "get", "/idp-login", (req, res) => {
  const urlLoginScheme = isFeatureFlagWithMinVersionEnabled("nativeLogin")
    ? AppUrlLoginScheme.native
    : AppUrlLoginScheme.webview;

  const baseURL = `${urlLoginScheme}://${req.headers.host}`;

  if (req.query.authorized === "1" || ioDevServerConfig.global.autoLogin) {
    concretizeEphemeralInfo();
    createOrRefreshEverySessionToken();

    const token = getLoginSessionToken() ?? "";
    const urlInstance = new URL(redirectUrl, baseURL);

    if (ioDevServerConfig.global.sendSessionTokenAsQueryParam) {
      urlInstance.searchParams.append("token", token);
    }
    // eslint-disable-next-line functional/immutable-data
    urlInstance.hash = `token=${token}`;

    const url = urlInstance.toString();
    res.redirect(url);
    return;
  }
  if (req.query.error && typeof req.query.error === "string") {
    clearEphemeralLollipopInfo();

    const urlInstance = new URL(errorRedirectUrl, baseURL);

    if (req.query.error.includes("errorMessage:")) {
      const errorMessage = req.query.error.split(":")[1];

      urlInstance.searchParams.append("errorMessage", errorMessage);
    } else {
      const errorCode = req.query.error;

      urlInstance.searchParams.append("errorCode", errorCode);
    }

    const url = urlInstance.toString();
    res.redirect(url);
    return;
  }
  sendFileFromRootPath("assets/html/login.html", res);
});

addHandler(publicRouter, "get", "/error.html", (req, res) => {
  sendFileFromRootPath("assets/html/error.html", res);
});

addHandler(publicRouter, "get", WALLET_ONBOARDING_PATH, (req, res) => {
  sendFileFromRootPath("assets/wallet/wallet_onboarding.html", res);
});

addHandler(publicRouter, "get", WALLET_PAYMENT_PATH, (req, res) => {
  sendFileFromRootPath("assets/wallet/wallet_payment.html", res);
});

addHandler(publicRouter, "get", "/assets/imgs/how_to_login.png", (_, res) => {
  sendFileFromRootPath("assets/imgs/how_to_login.png", res);
});

const handleLogout = (_: Request, res: Response) => {
  clearAppInfo();
  clearLollipopInfo();
  clearLoginSessionTokenInfo();
  clearSessionTokens();
  res.status(200).send({ message: "ok" });
};

addHandler(publicRouter, "post", addApiAuthV1Prefix("/logout"), handleLogout);
addHandler(publicRouter, "post", addApiAuthV2Prefix("/logout"), handleLogout);

addHandler(publicRouter, "get", "/info", (_, res) => res.json(backendInfo));

// test login
const handleTestLogin = async (req: Request, res: Response) => {
  const { password } = req.body;
  if (password === "error") {
    res.status(500).json({ token: getLoginSessionToken() });
  } else if (password === "delay") {
    setTimeout(() => {
      res.json({ token: getLoginSessionToken() });
    }, 3000);
  } else {
    const lollipopPublicKeyHeaderValue = req.get(
      DEFAULT_HEADER_LOLLIPOP_PUB_KEY
    );
    const jwkPK = parseJwkOrError(lollipopPublicKeyHeaderValue);

    if (E.isLeft(jwkPK) || !JwkPublicKey.is(jwkPK.right)) {
      res.sendStatus(400);
      return;
    }
    const thumbprint = await calculateJwkThumbprint(
      jwkPK.right,
      DEFAULT_LOLLIPOP_HASH_ALGORITHM
    );
    setLollipopInfo(thumbprint, jwkPK.right);

    createOrRefreshEverySessionToken();
    res.json({ token: getLoginSessionToken() });
  }
};

addHandler(
  publicRouter,
  "post",
  addApiAuthV1Prefix("/test-login"),
  handleTestLogin
);
addHandler(
  publicRouter,
  "post",
  addApiAuthV2Prefix("/test-login"),
  handleTestLogin
);

addHandler(publicRouter, "get", "/paywebview", (_, res) => {
  sendFileFromRootPath("assets/imgs/how_to_login.png", res);
});

// it should be useful to reset some states
addHandler(publicRouter, "get", "/reset", (_, res) => {
  type emptyFunc = () => void;
  const resets: ReadonlyArray<readonly [emptyFunc, string]> = [
    [resetProfile, "bonus vacanze"],
    [resetCgn, "cgn"],
    [resetWalletV2, "walletV2"]
  ];
  res.send(
    "<h2>reset:</h2>" +
      resets
        .map(r => {
          r[0]();
          return `<li>${r[1]}</li>`;
        })
        .join("<br/>")
  );
});

addHandler(publicRouter, "get", "/donate", (req, res) => {
  sendFileFromRootPath("assets/html/donate.html", res);
});

addHandler(publicRouter, "get", "/donations/availabledonations", (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.json(readFileAsJSON(assetsFolder + "/data/availableDonations.json"));
});

const handleLollipopLoginRedirect = (
  res: Response,
  samlRequest: string,
  thumbprint?: string
) => {
  const base64EncodedSAMLReq = zlib
    .deflateRawSync(samlRequest)
    .toString("base64");
  void debugSamlRequestIfNeeded(base64EncodedSAMLReq, thumbprint);

  const redirectUrl = `${loginLolliPopRedirect}?SAMLRequest=${encodeURIComponent(
    base64EncodedSAMLReq
  )}`;
  res.redirect(redirectUrl);
};

const debugSamlRequestIfNeeded = async (
  samlReq: string,
  thumbprint?: string
) => {
  if (!ioDevServerConfig.global.logSAMLRequest) {
    return;
  }

  const decoded = decodeURIComponent(samlReq);

  const deflated = zlib
    .inflateRawSync(Buffer.from(decoded, "base64"))
    .toString();

  // eslint-disable-next-line no-console
  console.log(chalk.bgBlack(chalk.green(`Deflated samlReq: ${deflated}`)));

  const xmlToJson = await parseStringPromise(deflated);

  const authnRequest = xmlToJson["samlp:AuthnRequest"];
  if (authnRequest) {
    // eslint-disable-next-line no-console
    console.log(
      chalk.bgBlack(
        chalk.green(`Authn Request Algorithm-Id: ${authnRequest.$.ID}`)
      )
    );
  }
  if (thumbprint) {
    // eslint-disable-next-line no-console
    console.log(chalk.bgBlack(chalk.green(`Stored Thumbprint: ${thumbprint}`)));
  }
};

addHandler(publicRouter, "post", "/validate-profile-email", (req, res) => {
  if (req.body && req.body.value !== undefined) {
    setProfileEmailValidated(req.body.value);
    res.status(200).send({ message: "OK" });
  } else {
    res.status(500).send({ message: "KO" });
  }
});

addHandler(publicRouter, "post", "/set-email-already-taken", (req, res) => {
  if (req.body && req.body.value !== undefined) {
    setProfileEmailAlreadyTaken(req.body.value);
    res.status(200).send({ message: "OK" });
  } else {
    res.status(500).send({ message: "KO" });
  }
});
