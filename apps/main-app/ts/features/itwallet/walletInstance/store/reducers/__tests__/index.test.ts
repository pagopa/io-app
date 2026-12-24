import * as pot from "@pagopa/ts-commons/lib/pot";

import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import { NetworkError } from "../../../../../../utils/errors";
import { reproduceSequence } from "../../../../../../utils/tests";
import { WalletInstanceStatus } from "../../../../common/utils/itwTypesUtils";
import { itwStoreIntegrityKeyTag } from "../../../../issuance/store/actions";
import {
  itwStoreWalletInstanceStatusList,
  itwUpdateWalletInstanceStatus,
  itwWalletInstanceAttestationStore
} from "../../actions";

const status: WalletInstanceStatus = {
  id: "7408c9b7-5f23-4ca6-8960-58305cff5b7e",
  is_revoked: false
};
const error: NetworkError = { kind: "timeout" };
const attestation = { jwt: "wallet-instance-attestation" };
const statusList = { idx: 1, uri: "https://wallet-provider.example/status" };

const statusFetched = itwUpdateWalletInstanceStatus.success(status);
const statusFetchFailed = itwUpdateWalletInstanceStatus.failure(error);

describe("ITW wallet instance reducer", () => {
  describe.each([
    {
      name: "a fetched status",
      actions: [statusFetched],
      expectedStatus: pot.some(status)
    },
    {
      name: "a failed status fetch",
      actions: [statusFetchFailed],
      expectedStatus: pot.noneError(error)
    },
    {
      name: "a failed status fetch after a successful one",
      actions: [statusFetched, statusFetchFailed],
      expectedStatus: pot.someError(status, error)
    }
  ])("given $name", ({ actions, expectedStatus }) => {
    it("should keep the status and the status list entry when a new attestation is stored", () => {
      const globalState = reproduceSequence({} as GlobalState, appReducer, [
        applicationChangeState("active"),
        ...actions,
        itwStoreWalletInstanceStatusList(statusList),
        itwWalletInstanceAttestationStore(attestation)
      ]);

      expect(globalState.features.itWallet.walletInstance.status).toEqual(
        expectedStatus
      );
      expect(globalState.features.itWallet.walletInstance.statusList).toEqual(
        statusList
      );
      expect(globalState.features.itWallet.walletInstance.attestation).toEqual(
        attestation
      );
    });

    it("should reset the attestation, the status and the status list entry when a new integrity key tag is stored", () => {
      const globalState = reproduceSequence({} as GlobalState, appReducer, [
        applicationChangeState("active"),
        itwWalletInstanceAttestationStore(attestation),
        itwStoreWalletInstanceStatusList(statusList),
        ...actions,
        itwStoreIntegrityKeyTag("9556271b-2e1c-414d-b9a5-50ed8c2743e3")
      ]);

      expect(globalState.features.itWallet.walletInstance.status).toEqual(
        pot.none
      );
      expect(
        globalState.features.itWallet.walletInstance.statusList
      ).toBeUndefined();
      expect(
        globalState.features.itWallet.walletInstance.attestation
      ).toBeUndefined();
    });
  });
});
