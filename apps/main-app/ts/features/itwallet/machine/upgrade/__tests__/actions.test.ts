import { ActionArgs } from "xstate";

import * as Mixpanel from "../../../../../mixpanel";
import { ItwStoredCredentialsMocks } from "../../../common/utils/itwMocksUtils";
import { CredentialMetadata } from "../../../common/utils/itwTypesUtils";
import { itwCredentialsReplaceByType } from "../../../credentials/store/actions";
import { ITW_ISSUANCE_TECH_EVENTS } from "../../../issuance/analytics/enum";
import {
  testCredentialUpgradeDeps,
  testMachineStore
} from "../../utils/testDeps";
import { storeCredentialAction } from "../actions";
import { Context } from "../context";
import { CredentialUpgradeEvents } from "../events";

describe("itwCredentialUpgradeMachine actions", () => {
  describe("storeCredentialAction", () => {
    const upgradedMdl = {
      credential: "raw-jwt",
      metadata: ItwStoredCredentialsMocks.L3.mdl
    };

    const runStoreCredentialAction = (
      ownedCredentials: ReadonlyArray<CredentialMetadata>,
      issuanceLevel: Context["issuanceLevel"] = "l3",
      issuanceMode: Context["issuanceMode"] = "upgrade"
    ) => {
      const mockDispatch = jest.fn();

      storeCredentialAction({
        context: {
          credentials: ownedCredentials,
          issuanceLevel,
          issuanceMode,
          deps: testCredentialUpgradeDeps({
            store: testMachineStore({ dispatch: mockDispatch })
          })
        } as Context,
        event: {
          type: "xstate.done.actor.upgradeCredential",
          actorId: "upgradeCredential",
          output: {
            credentialType: upgradedMdl.metadata.credentialType,
            credentials: [upgradedMdl]
          }
        }
      } as unknown as ActionArgs<
        Context,
        CredentialUpgradeEvents,
        CredentialUpgradeEvents
      >);

      return mockDispatch;
    };

    test.each([
      { name: "catalogue", origin: "catalogue" as const },
      { name: "credential offer", origin: "credentialOffer" as const },
      { name: "unknown", origin: undefined }
    ])(
      "should replace the owned credential keeping its $name origin",
      ({ origin }) => {
        const mockDispatch = runStoreCredentialAction([
          { ...ItwStoredCredentialsMocks.mdl, origin }
        ]);

        expect(mockDispatch).toHaveBeenCalledWith(
          itwCredentialsReplaceByType(
            [
              {
                ...upgradedMdl,
                metadata: { ...upgradedMdl.metadata, origin }
              }
            ],
            { onComplete: expect.any(Function) }
          )
        );
      }
    );

    it("should not take the origin from an owned credential of another type", () => {
      const mockDispatch = runStoreCredentialAction([
        { ...ItwStoredCredentialsMocks.ts, origin: "credentialOffer" }
      ]);

      expect(mockDispatch).toHaveBeenCalledWith(
        itwCredentialsReplaceByType(
          [
            {
              ...upgradedMdl,
              metadata: { ...upgradedMdl.metadata, origin: undefined }
            }
          ],
          { onComplete: expect.any(Function) }
        )
      );
    });

    test.each([
      {
        level: "l2-fallback",
        mode: "upgrade",
        flow: "L2",
        credential: "ITW_PG_V2"
      },
      { level: "l3", mode: "upgrade", flow: "L3", credential: "ITW_PG_V3" },
      {
        level: "l2",
        mode: "reissuance",
        flow: "reissuing_eID",
        credential: "ITW_PG_V2"
      },
      {
        level: "l3",
        mode: "reissuance",
        flow: "reissuing_PID",
        credential: "ITW_PG_V3"
      }
    ] as const)(
      "tracks the updated credential once after storage in $flow",
      ({ level, mode, flow, credential }) => {
        const track = jest
          .spyOn(Mixpanel, "mixpanelTrack")
          .mockImplementation();
        const dispatch = runStoreCredentialAction(
          [ItwStoredCredentialsMocks.mdl],
          level,
          mode
        );
        const action: ReturnType<typeof itwCredentialsReplaceByType> =
          dispatch.mock.calls[0][0];

        expect(track).not.toHaveBeenCalled();
        action.meta.onComplete?.();

        expect(track).toHaveBeenCalledTimes(1);
        expect(track).toHaveBeenCalledWith(
          ITW_ISSUANCE_TECH_EVENTS.ITW_CREDENTIAL_REISSUING_SUCCESS,
          expect.objectContaining({ credential, itw_flow: flow })
        );
        track.mockRestore();
      }
    );
  });
});
