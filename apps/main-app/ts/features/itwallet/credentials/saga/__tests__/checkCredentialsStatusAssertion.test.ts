import { Errors } from "@pagopa/io-react-native-wallet";
import { expectSaga } from "redux-saga-test-plan";
import { select } from "redux-saga/effects";

import {
  selectItwEnv,
  selectItwSpecsVersion
} from "../../../common/store/selectors/environment";
import * as assertions from "../../../common/utils/itwCredentialStatusAssertionUtils";
import {
  ItwStatusAssertionMocks,
  ItwStoredCredentialsMocks
} from "../../../common/utils/itwMocksUtils";
import {
  itwLifecycleIsITWalletValidSelector,
  itwLifecycleIsValidSelector
} from "../../../lifecycle/store/selectors";
import { itwCredentialsStore } from "../../store/actions";
import {
  itwCredentialsAllSelector,
  itwCredentialsEidSelector
} from "../../store/selectors";
import { CredentialsVault } from "../../utils/vault";
import { checkCredentialsStatusAssertion } from "../checkCredentialsStatusAssertion";

const eid = {
  ...ItwStoredCredentialsMocks.eid,
  spec_version: "1.0.0",
  jwt: { issuedAt: "2024-01-01", expiration: "2099-01-01" }
};
const revoked = {
  ...eid,
  validity: {
    type: "status_assertion",
    status: "invalid",
    errorCode: "credential_revoked"
  }
} as const;

describe("eID status assertion", () => {
  beforeEach(() => {
    jest.spyOn(CredentialsVault, "get").mockResolvedValue("pid");
  });
  afterEach(() => jest.restoreAllMocks());

  const check = (stored = eid, current = stored) =>
    expectSaga(checkCredentialsStatusAssertion).provide([
      [select(itwLifecycleIsValidSelector), true],
      [select(itwLifecycleIsITWalletValidSelector), false],
      [select(selectItwSpecsVersion), "1.0.0"],
      [select(selectItwEnv), "pre"],
      [select(itwCredentialsAllSelector), { pid: stored }],
      [select(itwCredentialsEidSelector), current]
    ]);

  it("stores an issuer revocation even when the wallet contains only the eID", async () => {
    jest.spyOn(assertions, "getCredentialStatusAssertion").mockRejectedValue(
      new Errors.IssuerResponseError({
        code: Errors.IssuerResponseErrorCodes.CredentialInvalidStatus,
        message: "Invalid status",
        statusCode: 200,
        reason: { error: "credential_revoked" }
      })
    );
    await check()
      .put(itwCredentialsStore([revoked]))
      .run();
    expect(CredentialsVault.get).toHaveBeenCalledWith(eid.credentialId);
  });

  it("preserves a known revocation on network failure", async () => {
    const request = jest
      .spyOn(assertions, "getCredentialStatusAssertion")
      .mockRejectedValue(new Error("offline"));
    const { effects } = await check(revoked).run();
    expect(request).toHaveBeenCalled();
    expect(effects.put).toBeUndefined();
  });

  it("ignores an assertion returned after eID renewal", async () => {
    jest.spyOn(assertions, "getCredentialStatusAssertion").mockResolvedValue({
      parsedStatusAssertion: ItwStatusAssertionMocks.mdl,
      statusAssertion: "assertion"
    });
    const { effects } = await check(eid, { ...eid, keyTag: "renewed" }).run();
    expect(effects.put).toBeUndefined();
  });
});
