import {
  and,
  assertEvent,
  assign,
  enqueueActions,
  not,
  or,
  raise
} from "xstate";

import { getIoWallet } from "../../common/utils/itwIoWallet";
import { getIssuanceItwVersion } from "../../common/utils/itwIssuanceUtils";
import { ItwTags } from "../tags";
import { InitialContext } from "./context";
import { IssuanceFailureType } from "./failure";
import { itwEidIssuanceMachineSetup } from "./setup";
import { credentialsUpgradeState } from "./state/credentialsUpgrade";
import { issuanceState } from "./state/issuance";
import { mrtdPoPState } from "./state/mrtdPoP";
import { userIdentificationState } from "./state/userIdentification";

export const itwEidIssuanceMachine = itwEidIssuanceMachineSetup.createMachine({
  id: "itwEidIssuanceMachine",
  context: ({ input }) => ({ ...InitialContext, deps: input.deps }),
  initial: "Idle",
  entry: "onInit",
  invoke: {
    src: "getCieStatus",
    onDone: {
      actions: assign(({ event }) => ({ cieContext: event.output }))
    },
    onError: {
      // Any failure during the CIE/NFC status check will not be handled or treated as a negative result
      // We still need an empty onError to avoid uncaught promise rejection
    }
  },
  on: {
    // This action should only be used in the playground
    reset: {
      target: "#itwEidIssuanceMachine.Idle"
    },
    // This action should only be used in the playground
    "simulate-failure": {
      actions: assign(({ event }) => {
        assertEvent(event, "simulate-failure");
        return { failure: event.failure };
      }),
      target: "#itwEidIssuanceMachine.Failure"
    },
    // This action restarts the machine, resetting it to the Idle state before starting it again.
    // This is crucial if we want to restart the machine without having a possible race condition with two events sent simultaneously.
    restart: {
      target: "#itwEidIssuanceMachine.Idle",
      actions: [
        // Keep track of the L3 identification when the user without a CIE falls back to
        // Documenti su IO, so that they can go back to it from the Documenti su IO landing.
        assign(({ context, event }) => ({
          l2FallbackOrigin:
            context.level === "l3" && event.level === "l2-fallback"
              ? { credentialType: context.credentialType }
              : undefined
        })),
        raise(({ event }) => ({
          type: "start",
          mode: event.mode,
          level: event.level,
          credentialType: event.credentialType,
          credentialOfferUri: event.credentialOfferUri
        }))
      ]
    }
  },
  states: {
    Idle: {
      description: "The machine is in idle, ready to start the issuance flow",
      on: {
        start: {
          actions: assign(({ event }) => {
            // Override the IT-Wallet version from the global store set on machine init.
            // This is necessary because a user might use a different IT-Wallet version outside this machine:
            // - User has 1.0 PID and is upgrading (1.0 -> 1.4)
            // - User is whitelisted but falls back to L2 (1.4 -> 1.0)
            const itwVersion = getIssuanceItwVersion(event.mode, event.level);

            return {
              mode: event.mode,
              level: event.level,
              credentialType: event.credentialType,
              // The offer cannot be resumed when the issuance IT-Wallet version does not support credential offers
              // (e.g. 1.0.0 specs used for Documenti su IO after an L2 activation)
              credentialOfferUri: getIoWallet(itwVersion).CredentialsOffer
                .isSupported
                ? event.credentialOfferUri
                : undefined,
              itwVersion
            };
          }),
          target: "EvaluatingIssuanceMode"
        },
        close: {
          actions: "closeIssuance"
        },
        "revoke-wallet-instance": {
          target: "WalletInstanceRevocation"
        }
      }
    },
    EvaluatingIssuanceMode: {
      always: [
        {
          guard: "isReissuance",
          target: "TrustFederationVerification"
        },
        {
          target: "TosAcceptance"
        }
      ]
    },
    TosAcceptance: {
      description:
        "Display of the ToS to the user who must accept in order to proceed with the issuance of the eID",
      entry: ["navigateToTosScreen", "trackIntroScreen"],
      on: {
        "accept-tos": [
          {
            // Once the ToS are accepted the user can no longer go back to the L3 identification
            actions: assign({ l2FallbackOrigin: undefined }),
            // Verify the trust federation
            target: "TrustFederationVerification"
          }
        ],
        close: [
          {
            // The user tapped "Non ho la CIE" during L3 identification: go back there
            guard: "isL2FallbackFromL3",
            actions: assign(({ context }) => ({
              level: "l3",
              credentialType: context.l2FallbackOrigin?.credentialType,
              itwVersion: getIssuanceItwVersion("issuance", "l3"),
              l2FallbackOrigin: undefined
            })),
            target: "#itwEidIssuanceMachine.UserIdentification.Identification"
          },
          {
            target: "#itwEidIssuanceMachine.Idle",
            actions: [assign({ l2FallbackOrigin: undefined }), "closeIssuance"]
          }
        ]
      }
    },
    TrustFederationVerification: {
      description:
        "Verification of the trust federation. This state verifies the trust chain of the wallet provider with the PID provider.",
      tags: [ItwTags.Loading],
      invoke: {
        src: "verifyTrustFederation",
        input: ({ context }) => ({
          itwVersion: context.itwVersion,
          deps: context.deps
        }),
        onDone: [
          {
            // When no integrity hardware key exists or the wallet instance has no Status List entry,
            // we need to create a new integrity key tag and a new wallet instance.
            guard: or([not("hasIntegrityKeyTag"), "isLegacyWalletInstance"]),
            target: "WalletInstanceCreation"
          },
          {
            // When an integrity key tag exists but the wallet instance attestation is invalid,
            // we proceed to obtain a valid wallet instance attestation
            guard: not("hasValidWalletInstanceAttestation"),
            target: "WalletInstanceAttestationObtainment"
          },
          {
            // When reissuing, fallback to L2 or L3, if both integrity key tag and wallet instance attestation are valid,
            guard: or(["isReissuance", "isL2Fallback"]),
            target: "UserIdentification.Identification"
          },
          {
            // If both integrity key tag and wallet instance attestation are valid,
            // we can proceed to the IPZS privacy acceptance
            target: "IpzsPrivacyAcceptance"
          }
        ],
        onError: [
          {
            actions: "setFailure",
            target: "#itwEidIssuanceMachine.Failure"
          }
        ]
      },
      after: {
        5000: [
          {
            guard: or(["isReissuance", "isL2Fallback"]),
            actions: "navigateToIdentificationScreen"
          },
          {
            guard: not("isReissuance"),
            actions: "navigateToIpzsPrivacyScreen"
          }
        ]
      }
    },
    WalletInstanceCreation: {
      description:
        "This state generates the integrity hardware key and registers the wallet instance. The generated integrity hardware key is then stored and persisted to the redux store.",
      tags: [ItwTags.Loading],
      invoke: {
        src: "createWalletInstance",
        input: ({ context }) => ({
          itwVersion: context.itwVersion,
          deps: context.deps
        }),
        onDone: {
          actions: [
            assign(({ event }) => ({
              integrityKeyTag: event.output,
              // Clear any previous wallet instance attestation, as it is tied to the old key tag.
              walletInstanceAttestation: undefined
            })),
            "storeIntegrityKeyTag"
          ],
          target: "WalletInstanceAttestationObtainment"
        },
        onError: [
          {
            guard: and(["isReissuance", "isSessionExpired"]),
            actions: ["handleSessionExpired", "closeIssuance"],
            target: "#itwEidIssuanceMachine.Idle"
          },
          {
            guard: "isSessionExpired",
            actions: "handleSessionExpired",
            target: "#itwEidIssuanceMachine.TosAcceptance"
          },
          {
            actions: "setFailure",
            target: "#itwEidIssuanceMachine.Failure"
          }
        ]
      }
    },
    WalletInstanceRevocation: {
      tags: [ItwTags.Loading],
      entry: "navigateToWalletRevocationScreen",
      invoke: {
        src: "revokeWalletInstance",
        input: ({ context }) => ({
          itwVersion: context.itwVersion,
          deps: context.deps
        }),
        onDone: {
          actions: [
            "trackWalletInstanceRevocation",
            "resetWalletInstance",
            "refreshCredentialsCatalogue",
            "closeIssuance"
          ]
        },
        onError: [
          {
            guard: "isSessionExpired",
            actions: "handleSessionExpired",
            target: "#itwEidIssuanceMachine.Idle"
          },
          {
            actions: assign({
              failure: ({ event }) => ({
                type: IssuanceFailureType.WALLET_REVOCATION_ERROR,
                reason: event.error
              })
            }),
            target: "#itwEidIssuanceMachine.Failure"
          }
        ]
      }
    },
    WalletInstanceAttestationObtainment: {
      description:
        "This state obtains the wallet instance attestation and stores it in the context for later use in the issuance flow.",
      tags: [ItwTags.Loading],
      invoke: {
        src: "getWalletAttestation",
        input: ({ context }) => ({
          integrityKeyTag: context.integrityKeyTag,
          itwVersion: context.itwVersion,
          deps: context.deps
        }),
        onDone: [
          {
            guard: or(["isReissuance", "isL2Fallback"]),
            actions: [
              assign(({ event }) => ({
                walletInstanceAttestation: event.output.attestation,
                integrityKeyTag: event.output.integrityKeyTag // The WI might have been recovered with a new key tag
              })),
              "storeWalletInstanceAttestation"
            ],
            target: "UserIdentification"
          },
          {
            actions: [
              assign(({ event }) => ({
                walletInstanceAttestation: event.output.attestation,
                integrityKeyTag: event.output.integrityKeyTag // The WI might have been recovered with a new key tag
              })),
              "storeWalletInstanceAttestation"
            ],
            target: "IpzsPrivacyAcceptance"
          }
        ],
        onError: [
          {
            guard: and(["isReissuance", "isSessionExpired"]),
            actions: ["handleSessionExpired", "closeIssuance"],
            target: "#itwEidIssuanceMachine.Idle"
          },
          {
            guard: "isSessionExpired",
            actions: "handleSessionExpired",
            target: "#itwEidIssuanceMachine.TosAcceptance"
          },
          {
            guard: "isWalletValid",
            actions: "setFailure",
            target: "#itwEidIssuanceMachine.Failure"
          },
          {
            actions: ["setFailure", "cleanupIntegrityKeyTag"],
            target: "#itwEidIssuanceMachine.Failure"
          }
        ]
      }
    },
    IpzsPrivacyAcceptance: {
      description:
        "This state handles the acceptance of the IPZS privacy policy",
      entry: "navigateToIpzsPrivacyScreen",
      on: {
        "accept-ipzs-privacy": { target: "UserIdentification" },
        error: {
          actions: "setFailure",
          target: "#itwEidIssuanceMachine.Failure"
        },
        back: "#itwEidIssuanceMachine.TosAcceptance"
      }
    },
    UserIdentification: userIdentificationState,
    MrtdPoP: mrtdPoPState,
    Issuance: issuanceState,
    CredentialsUpgrade: credentialsUpgradeState,
    Success: {
      entry: [
        "refreshCredentialsCatalogue",
        enqueueActions(({ check, enqueue }) => {
          // IT-Wallet (L3) reissuance has no result screen: the user goes
          // straight back to the wallet with a success toast
          if (check(and(["isReissuance", "isL3FeaturesEnabled"]))) {
            enqueue("navigateToWallet");
          } else {
            enqueue("navigateToSuccessScreen");
          }
        }),
        "storeWalletActivationFeedbackBannerData"
      ],
      on: {
        // The ITW navigator stays mounted, so the machine must return to Idle with
        // store-derived context refreshed to accept a new `start`
        "add-new-credential": {
          target: "Idle",
          actions: ["navigateToCredentialCatalog", "onInit"]
        },
        "go-to-wallet": {
          actions: "navigateToWallet"
        },
        reset: {
          target: "Idle"
        }
      }
    },
    Failure: {
      entry: "navigateToFailureScreen",
      on: {
        close: {
          actions: ["closeIssuance"]
        },
        retry: {
          target: "UserIdentification"
        },
        reset: {
          target: "Idle"
        },
        "revoke-wallet-instance": {
          actions: "navigateToWalletRevocationScreen",
          target: "WalletInstanceRevocation"
        },
        "go-to-wallet": {
          actions: "navigateToWallet"
        }
      }
    }
  }
});

export type ItwEidIssuanceMachine = typeof itwEidIssuanceMachine;
