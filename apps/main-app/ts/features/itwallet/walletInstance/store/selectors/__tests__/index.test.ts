import { itwIsLegacyWalletInstanceSelector } from "..";
import { applicationChangeState } from "../../../../../../store/actions/application";
import { appReducer } from "../../../../../../store/reducers";
import { GlobalState } from "../../../../../../store/reducers/types";
import { reproduceSequence } from "../../../../../../utils/tests";
import { itwStoreIntegrityKeyTag } from "../../../../issuance/store/actions";
import { itwUpdateWalletInstanceStatus } from "../../actions";

const id = "test-id";
const status = {
  index: 0,
  statusListId: "test-status-list-id"
};

describe("itwIsLegacyWalletInstanceSelector", () => {
  it.each([
    {
      name: "the status has no entry",
      actions: [
        itwUpdateWalletInstanceStatus.success({ id, is_revoked: false })
      ],
      expected: true
    },
    { name: "the status was never fetched", actions: [], expected: false },
    {
      name: "the status has an entry",
      actions: [
        itwUpdateWalletInstanceStatus.success({ id, is_revoked: false, status })
      ],
      expected: false
    },
    {
      name: "the wallet instance is revoked",
      actions: [
        itwUpdateWalletInstanceStatus.success({ id, is_revoked: true, status })
      ],
      expected: false
    },
    {
      name: "the last fetch failed",
      actions: [
        itwUpdateWalletInstanceStatus.success({
          id,
          is_revoked: false,
          status
        }),
        itwUpdateWalletInstanceStatus.failure({ kind: "timeout" })
      ],
      expected: false
    },
    {
      name: "the wallet instance was just replaced",
      actions: [
        itwUpdateWalletInstanceStatus.success({ id, is_revoked: false }),
        itwStoreIntegrityKeyTag("new-key-tag")
      ],
      expected: false
    }
  ])("returns $expected when $name", ({ actions, expected }) => {
    const state = reproduceSequence({} as GlobalState, appReducer, [
      applicationChangeState("active"),
      ...actions
    ]);

    expect(itwIsLegacyWalletInstanceSelector(state)).toBe(expected);
  });
});
