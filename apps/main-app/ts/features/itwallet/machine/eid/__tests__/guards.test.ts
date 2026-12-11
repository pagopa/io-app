import { applicationChangeState } from "../../../../../store/actions/application";
import { Action } from "../../../../../store/actions/types";
import { appReducer } from "../../../../../store/reducers";
import { itwStoreIntegrityKeyTag } from "../../../issuance/store/actions";
import { itwUpdateWalletInstanceStatus } from "../../../walletInstance/store/actions";
import { testEidIssuanceDeps, testMachineStore } from "../../utils/testDeps";
import { InitialContext } from "../context";
import { isWalletInstanceReusableGuard } from "../guards";

const KEY_TAG = "7408c9b7-5f23-4ca6-8960-58305cff5b7e";
const storeStatus = (has_status_list: boolean) =>
  itwUpdateWalletInstanceStatus.success({
    id: KEY_TAG,
    is_revoked: false,
    has_status_list
  });

describe("isWalletInstanceReusableGuard", () => {
  it.each<{
    actions: ReadonlyArray<Action>;
    expected: boolean;
    name: string;
  }>([
    {
      name: "there is a Status List",
      actions: [storeStatus(true)],
      expected: true
    },
    {
      name: "there is no Status List",
      actions: [storeStatus(false)],
      expected: false
    },
    {
      name: "the status is not available",
      actions: [],
      expected: true
    }
  ])("returns $expected when $name", ({ actions, expected }) => {
    const state = [itwStoreIntegrityKeyTag(KEY_TAG), ...actions].reduce(
      appReducer,
      appReducer(undefined, applicationChangeState("active"))
    );
    const deps = testEidIssuanceDeps({
      store: testMachineStore({ getState: () => state })
    });

    expect(
      isWalletInstanceReusableGuard({
        context: { ...InitialContext, deps },
        event: { type: "accept-tos" }
      })
    ).toBe(expected);
  });
});
