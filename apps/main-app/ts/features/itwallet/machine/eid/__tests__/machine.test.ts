import * as pot from "@pagopa/ts-commons/lib/pot";
import { waitFor } from "@testing-library/react-native";
import _ from "lodash";
import { createStore } from "redux";
import {
  assign,
  createActor,
  fromCallback,
  fromPromise,
  StateFrom,
  waitFor as waitForActor
} from "xstate";

import { applicationChangeState } from "../../../../../store/actions/application";
import { appReducer } from "../../../../../store/reducers";
import { idps } from "../../../../../utils/idps";
import * as itwIoWallet from "../../../common/utils/itwIoWallet";
import { ItwStoredCredentialsMocks } from "../../../common/utils/itwMocksUtils";
import {
  CredentialAccessToken,
  CredentialBundle,
  CredentialMetadata
} from "../../../common/utils/itwTypesUtils";
import { itwFetchCredentialsCatalogue } from "../../../credentialsCatalogue/store/actions";
import { CieWarningType } from "../../../identification/cie/utils/types";
import { ItwTags } from "../../tags";
import { itwCredentialUpgradeMachine } from "../../upgrade/machine";
import { testEidIssuanceDeps } from "../../utils/testDeps";
import { refreshCredentialsCatalogueAction } from "../actions";
import {
  CreateWalletInstanceActorParams,
  GetWalletAttestationActorOutput,
  GetWalletAttestationActorParams,
  InitMrtdPoPChallengeActorParams,
  ObtainEidStatusListActorInput,
  ObtainStatusListActorInput,
  ObtainStatusListActorOutput,
  RequestAccessTokenActorParams,
  RequestEidActorOutput,
  RequestEidActorParams,
  StartAuthFlowActorParams,
  StoreEidCredentialActorParams,
  ValidateMrtdPoPChallengeActorParams,
  WithItwVersion
} from "../actors";
import {
  AuthenticationContext,
  CieContext,
  Context,
  InitialContext,
  MrtdPoPContext
} from "../context";
import { IssuanceFailureType } from "../failure";
import { EidIssuanceMachineDeps } from "../input";
import { ItwEidIssuanceMachine, itwEidIssuanceMachine } from "../machine";
import { selectCanGoBackToL3Identification } from "../selectors";

type MachineSnapshot = StateFrom<ItwEidIssuanceMachine>;

const T_DEPS = testEidIssuanceDeps();

const T_INTEGRITY_KEY = "abc";
const T_WIA = "abcdefg";
const T_KA = { ka1: "ka-jwt" };
const T_ROUTE_NAME = "ITW_IDENTIFICATION_TEST_ROUTE";
const T_ACCESS_TOKEN: CredentialAccessToken = {
  access_token: "mock_access_token",
  token_type: "DPoP",
  authorization_details: [
    {
      type: "openid_credential",
      credential_configuration_id: "mock-cred",
      credential_identifiers: ["mock-cred-id"]
    }
  ]
};
const T_EID_REQUEST_OUTPUT: RequestEidActorOutput = {
  credential: {
    credential: "",
    metadata: ItwStoredCredentialsMocks.eid
  },
  keyAttestations: T_KA
};
const T_WALLET_INSTANCE_STATUS_LIST: ObtainStatusListActorOutput = {
  idx: 0,
  uri: "https://wallet-provider.example/status-list/1",
  parsedStatusList: {
    sub: "https://wallet-provider.example/status-list/1",
    iat: 1700000000,
    exp: 1700003600,
    status_list: { bits: 1, lst: "eNrbuRgAAhcBXQ" }
  }
};

/** Actions */
const onInit = jest.fn();
const navigateToTosScreen = jest.fn();
const navigateToIpzsPrivacyScreen = jest.fn();
const navigateToIdpSelectionScreen = jest.fn();
const navigateToEidPreviewScreen = jest.fn();
const navigateToSpidLoginScreen = jest.fn();
const navigateToWalletRevocationScreen = jest.fn();
const navigateToSuccessScreen = jest.fn();
const navigateToFailureScreen = jest.fn();
const navigateToWallet = jest.fn();
const navigateToCredentialCatalog = jest.fn();
const navigateToCieNfcPreparationScreen = jest.fn();
const navigateToCieCardPreparationScreen = jest.fn();
const navigateToCiePinPreparationScreen = jest.fn();
const navigateToCieCanPreparationScreen = jest.fn();
const navigateToCiePinScreen = jest.fn();
const navigateToCieAuthenticationScreen = jest.fn();
const navigateToNfcInstructionsScreen = jest.fn();
const navigateToCieIdLoginScreen = jest.fn();
const navigateToCieWarningScreen = jest.fn();
const navigateToIdentificationScreen = jest.fn();
const storeIntegrityKeyTag = jest.fn();
const cleanupIntegrityKeyTag = jest.fn();
const storeWalletInstanceAttestation = jest.fn();
const closeIssuance = jest.fn();
const handleSessionExpired = jest.fn();
const resetWalletInstance = jest.fn();
const refreshCredentialsCatalogue = jest.fn();
const storeCredentialUpgradeFailures = jest.fn();
const trackIntroScreen = jest.fn();
const trackWalletInstanceCreation = jest.fn();
const trackWalletInstanceRevocation = jest.fn();
const trackIdentificationMethodSelected = jest.fn();
const storeAuthLevel = jest.fn();
const storeL2Fallback = jest.fn();
const navigateToCieCanScreen = jest.fn();
const navigateToCieInternalAuthAndMrtdScreen = jest.fn();
const trackItwIdAuthenticationCompleted = jest.fn();
const trackItwIdVerifiedDocument = jest.fn();
const storeWalletActivationFeedbackBannerData = jest.fn();

/** Actors */
const verifyTrustFederation = jest.fn();
const createWalletInstance = jest.fn();
const getCieStatus = jest.fn();
const getWalletAttestation = jest.fn();
const requestAccessToken = jest.fn();
const requestEid = jest.fn();
const startAuthFlow = jest.fn();
const initMrtdPoPChallenge = jest.fn();
const validateMrtdPoPChallenge = jest.fn();
const obtainStatusList = jest.fn();
const obtainEidStatusList = jest.fn();
const storeEidCredentialActor = jest.fn();
const waitForSessionRefresh = jest.fn();

/** Guards */
const issuedEidMatchesAuthenticatedUser = jest.fn();
const isSessionExpired = jest.fn();
const hasValidWalletInstanceAttestation = jest.fn();
const isWalletInstanceReusable = jest.fn();
const revokeWalletInstance = jest.fn();
const isWalletValid = jest.fn();

describe("itwEidIssuanceMachine", () => {
  const mockedMachine = itwEidIssuanceMachine.provide({
    actions: {
      onInit: assign(onInit),
      navigateToTosScreen,
      navigateToIpzsPrivacyScreen,
      navigateToIdpSelectionScreen,
      navigateToEidPreviewScreen,
      navigateToSpidLoginScreen,
      navigateToWalletRevocationScreen,
      navigateToSuccessScreen,
      navigateToFailureScreen,
      navigateToWallet,
      navigateToCredentialCatalog,
      navigateToCieNfcPreparationScreen,
      navigateToCiePinPreparationScreen,
      navigateToCieCardPreparationScreen,
      navigateToCieCanPreparationScreen,
      navigateToCiePinScreen,
      navigateToCieAuthenticationScreen,
      navigateToNfcInstructionsScreen,
      navigateToCieIdLoginScreen,
      navigateToCieWarningScreen,
      navigateToIdentificationScreen,
      navigateToCieCanScreen,
      navigateToCieInternalAuthAndMrtdScreen,
      storeIntegrityKeyTag,
      cleanupIntegrityKeyTag,
      storeWalletInstanceAttestation,
      closeIssuance,
      handleSessionExpired,
      resetWalletInstance,
      refreshCredentialsCatalogue,
      storeCredentialUpgradeFailures,
      trackIntroScreen,
      trackWalletInstanceCreation,
      trackWalletInstanceRevocation,
      trackIdentificationMethodSelected,
      storeAuthLevel,
      storeL2Fallback,
      trackItwIdAuthenticationCompleted,
      trackItwIdVerifiedDocument,
      storeWalletActivationFeedbackBannerData
    },
    actors: {
      verifyTrustFederation: fromPromise<
        void,
        WithItwVersion<{ deps: EidIssuanceMachineDeps }>
      >(verifyTrustFederation),
      createWalletInstance: fromPromise<
        string,
        CreateWalletInstanceActorParams
      >(createWalletInstance),
      revokeWalletInstance: fromPromise<
        void,
        WithItwVersion<{ deps: EidIssuanceMachineDeps }>
      >(revokeWalletInstance),
      getWalletAttestation: fromPromise<
        GetWalletAttestationActorOutput,
        GetWalletAttestationActorParams
      >(getWalletAttestation),
      getCieStatus: fromPromise<CieContext>(getCieStatus),
      requestAccessToken: fromPromise<
        CredentialAccessToken,
        RequestAccessTokenActorParams
      >(requestAccessToken),
      requestEid: fromPromise<RequestEidActorOutput, RequestEidActorParams>(
        requestEid
      ),
      obtainStatusList: fromPromise<
        ObtainStatusListActorOutput,
        ObtainStatusListActorInput
      >(obtainStatusList),
      obtainEidStatusList: fromPromise<
        CredentialBundle,
        ObtainEidStatusListActorInput
      >(obtainEidStatusList),
      storeEidCredential: fromPromise<void, StoreEidCredentialActorParams>(
        storeEidCredentialActor
      ),
      startAuthFlow: fromPromise<
        AuthenticationContext,
        StartAuthFlowActorParams
      >(startAuthFlow),
      initMrtdPoPChallenge: fromPromise<
        MrtdPoPContext,
        InitMrtdPoPChallengeActorParams
      >(initMrtdPoPChallenge),
      validateMrtdPoPChallenge: fromPromise<
        string,
        ValidateMrtdPoPChallengeActorParams
      >(validateMrtdPoPChallenge),
      credentialUpgradeMachine: itwCredentialUpgradeMachine,
      waitForSessionRefresh: fromCallback(waitForSessionRefresh)
    },
    guards: {
      issuedEidMatchesAuthenticatedUser,
      isSessionExpired,
      hasValidWalletInstanceAttestation,
      isWalletInstanceReusable,
      isWalletValid
    }
  });

  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetAllMocks();
    jest.useFakeTimers();
    isWalletInstanceReusable.mockReturnValue(true);
    obtainStatusList.mockResolvedValue(undefined);
    obtainEidStatusList.mockImplementation(({ input }) =>
      Promise.resolve(input.eid)
    );
    storeEidCredentialActor.mockResolvedValue(undefined);
  });

  it("Should fail if trust federation verification fails", async () => {
    verifyTrustFederation.mockImplementation(() => Promise.reject());

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Start eID issuance */

    actor.send({ type: "start", mode: "issuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and verify trust */

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Failure");
  });

  it("Should obtain an eID (SPID) from L3 Identification with fallback", async () => {
    verifyTrustFederation.mockImplementation(() => Promise.resolve());
    createWalletInstance.mockImplementation(
      () =>
        new Promise(resolve => setTimeout(() => resolve(T_INTEGRITY_KEY), 10))
    );
    getWalletAttestation.mockImplementation(
      () =>
        new Promise(resolve =>
          setTimeout(
            () =>
              resolve({
                attestation: { jwt: T_WIA },
                integrityKeyTag: T_INTEGRITY_KEY
              }),
            10
          )
        )
    );
    startAuthFlow.mockImplementation(() => Promise.resolve({}));
    requestAccessToken.mockImplementation(() =>
      Promise.resolve(T_ACCESS_TOKEN)
    );
    requestEid.mockImplementation(
      () =>
        new Promise<RequestEidActorOutput>(resolve => {
          setTimeout(() => resolve(T_EID_REQUEST_OUTPUT), 10);
        })
    );
    issuedEidMatchesAuthenticatedUser.mockImplementation(() => true);

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Start eID issuance */

    actor.send({ type: "start", mode: "issuance", level: "l3" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and verify trust */

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    /** Wallet Instance creation and attestation obtainment */

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("WalletInstanceCreation")
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    expect(createWalletInstance).toHaveBeenCalledTimes(1);
    expect(createWalletInstance.mock.lastCall?.[0].input.isRenewal).toBe(false);

    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(1));
    await waitFor(() =>
      expect(storeIntegrityKeyTag).toHaveBeenCalledWith(
        expect.objectContaining({
          context: expect.objectContaining({ integrityKeyTag: T_INTEGRITY_KEY })
        }),
        undefined
      )
    );
    await waitFor(() =>
      expect(storeWalletInstanceAttestation).toHaveBeenCalledWith(
        expect.objectContaining({
          context: expect.objectContaining({
            walletInstanceAttestation: { jwt: T_WIA }
          })
        }),
        undefined
      )
    );
    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      walletInstanceAttestation: { jwt: T_WIA },
      integrityKeyTag: T_INTEGRITY_KEY
    });

    // Wallet instance creation and attestation obtainment success

    // Accept the mandatory IPZS privacy policy
    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("IpzsPrivacyAcceptance")
    );
    actor.send({ type: "accept-ipzs-privacy" });

    // Navigate to identification mode selection
    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        UserIdentification: "Identification"
      })
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToIdentificationScreen).toHaveBeenCalledTimes(1);

    /** Restart the flow as L2 fallback from the beginning (TOS acceptance) */

    actor.send({ type: "restart", mode: "issuance", level: "l2-fallback" });

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance")
    );
    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      mode: "issuance",
      level: "l2-fallback",
      itwVersion: "1.0.0",
      l2FallbackOrigin: { credentialType: undefined }
    });

    actor.send({ type: "accept-tos" });

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        UserIdentification: "Identification"
      })
    );

    /** Choose SPID as identification mode */

    actor.send({ type: "select-identification-mode", mode: "spid" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        Spid: "IdpSelection"
      }
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToIdpSelectionScreen).toHaveBeenCalledTimes(1);
    expect(trackIdentificationMethodSelected).toHaveBeenCalledTimes(1);

    /** Choose first IDP in list for SPID identification */

    actor.send({ type: "select-spid-idp", idp: idps[0] });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        Spid: "StartingSpidAuthFlow"
      }
    });

    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...InitialContext,
      deps: T_DEPS,
      mode: "issuance",
      level: "l2-fallback",
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      identification: {
        mode: "spid",
        level: "L2",
        idpId: idps[0].id
      }
    });

    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    await waitFor(() => expect(startAuthFlow).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        Spid: "CompletingSpidAuthFlow"
      }
    });

    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "http://test.it"
    });

    /** Obtain access token and eID */
    const intermediateSnapshot = await waitForActor(actor, s =>
      s.matches({ Issuance: "RequestingEid" })
    );

    expect(intermediateSnapshot.tags).toStrictEqual(new Set([ItwTags.Loading]));
    expect(intermediateSnapshot.context).toMatchObject({
      accessToken: T_ACCESS_TOKEN,
      authenticationContext: {
        callbackUrl: "http://test.it"
      }
    });
    expect(navigateToEidPreviewScreen).toHaveBeenCalledTimes(1);

    // EID obtained
    jest.advanceTimersByTime(10);

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        Issuance: "DisplayingPreview"
      })
    );
    expect(navigateToEidPreviewScreen).toHaveBeenCalledTimes(1);

    actor.send({ type: "add-to-wallet" });

    await waitForActor(actor, snap => snap.matches("Success"));
    expect(navigateToSuccessScreen).toHaveBeenCalledTimes(1);

    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...InitialContext,
      deps: T_DEPS,
      mode: "issuance",
      level: "l2-fallback",
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      identification: {
        mode: "spid",
        level: "L2",
        idpId: idps[0].id
      },
      authenticationContext: expect.objectContaining({
        callbackUrl: "http://test.it"
      }),
      accessToken: T_ACCESS_TOKEN,
      eid: { credential: "", metadata: ItwStoredCredentialsMocks.eid },
      keyAttestations: T_KA
    });

    /** Go to wallet */

    actor.send({ type: "go-to-wallet" });

    expect(navigateToWallet).toHaveBeenCalledTimes(1);
  });

  it("Should obtain an eID (CieID) from L2 Identification", async () => {
    /**
     * Initial part is the same as the previous test, we can start from the
     * identification
     */

    startAuthFlow.mockImplementation(() => Promise.resolve({}));
    requestAccessToken.mockImplementation(() =>
      Promise.resolve(T_ACCESS_TOKEN)
    );
    requestEid.mockImplementation(() => Promise.resolve(T_EID_REQUEST_OUTPUT));
    issuedEidMatchesAuthenticatedUser.mockImplementation(() => true);

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" },
      context: {
        level: "l2",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    /** Choose CieID as identification mode */

    actor.send({ type: "select-identification-mode", mode: "cieId" });

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        UserIdentification: {
          CieID: "StartingCieIDAuthFlow"
        }
      })
    );

    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...InitialContext,
      deps: T_DEPS,
      level: "l2",
      mode: "issuance",
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      identification: {
        mode: "cieId",
        level: "L2"
      },
      authenticationContext: expect.any(Object)
    });
    expect(navigateToCieIdLoginScreen).toHaveBeenCalledTimes(1);

    await waitFor(() => expect(startAuthFlow).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: { CieID: "CompletingCieIDAuthFlow" }
    });

    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "http://cieid.test.it"
    });

    const intermediateSnapshot = await waitForActor(actor, s =>
      s.matches({
        Issuance: "RequestingEid"
      })
    );
    expect(intermediateSnapshot.value).toEqual({ Issuance: "RequestingEid" });
    expect(intermediateSnapshot.context).toMatchObject({
      accessToken: T_ACCESS_TOKEN,
      authenticationContext: {
        callbackUrl: "http://cieid.test.it"
      }
    });
    expect(requestEid).toHaveBeenCalledTimes(1);

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        Issuance: "DisplayingPreview"
      })
    );
    expect(navigateToEidPreviewScreen).toHaveBeenCalledTimes(1);
  });

  it("Should set CieID identification level to L2 in L2 fallback mode", async () => {
    startAuthFlow.mockImplementation(() => Promise.resolve({}));

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" },
      context: {
        level: "l2-fallback",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "select-identification-mode", mode: "cieId" });

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        UserIdentification: {
          CieID: "StartingCieIDAuthFlow"
        }
      })
    );

    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      level: "l2-fallback",
      identification: {
        mode: "cieId",
        level: "L2"
      }
    });
  });

  it("Should set CieID identification level to L2 in L3 mode", async () => {
    startAuthFlow.mockImplementation(() => Promise.resolve({}));

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" },
      context: {
        level: "l3",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "select-identification-mode", mode: "cieId" });

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        UserIdentification: {
          CieID: "StartingCieIDAuthFlow"
        }
      })
    );

    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      level: "l3",
      identification: {
        mode: "cieId",
        level: "L2"
      }
    });
  });

  describe("updateCieIdIdentificationLevel", () => {
    const buildCieIdCompletingSnapshot = (level: "l2" | "l3") => {
      const initialSnapshot: MachineSnapshot = createActor(
        itwEidIssuanceMachine,
        { input: { deps: T_DEPS } }
      ).getSnapshot();

      return _.merge(undefined, initialSnapshot, {
        value: { UserIdentification: { CieID: "CompletingCieIDAuthFlow" } },
        context: {
          level,
          mode: "issuance",
          integrityKeyTag: T_INTEGRITY_KEY,
          walletInstanceAttestation: { jwt: T_WIA },
          identification: { mode: "cieId", level: "L2" },
          authenticationContext: {
            authUrl: "https://auth.test.it",
            clientId: "client",
            codeVerifier: "verifier",
            issuerConf: {},
            credentialDefinition: {},
            callbackUrl: "",
            redirectUri: "https://wallet.test.it/cb"
          }
        }
      } as MachineSnapshot);
    };

    it("Should update identification level to L3 when challenge_info is absent in L3 flow", () => {
      const actor = createActor(mockedMachine, {
        snapshot: buildCieIdCompletingSnapshot("l3"),
        input: { deps: T_DEPS }
      });
      actor.start();

      actor.send({
        type: "user-identification-completed",
        authRedirectUrl: "https://wallet.test.it/cb?code=abc&state=xyz"
      });

      expect(actor.getSnapshot().context.identification).toMatchObject({
        mode: "cieId",
        level: "L3"
      });
      expect(trackItwIdAuthenticationCompleted).toHaveBeenCalledTimes(1);
    });

    it("Should keep identification level at L2 when challenge_info is present in L3 flow", () => {
      const actor = createActor(mockedMachine, {
        snapshot: buildCieIdCompletingSnapshot("l3"),
        input: { deps: T_DEPS }
      });
      actor.start();

      actor.send({
        type: "user-identification-completed",
        authRedirectUrl:
          "https://wallet.test.it/cb?code=abc&challenge_info=mock_challenge"
      });

      expect(actor.getSnapshot().context.identification).toMatchObject({
        mode: "cieId",
        level: "L2"
      });
      expect(trackItwIdAuthenticationCompleted).toHaveBeenCalledTimes(1);
    });

    it("Should keep identification level at L2 in L2 flow regardless of challenge_info", () => {
      const actor = createActor(mockedMachine, {
        snapshot: buildCieIdCompletingSnapshot("l2"),
        input: { deps: T_DEPS }
      });
      actor.start();

      actor.send({
        type: "user-identification-completed",
        authRedirectUrl: "https://wallet.test.it/cb?code=abc&state=xyz"
      });

      expect(actor.getSnapshot().context.identification).toMatchObject({
        mode: "cieId",
        level: "L2"
      });
    });
  });

  it("Should obtain an eID (Cie+PIN)", async () => {
    /**
     * Initial part is the same as the previous test, we can start from the
     * identification
     */

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" },
      context: {
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        cieContext: {
          isNFCEnabled: true,
          isCIEAuthenticationSupported: true
        }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    /** Choose Cie+PIN as identification mode */

    actor.send({ type: "select-identification-mode", mode: "ciePin" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "PreparationPin"
      }
    });

    actor.send({ type: "next" });

    actor.send({ type: "next" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "InsertingCardPin"
      }
    });

    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...InitialContext,
      deps: T_DEPS,
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      identification: undefined,
      cieContext: {
        isNFCEnabled: true,
        isCIEAuthenticationSupported: true
      }
    });
    expect(navigateToCiePinScreen).toHaveBeenCalledTimes(1);

    /** Enter pin */

    startAuthFlow.mockImplementation(() => Promise.resolve({}));

    actor.send({
      type: "cie-pin-entered",
      pin: "12345678"
    });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "PreparationCie"
      }
    });
    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...InitialContext,
      deps: T_DEPS,
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      identification: {
        mode: "ciePin",
        level: "L3",
        pin: "12345678"
      },
      cieContext: {
        isNFCEnabled: true,
        isCIEAuthenticationSupported: true
      }
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    // Need to trigger "next" to move from PreparationCie to StartingCieAuthFlow
    actor.send({ type: "next" });

    await waitFor(() => expect(startAuthFlow).toHaveBeenCalledTimes(1));

    // Auth flow started

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "ReadingCieCard"
      }
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Cie reading complete */
    requestAccessToken.mockImplementation(() =>
      Promise.resolve(T_ACCESS_TOKEN)
    );
    requestEid.mockImplementation(() => Promise.resolve(T_EID_REQUEST_OUTPUT));
    issuedEidMatchesAuthenticatedUser.mockImplementation(() => true);

    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "http://test.it"
    });

    const intermediateSnapshot = await waitForActor(actor, s =>
      s.matches({
        Issuance: "RequestingEid"
      })
    );
    expect(intermediateSnapshot.value).toEqual({ Issuance: "RequestingEid" });
    expect(intermediateSnapshot.tags).toStrictEqual(new Set([ItwTags.Loading]));
    expect(intermediateSnapshot.context).toMatchObject({
      accessToken: T_ACCESS_TOKEN,
      authenticationContext: {
        callbackUrl: "http://test.it"
      }
    });
    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        Issuance: "DisplayingPreview"
      })
    );
    expect(navigateToEidPreviewScreen).toHaveBeenCalledTimes(1);
    expect(trackItwIdAuthenticationCompleted).not.toHaveBeenCalled();
  });

  it("Should display NFC instructions (Cie+PIN)", async () => {
    /**
     * Initial part is the same as the previous test, we can start from the
     * identification
     */

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: {
        UserIdentification: {
          CiePin: "PreparationPin"
        }
      },
      context: {
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        cieContext: {
          isNFCEnabled: false,
          isCIEAuthenticationSupported: true
        }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    /** Enter pin with NFC disabled */

    actor.send({
      type: "next"
    });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "RequestingNfcActivation"
      }
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...InitialContext,
      deps: T_DEPS,
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      identification: undefined,
      cieContext: {
        isNFCEnabled: false,
        isCIEAuthenticationSupported: true
      }
    });
    expect(navigateToNfcInstructionsScreen).toHaveBeenCalledTimes(1);

    /** Enable NFC */

    actor.send({
      type: "nfc-enabled"
    });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "InsertingCardPin"
      }
    });
    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...InitialContext,
      deps: T_DEPS,
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      identification: undefined,
      cieContext: {
        isNFCEnabled: true,
        isCIEAuthenticationSupported: true
      }
    });

    /** Last part is the same as the previous test */
  });

  it("Should skip Wallet Instance creation", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      context: {
        integrityKeyTag: T_INTEGRITY_KEY
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    /** Start eID issuance */

    actor.send({ type: "start", mode: "issuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and request WIA */

    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    createWalletInstance.mockImplementation(
      () =>
        new Promise(resolve => setTimeout(() => resolve(T_INTEGRITY_KEY), 10))
    );
    getWalletAttestation.mockImplementation(
      () =>
        new Promise(resolve =>
          setTimeout(
            () =>
              resolve({
                attestation: { jwt: T_WIA },
                integrityKeyTag: T_INTEGRITY_KEY
              }),
            10
          )
        )
    );

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual(
        "WalletInstanceAttestationObtainment"
      )
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    expect(createWalletInstance).toHaveBeenCalledTimes(0);
    expect(getWalletAttestation).toHaveBeenCalledTimes(1);
  });

  it("Should skip Wallet Instance Attestation obtainment", async () => {
    hasValidWalletInstanceAttestation.mockImplementation(() => true);

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      context: {
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    /** Start eID issuance */

    actor.send({ type: "start", mode: "issuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and request WIA */

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    verifyTrustFederation.mockImplementation(() => Promise.resolve());
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("IpzsPrivacyAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([]));
    expect(createWalletInstance).toHaveBeenCalledTimes(0);
    expect(getWalletAttestation).toHaveBeenCalledTimes(0);

    // Accept privacy and ToS from IPZS privacy screen
    actor.send({ type: "accept-ipzs-privacy" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: "Identification"
    });
  });

  it("Should require IPZS privacy acceptance in the L3 flow", async () => {
    hasValidWalletInstanceAttestation.mockImplementation(() => true);
    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      context: {
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "start", mode: "issuance", level: "l3" });
    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("IpzsPrivacyAcceptance");
    expect(navigateToIpzsPrivacyScreen).toHaveBeenCalledTimes(1);

    actor.send({ type: "accept-ipzs-privacy" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: "Identification"
    });
  });

  it("Should allow the user to add a new credential once eID issuance is complete", () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: "Success"
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "add-new-credential" });

    expect(navigateToCredentialCatalog).toHaveBeenCalledTimes(1);
    expect(onInit).toHaveBeenCalledTimes(1);
    expect(actor.getSnapshot().value).toStrictEqual("Idle");

    actor.send({ type: "start", mode: "issuance", level: "l3" });
    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    // entry does not re-fire when resuming from a snapshot, so storeWalletActivationFeedbackBannerData
    // is never called in this path (it only fires on entry when credentialType is set)
    expect(storeWalletActivationFeedbackBannerData).not.toHaveBeenCalled();
  });

  test.each([
    {
      name: "credential-triggered issuance",
      upgrade: false,
      credentialType: "mDL"
    },
    { name: "credential upgrade", upgrade: true, credentialType: "mDL" },
    { name: "standalone activation", upgrade: false, credentialType: undefined }
  ])(
    "refreshes the catalogue without blocking success after $name",
    async ({ upgrade, credentialType }) => {
      const store = createStore(appReducer);
      store.dispatch(applicationChangeState("active"));
      const deps = testEidIssuanceDeps({ store });
      const machine = mockedMachine.provide({
        actions: {
          refreshCredentialsCatalogue: refreshCredentialsCatalogueAction
        },
        actors: {
          credentialUpgradeMachine: itwCredentialUpgradeMachine.provide({
            actors: {
              loadContext: fromPromise(async () => ({
                integrityKeyTag: T_INTEGRITY_KEY,
                pid: T_EID_REQUEST_OUTPUT.credential,
                walletInstanceAttestation: { jwt: T_WIA }
              }))
            },
            guards: { hasMoreCredentials: () => false }
          })
        }
      });
      const actor = createActor(machine, {
        input: { deps },
        snapshot: machine.resolveState({
          value: { Issuance: "DisplayingPreview" },
          context: {
            ...InitialContext,
            deps,
            mode: upgrade ? "upgrade" : "issuance",
            level: "l2-fallback",
            credentialType,
            credentialsToUpgrade: upgrade
              ? [ItwStoredCredentialsMocks.mdl]
              : [],
            eid: T_EID_REQUEST_OUTPUT.credential
          }
        })
      });
      const dispatch = jest.spyOn(store, "dispatch");
      actor.start();
      actor.send({ type: "add-to-wallet" });
      await waitForActor(actor, snapshot => snapshot.matches("Success"));
      expect(actor.getSnapshot().hasTag(ItwTags.Loading)).toBe(false);
      expect(dispatch).toHaveBeenCalledTimes(1);
      expect(dispatch).toHaveBeenCalledWith(
        itwFetchCredentialsCatalogue.request()
      );
      expect(
        pot.isLoading(
          store.getState().features.itWallet.credentialsCatalogue.catalogue
        )
      ).toBe(true);
      expect(navigateToSuccessScreen).toHaveBeenCalled();
      actor.stop();
    }
  );

  // SIW-4909: IT-Wallet (L3) reissuance has no result screen
  test.each([
    {
      name: "goes back to the wallet after an IT-Wallet (L3) reissuance",
      level: "l3" as const,
      expectWallet: true
    },
    {
      name: "shows the result screen after a Documenti su IO (L2) reissuance",
      level: "l2" as const,
      expectWallet: false
    }
  ])("$name", async ({ level, expectWallet }) => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { Issuance: "DisplayingPreview" },
      context: {
        mode: "reissuance",
        level,
        eid: T_EID_REQUEST_OUTPUT.credential
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();
    actor.send({ type: "add-to-wallet" });

    await waitForActor(actor, snap => snap.matches("Success"));

    expect(navigateToWallet).toHaveBeenCalledTimes(expectWallet ? 1 : 0);
    expect(navigateToSuccessScreen).toHaveBeenCalledTimes(expectWallet ? 0 : 1);
    actor.stop();
  });

  it("Should store banner data on entering Success when EID activation was triggered by a credential request", async () => {
    storeEidCredentialActor.mockResolvedValue(undefined);

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { Issuance: "DisplayingPreview" },
      context: {
        mode: "issuance",
        level: "l2",
        credentialType: "MDL",
        eid: { credential: "", metadata: ItwStoredCredentialsMocks.eid },
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "add-to-wallet" });

    await waitForActor(actor, snap => snap.matches("Success"));

    // entry fires on genuine transition into Success → storeWalletActivationFeedbackBannerData called
    expect(storeWalletActivationFeedbackBannerData).toHaveBeenCalledTimes(1);
    expect(storeL2Fallback).toHaveBeenCalledTimes(1);
    // add-new-credential is not sent in this flow
    expect(navigateToCredentialCatalog).not.toHaveBeenCalled();
  });

  it("does not record fallback activation when eID storage fails", async () => {
    storeEidCredentialActor.mockRejectedValue(new Error("Storage unavailable"));
    const initialSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { Issuance: "DisplayingPreview" },
      context: {
        mode: "issuance",
        level: "l2-fallback",
        eid: { credential: "", metadata: ItwStoredCredentialsMocks.eid }
      }
    } as MachineSnapshot);
    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();
    actor.send({ type: "add-to-wallet" });
    await waitForActor(actor, snap => snap.matches("Failure"));

    expect(storeL2Fallback).not.toHaveBeenCalled();
    actor.stop();
  });

  it("Should return to TOS acceptance if session expires when creating a Wallet Instance", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Start eID issuance */

    actor.send({ type: "start", mode: "issuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS,
      mode: "issuance",
      level: "l2"
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and request WIA */

    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    createWalletInstance.mockImplementation(
      () => new Promise((__, reject) => setTimeout(() => reject({}), 10))
    );

    isSessionExpired.mockImplementation(() => true);

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("WalletInstanceCreation")
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    await waitFor(() => expect(handleSessionExpired).toHaveBeenCalled());
    await waitFor(() => expect(createWalletInstance).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(0));

    // Wallet instance creation failed

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance")
    );
  });

  it("Should return to TOS acceptance if session expires when obtaining a Wallet Instance Attestation", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Start eID issuance */

    actor.send({ type: "start", mode: "issuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and request WIA */

    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    createWalletInstance.mockImplementation(
      () =>
        new Promise(resolve => setTimeout(() => resolve(T_INTEGRITY_KEY), 10))
    );
    getWalletAttestation.mockImplementation(
      () => new Promise((__, reject) => setTimeout(() => reject({}), 10))
    );
    isSessionExpired.mockImplementation(() => true);

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("WalletInstanceCreation")
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(createWalletInstance).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(1));

    // Wallet instance creation failed

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance")
    );
  });

  it("Should fail when creating Wallet Instance", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Start eID issuance */

    actor.send({ type: "start", mode: "issuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and request WIA */
    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    createWalletInstance.mockImplementation(
      () => new Promise((__, reject) => setTimeout(() => reject({}), 10))
    );
    isSessionExpired.mockImplementation(() => false);

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("WalletInstanceCreation")
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(createWalletInstance).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(0));

    // Wallet instance creation failed

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("Failure")
    );
  });

  it("Should fail when obtaining Wallet Instance Attestation", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Start eID issuance */

    actor.send({ type: "start", mode: "issuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and request WIA */
    verifyTrustFederation.mockImplementation(() => Promise.resolve());
    createWalletInstance.mockImplementation(
      () =>
        new Promise(resolve => setTimeout(() => resolve(T_INTEGRITY_KEY), 10))
    );

    getWalletAttestation.mockImplementation(
      () => new Promise((__, reject) => setTimeout(() => reject({}), 10))
    );

    isSessionExpired.mockImplementation(() => false);

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("WalletInstanceCreation")
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(createWalletInstance).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(1));

    // Wallet instance creation failed

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("Failure")
    );
  });

  it("Should fail when requesting eID (user identification or eID request failed)", async () => {
    startAuthFlow.mockImplementation(() => Promise.resolve({}));
    requestEid.mockImplementation(() => Promise.reject({}));

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    // Select identification mode
    actor.send({ type: "select-identification-mode", mode: "cieId" });

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        UserIdentification: {
          CieID: "StartingCieIDAuthFlow"
        }
      })
    );
    expect(navigateToCieIdLoginScreen).toHaveBeenCalledTimes(1);

    // Start the issuance flow

    await waitFor(() => expect(startAuthFlow).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: { CieID: "CompletingCieIDAuthFlow" }
    });

    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "http://cieid.test.it"
    });

    await waitForActor(actor, s =>
      s.matches({
        Issuance: "RequestingEid"
      })
    );

    expect(requestEid).toHaveBeenCalledTimes(1);

    expect(actor.getSnapshot().value).toStrictEqual("Failure");
  });

  it("Should fail with a not matching identity when the issued eID does not match the authenticated user", async () => {
    startAuthFlow.mockImplementation(() => Promise.resolve({}));
    requestAccessToken.mockImplementation(() =>
      Promise.resolve(T_ACCESS_TOKEN)
    );
    requestEid.mockImplementation(() =>
      Promise.resolve({
        credential: {
          credential: "",
          metadata: ItwStoredCredentialsMocks.eid
        },
        keyAttestations: T_KA
      })
    );
    issuedEidMatchesAuthenticatedUser.mockImplementation(() => false);

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: { CiePin: "PreparationCie" } },
      context: {
        level: "l3",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        identification: {
          mode: "ciePin",
          level: "L3",
          pin: "12345678"
        }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "next" });

    await waitFor(() => expect(startAuthFlow).toHaveBeenCalledTimes(1));

    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "http://test.it"
    });

    await waitForActor(actor, s => s.matches("Failure"));

    expect(navigateToEidPreviewScreen).toHaveBeenCalledTimes(1);
    expect(navigateToFailureScreen).toHaveBeenCalledTimes(1);
    expect(actor.getSnapshot().context.failure).toStrictEqual({
      type: IssuanceFailureType.NOT_MATCHING_IDENTITY,
      reason: "IT Wallet identity does not match IO identity"
    });
  });

  it("Should obtain and store KA status lists before checking the issued eID", async () => {
    requestEid.mockResolvedValue(T_EID_REQUEST_OUTPUT);
    obtainStatusList.mockResolvedValue(T_WALLET_INSTANCE_STATUS_LIST);
    issuedEidMatchesAuthenticatedUser.mockReturnValue(true);

    const initialSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { Issuance: "WaitingForSessionRefresh" },
      context: {
        itwVersion: "1.4.6",
        keyAttestations: T_KA
      }
    });

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();
    actor.send({ type: "session-refresh-complete" });

    const finalSnapshot = await waitForActor(actor, state =>
      state.matches({ Issuance: "DisplayingPreview" })
    );

    expect(obtainStatusList).toHaveBeenCalledWith(
      expect.objectContaining({
        input: {
          deps: T_DEPS,
          itwVersion: "1.4.6",
          keyAttestations: T_KA
        }
      })
    );
    expect(finalSnapshot.context.walletInstanceStatusList).toEqual(
      T_WALLET_INSTANCE_STATUS_LIST
    );
  });

  it("Should fail when obtaining KA status lists fails", async () => {
    const error = new Error("KA status list verification failed");
    requestEid.mockResolvedValue(T_EID_REQUEST_OUTPUT);
    obtainStatusList.mockRejectedValue(error);

    const initialSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { Issuance: "WaitingForSessionRefresh" }
    });

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();
    actor.send({ type: "session-refresh-complete" });

    await waitForActor(actor, state => state.matches("Failure"));

    expect(actor.getSnapshot().context.failure).toStrictEqual({
      type: IssuanceFailureType.UNEXPECTED,
      reason: error
    });
  });

  it("Should attach the eID status list before checking the issued eID", async () => {
    const eidWithStatusList: CredentialBundle = {
      ...T_EID_REQUEST_OUTPUT.credential,
      metadata: {
        ...T_EID_REQUEST_OUTPUT.credential.metadata,
        validity: {
          type: "status_list",
          status: "valid",
          rawStatus: "0x00",
          statusList: {
            uri: "https://pid-provider.example/status-list",
            idx: 1
          }
        }
      }
    };
    requestEid.mockResolvedValue(T_EID_REQUEST_OUTPUT);
    obtainEidStatusList.mockResolvedValue(eidWithStatusList);
    issuedEidMatchesAuthenticatedUser.mockReturnValue(true);

    const initialSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { Issuance: "WaitingForSessionRefresh" },
      context: { itwVersion: "1.4.6" }
    });

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();
    actor.send({ type: "session-refresh-complete" });

    const finalSnapshot = await waitForActor(actor, state =>
      state.matches({ Issuance: "DisplayingPreview" })
    );

    expect(obtainEidStatusList).toHaveBeenCalledWith(
      expect.objectContaining({
        input: {
          itwVersion: "1.4.6",
          eid: T_EID_REQUEST_OUTPUT.credential
        }
      })
    );
    expect(finalSnapshot.context.eid).toEqual(eidWithStatusList);
  });

  it("Should fail when obtaining the eID status list fails", async () => {
    const error = new Error("eID status is not valid");
    requestEid.mockResolvedValue(T_EID_REQUEST_OUTPUT);
    obtainEidStatusList.mockRejectedValue(error);

    const initialSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { Issuance: "WaitingForSessionRefresh" }
    });

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();
    actor.send({ type: "session-refresh-complete" });

    await waitForActor(actor, state => state.matches("Failure"));

    expect(issuedEidMatchesAuthenticatedUser).not.toHaveBeenCalled();
    expect(actor.getSnapshot().context.failure).toStrictEqual({
      type: IssuanceFailureType.UNEXPECTED,
      reason: error
    });
  });

  it("Should navigate to the eID preview loading screen when issuance starts", async () => {
    requestAccessToken.mockImplementation(() =>
      Promise.resolve(T_ACCESS_TOKEN)
    );
    requestEid.mockImplementation(
      () =>
        new Promise<RequestEidActorOutput>(resolve => {
          setTimeout(() => resolve(T_EID_REQUEST_OUTPUT), 5000);
        })
    );
    issuedEidMatchesAuthenticatedUser.mockImplementation(() => true);

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: { CiePin: "ReadingCieCard" } },
      context: {
        level: "l3",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        identification: {
          level: "L3",
          mode: "ciePin",
          pin: "12345678"
        },
        authenticationContext: {}
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "http://test.it"
    });

    const requestingEidSnapshot = await waitForActor(actor, s =>
      s.matches({ Issuance: "RequestingEid" })
    );

    expect(requestingEidSnapshot.tags).toStrictEqual(
      new Set([ItwTags.Loading])
    );
    expect(navigateToEidPreviewScreen).toHaveBeenCalledTimes(1);
    expect(actor.getSnapshot().value).toStrictEqual({
      Issuance: "RequestingEid"
    });
  });

  it("Should handle 401 when creating wallet instance", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Start eID issuance */

    actor.send({ type: "start", mode: "issuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and request WIA */

    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    createWalletInstance.mockImplementation(
      () => new Promise((__, reject) => setTimeout(() => reject({}), 10))
    );
    isSessionExpired.mockImplementation(() => true);

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("WalletInstanceCreation")
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(createWalletInstance).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(0));
    await waitFor(() => expect(handleSessionExpired).toHaveBeenCalledTimes(1));

    // Wallet instance creation failed

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
  });

  it("Should handle 401 when revoking wallet instance", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: "Failure"
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    expect(actor.getSnapshot().value).toStrictEqual("Failure");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    // Revoke Wallet Instance

    revokeWalletInstance.mockImplementation(() => Promise.reject({}));
    isSessionExpired.mockImplementation(() => true);

    actor.send({ type: "revoke-wallet-instance" });

    expect(actor.getSnapshot().value).toStrictEqual("WalletInstanceRevocation");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(revokeWalletInstance).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(handleSessionExpired).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
  });

  it("Should obtain an eID (SPID), reissuing mode with no credentials reissuing", async () => {
    // The wallet instance and attestation already exist
    const initialContext = {
      ...InitialContext,
      deps: T_DEPS,
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA }
    };

    const baseSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();

    const snapshot: MachineSnapshot = {
      ...baseSnapshot,
      context: initialContext
    };

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });

    actor.start();

    hasValidWalletInstanceAttestation.mockImplementation(() => true);
    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual(initialContext);
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    actor.send({ type: "start", mode: "reissuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    const intermediateState1 = await waitForActor(actor, snapshot1 =>
      snapshot1.matches({
        UserIdentification: "Identification"
      })
    );
    expect(intermediateState1.value).toStrictEqual({
      UserIdentification: "Identification"
    });

    expect(verifyTrustFederation).toHaveBeenCalledTimes(1);

    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...initialContext,
      mode: "reissuance",
      level: "l2"
    });

    expect(navigateToIdentificationScreen).toHaveBeenCalledTimes(1);

    /** Choose SPID as identification mode */

    actor.send({ type: "select-identification-mode", mode: "spid" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        Spid: "IdpSelection"
      }
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToIdpSelectionScreen).toHaveBeenCalledTimes(1);

    /** Choose first IDP in list for SPID identification */

    startAuthFlow.mockImplementation(() => Promise.resolve({}));

    requestAccessToken.mockImplementation(() =>
      Promise.resolve(T_ACCESS_TOKEN)
    );
    requestEid.mockImplementation(() =>
      Promise.resolve({
        credential: {
          credential: "",
          metadata: ItwStoredCredentialsMocks.eid
        },
        keyAttestations: T_KA
      })
    );

    issuedEidMatchesAuthenticatedUser.mockImplementation(() => true);

    actor.send({ type: "select-spid-idp", idp: idps[0] });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        Spid: "StartingSpidAuthFlow"
      }
    });

    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...initialContext,
      mode: "reissuance",
      level: "l2",
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      identification: {
        mode: "spid",
        level: "L2",
        idpId: idps[0].id
      }
    });

    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    await waitFor(() => expect(startAuthFlow).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        Spid: "CompletingSpidAuthFlow"
      }
    });

    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "http://test.it"
    });

    const intermediateSnapshot = await waitForActor(actor, s =>
      s.matches({
        Issuance: "RequestingEid"
      })
    );

    expect(intermediateSnapshot.value).toEqual({ Issuance: "RequestingEid" });
    expect(intermediateSnapshot.tags).toStrictEqual(new Set([ItwTags.Loading]));
    expect(intermediateSnapshot.context).toMatchObject({
      accessToken: T_ACCESS_TOKEN,
      authenticationContext: {
        callbackUrl: "http://test.it"
      }
    });
    // EID obtained

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        Issuance: "DisplayingPreview"
      })
    );
    expect(navigateToEidPreviewScreen).toHaveBeenCalledTimes(1);

    actor.send({ type: "add-to-wallet" });

    await waitForActor(actor, snap => snap.matches("Success"));

    actor.send({ type: "go-to-wallet" });

    expect(navigateToWallet).toHaveBeenCalledTimes(1);

    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...initialContext,
      mode: "reissuance",
      level: "l2",
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      identification: {
        mode: "spid",
        level: "L2",
        idpId: idps[0].id
      },
      authenticationContext: expect.objectContaining({
        callbackUrl: "http://test.it"
      }),
      accessToken: T_ACCESS_TOKEN,
      eid: { credential: "", metadata: ItwStoredCredentialsMocks.eid },
      keyAttestations: T_KA
    });
  });

  it("Should go back to Idle state if mode is 'reissuing'", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" },
      context: {
        mode: "reissuance"
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "back" });

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
  });

  it("Should go back to IpzsPrivacyAcceptance state if mode is 'issuing'", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "back" });

    expect(actor.getSnapshot().value).toStrictEqual("IpzsPrivacyAcceptance");
  });

  describe("L2 fallback from L3 identification", () => {
    const T_L3_CREDENTIAL_TYPE = "education_degree";
    const T_L2_CREDENTIAL_TYPE = "mDL";

    const createL3IdentificationActor = () => {
      const initialSnapshot: MachineSnapshot = createActor(
        itwEidIssuanceMachine,
        { input: { deps: T_DEPS } }
      ).getSnapshot();

      const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
        value: { UserIdentification: "Identification" },
        context: {
          mode: "issuance",
          level: "l3",
          itwVersion: "1.4.6",
          credentialType: T_L3_CREDENTIAL_TYPE
        }
      } as MachineSnapshot);

      const actor = createActor(mockedMachine, {
        snapshot,
        input: { deps: T_DEPS }
      });
      actor.start();
      return actor;
    };

    it("Should keep the L3 origin when restarting as L2 fallback from the L3 identification", () => {
      const actor = createL3IdentificationActor();

      actor.send({
        type: "restart",
        mode: "issuance",
        level: "l2-fallback",
        credentialType: T_L2_CREDENTIAL_TYPE
      });

      expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
      expect(navigateToTosScreen).toHaveBeenCalledTimes(1);
      expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
        mode: "issuance",
        level: "l2-fallback",
        itwVersion: "1.0.0",
        credentialType: T_L2_CREDENTIAL_TYPE,
        l2FallbackOrigin: { credentialType: T_L3_CREDENTIAL_TYPE }
      });
      expect(selectCanGoBackToL3Identification(actor.getSnapshot())).toBe(true);
    });

    it("Should restore the L3 identification when closing the L2 fallback ToS reached from the L3 identification", () => {
      const actor = createL3IdentificationActor();

      actor.send({
        type: "restart",
        mode: "issuance",
        level: "l2-fallback",
        credentialType: T_L2_CREDENTIAL_TYPE
      });
      navigateToIdentificationScreen.mockClear();
      actor.send({ type: "close" });

      expect(actor.getSnapshot().value).toStrictEqual({
        UserIdentification: "Identification"
      });
      expect(navigateToIdentificationScreen).toHaveBeenCalled();
      expect(closeIssuance).not.toHaveBeenCalled();
      expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
        mode: "issuance",
        level: "l3",
        itwVersion: "1.4.6",
        credentialType: T_L3_CREDENTIAL_TYPE,
        l2FallbackOrigin: undefined
      });
    });

    it("Should ignore the generic back event in the L2 fallback ToS", () => {
      const actor = createL3IdentificationActor();

      actor.send({ type: "restart", mode: "issuance", level: "l2-fallback" });
      // Sent by the navigator when the L3 screens are removed from the stack
      actor.send({ type: "back" });

      expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
      expect(actor.getSnapshot().context.level).toBe("l2-fallback");
    });

    it("Should not go back to the L3 identification once the L2 fallback ToS are accepted", () => {
      verifyTrustFederation.mockImplementation(() => new Promise(_.noop));
      const actor = createL3IdentificationActor();

      actor.send({ type: "restart", mode: "issuance", level: "l2-fallback" });
      actor.send({ type: "accept-tos" });

      expect(actor.getSnapshot().context.l2FallbackOrigin).toBeUndefined();
      expect(selectCanGoBackToL3Identification(actor.getSnapshot())).toBe(
        false
      );
    });

    it("Should not go back to the L3 identification when the L2 fallback started from scratch", () => {
      const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
      actor.start();

      actor.send({ type: "start", mode: "issuance", level: "l2-fallback" });

      expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
      expect(selectCanGoBackToL3Identification(actor.getSnapshot())).toBe(
        false
      );
    });

    it("Should close the issuance when the L2 fallback ToS started from scratch are closed", () => {
      const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
      actor.start();

      actor.send({ type: "start", mode: "issuance", level: "l2-fallback" });
      actor.send({ type: "close" });

      expect(actor.getSnapshot().value).toStrictEqual("Idle");
      expect(closeIssuance).toHaveBeenCalledTimes(1);
    });
  });

  it("should cleanup integrity key tag and fail when obtaining Wallet Instance Attestation fails", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Start eID issuance */
    actor.send({ type: "start", mode: "issuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);

    /** Accept TOS and request WIA */

    verifyTrustFederation.mockImplementation(() => Promise.resolve());
    createWalletInstance.mockImplementation(
      () =>
        new Promise(resolve => setTimeout(() => resolve(T_INTEGRITY_KEY), 10))
    );
    getWalletAttestation.mockImplementation(
      () => new Promise((__, reject) => setTimeout(() => reject({}), 10))
    );
    isSessionExpired.mockImplementation(() => false); // Session not expired
    isWalletValid.mockImplementation(() => false);

    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("WalletInstanceCreation")
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    await waitFor(() => expect(createWalletInstance).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(1));

    // Wallet Instance Attestation failure triggers cleanupIntegrityKeyTag
    await waitFor(() =>
      expect(cleanupIntegrityKeyTag).toHaveBeenCalledTimes(1)
    );

    // Check that the machine transitions to Failure state
    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("Failure")
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
  });

  it("should NOT cleanup integrity key tag when wallet is valid and attestation fails", async () => {
    const initialContext = {
      ...InitialContext,
      deps: T_DEPS,
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      eid: { credential: "", metadata: ItwStoredCredentialsMocks.eid },
      credentialsToUpgrade: [
        ItwStoredCredentialsMocks.mdl
      ] as ReadonlyArray<CredentialMetadata>
    };

    const baseSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();

    const snapshot: MachineSnapshot = {
      ...baseSnapshot,
      context: initialContext
    };

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });

    actor.start();

    hasValidWalletInstanceAttestation.mockImplementation(() => false);
    verifyTrustFederation.mockImplementation(() => Promise.resolve());
    getWalletAttestation.mockImplementation(
      () => new Promise((__, reject) => setTimeout(() => reject({}), 10))
    );
    isSessionExpired.mockImplementation(() => false); // Session not expired
    isWalletValid.mockImplementation(() => true);

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual(initialContext);
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    actor.send({ type: "start", mode: "reissuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );

    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("Failure")
    );

    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(cleanupIntegrityKeyTag).not.toHaveBeenCalled();
  });

  it("Should go to Wallet Instance Creation and then IpzsPrivacyAcceptance if there is no integrity key tag but a valid WIA exists", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: "TosAcceptance",
      context: {
        integrityKeyTag: undefined,
        walletInstanceAttestation: { jwt: T_WIA }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });

    verifyTrustFederation.mockImplementation(() => Promise.resolve());
    createWalletInstance.mockImplementation(
      () =>
        new Promise(resolve => setTimeout(() => resolve(T_INTEGRITY_KEY), 10))
    );
    getWalletAttestation.mockImplementation(
      () =>
        new Promise(resolve =>
          setTimeout(
            () =>
              resolve({
                attestation: { jwt: T_WIA },
                integrityKeyTag: T_INTEGRITY_KEY
              }),
            10
          )
        )
    );

    hasValidWalletInstanceAttestation.mockImplementation(() => true);

    actor.start();
    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => {
      expect(verifyTrustFederation).toHaveBeenCalledTimes(1);
    });
    await waitFor(() =>
      expect(actor.getSnapshot().value).not.toStrictEqual(
        "TrustFederationVerification"
      )
    );

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("WalletInstanceCreation")
    );

    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    expect(createWalletInstance).toHaveBeenCalledTimes(1);
    expect(createWalletInstance.mock.lastCall?.[0].input.isRenewal).toBe(false);

    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      walletInstanceAttestation: { jwt: T_WIA },
      integrityKeyTag: T_INTEGRITY_KEY
    });

    // Wallet instance creation and attestation obtainment success

    // Navigate to ipzs privacy screen
    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("IpzsPrivacyAcceptance")
    );
  });

  it("Should navigate to CieWarning screen when 'go-to-cie-warning' event is received", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshotInModeSelection: MachineSnapshot = _.merge(
      undefined,
      initialSnapshot,
      {
        value: { UserIdentification: "Identification" },
        context: {
          ...InitialContext,
          deps: T_DEPS,
          integrityKeyTag: T_INTEGRITY_KEY,
          walletInstanceAttestation: { jwt: T_WIA }
        }
      } as MachineSnapshot
    );

    const actor = createActor(mockedMachine, {
      snapshot: snapshotInModeSelection,
      input: { deps: T_DEPS }
    });

    actor.start();

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: "Identification"
    });

    const testWarningType: CieWarningType = "card";

    actor.send({
      type: "go-to-cie-warning",
      warning: testWarningType,
      routeName: T_ROUTE_NAME
    });

    await waitFor(() => {
      expect(actor.getSnapshot().value).toStrictEqual({
        UserIdentification: {
          CiePin: {
            CieWarning: "Identification"
          }
        }
      });
    });

    expect(navigateToCieWarningScreen).toHaveBeenCalledTimes(1);
  });

  it("Should navigate to InsertingCardPin through the preparation screens if L3 is enabled", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" },
      context: {
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        level: "l3",
        cieContext: {
          isNFCEnabled: true,
          isCIEAuthenticationSupported: true
        }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "select-identification-mode", mode: "ciePin" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "PreparationPin"
      }
    });

    expect(navigateToCiePinPreparationScreen).toHaveBeenCalledTimes(1);

    actor.send({ type: "next" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "InsertingCardPin"
      }
    });

    expect(navigateToCiePinScreen).toHaveBeenCalledTimes(1);

    actor.send({ type: "next" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "InsertingCardPin"
      }
    });

    expect(navigateToCiePinScreen).toHaveBeenCalledTimes(1);
  });

  it("Should not track identification method selection when switching from CiePin to Spid", () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: {
        UserIdentification: {
          CiePin: "PreparationPin"
        }
      },
      context: {
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        level: "l3"
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "select-identification-mode", mode: "spid" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        Spid: "IdpSelection"
      }
    });
    expect(trackIdentificationMethodSelected).not.toHaveBeenCalled();
  });

  it("Should track identification method selection and set CieID to L2 when switching from CiePin", () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: {
        UserIdentification: {
          CiePin: "PreparationPin"
        }
      },
      context: {
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        level: "l3"
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "select-identification-mode", mode: "cieId" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CieID: "StartingCieIDAuthFlow"
      }
    });
    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      identification: {
        mode: "cieId",
        level: "L2"
      }
    });
    expect(trackIdentificationMethodSelected).toHaveBeenCalledTimes(1);
  });

  it("Should return to PreparationPin when navigating back from CieWarning", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" },
      context: {
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        level: "l3",
        cieContext: {
          isNFCEnabled: true,
          isCIEAuthenticationSupported: true
        }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "select-identification-mode", mode: "ciePin" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "PreparationPin"
      }
    });

    expect(navigateToCiePinPreparationScreen).toHaveBeenCalledTimes(1);

    const testWarningType: CieWarningType = "card";

    actor.send({
      type: "go-to-cie-warning",
      warning: testWarningType,
      routeName: T_ROUTE_NAME
    });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: {
          CieWarning: "PreparationPin"
        }
      }
    });

    expect(navigateToCieWarningScreen).toHaveBeenCalledTimes(1);

    actor.send({ type: "back" });

    expect(navigateToCiePinPreparationScreen).toHaveBeenCalledTimes(2);

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        CiePin: "PreparationPin"
      }
    });
  });

  it("Should set CieID identification level to L2 when switching from CiePin flow", async () => {
    startAuthFlow.mockImplementation(() => Promise.resolve({}));

    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: { CiePin: "PreparationPin" } },
      context: {
        ...InitialContext,
        deps: T_DEPS,
        level: "l3",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        cieContext: {
          isNFCEnabled: true,
          isCIEAuthenticationSupported: true
        }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "select-identification-mode", mode: "cieId" });

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        UserIdentification: {
          CieID: "StartingCieIDAuthFlow"
        }
      })
    );

    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      identification: {
        mode: "cieId",
        level: "L2"
      }
    });
  });

  it("Should initialize the machine context with L3 active", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());

    /** Start */

    actor.send({ type: "start", mode: "issuance", level: "l3" });

    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      level: "l3"
    });
    expect(actor.getSnapshot().value).toStrictEqual("TosAcceptance");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set());
    expect(navigateToTosScreen).toHaveBeenCalledTimes(1);
  });

  it("Should handle credentials upgrade", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { Issuance: "DisplayingPreview" },
      context: {
        mode: "upgrade",
        eid: { credential: "", metadata: ItwStoredCredentialsMocks.eid },
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        level: "l3",
        credentialsToUpgrade: [
          ItwStoredCredentialsMocks.mdl
        ] as ReadonlyArray<CredentialMetadata>
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    const subIntro = actor.subscribe(snap => {
      if (_.isEqual(snap.value, { CredentialsUpgrade: "Intro" })) {
        subIntro.unsubscribe();
        actor.send({ type: "next" });
      }
    });

    await new Promise<void>(resolve => {
      const subUpgrading = actor.subscribe(snap => {
        if (_.isEqual(snap.value, { CredentialsUpgrade: "Upgrading" })) {
          subUpgrading.unsubscribe();
          resolve();
        }
      });

      actor.send({ type: "add-to-wallet" });
    });
  });

  it("Should skip credentials upgrade if no credentials are present", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();
    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { Issuance: "DisplayingPreview" },
      context: {
        mode: "upgrade",
        eid: { credential: "", metadata: ItwStoredCredentialsMocks.eid },
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        level: "l3",
        credentialsToUpgrade: [] as ReadonlyArray<CredentialMetadata>
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "add-to-wallet" });

    await waitForActor(actor, snap => snap.matches("Success"));
  });

  it("should call navigateToIpzsPrivacyScreen once after 5000ms in TrustFederationVerification state", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    verifyTrustFederation.mockImplementation(
      () => new Promise(resolve => setTimeout(() => resolve({}), 6000))
    );
    hasValidWalletInstanceAttestation.mockImplementation(() => true);

    actor.start();
    actor.send({ type: "start", mode: "issuance", level: "l2" });
    actor.send({ type: "accept-tos" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );

    jest.advanceTimersByTime(6000);

    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    expect(navigateToIpzsPrivacyScreen).toHaveBeenCalledTimes(1);
  });

  it("should call navigateToL2IdentificationScreen once after 5000ms in TrustFederationVerification state", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    verifyTrustFederation.mockImplementation(
      () => new Promise(resolve => setTimeout(() => resolve({}), 6000))
    );

    actor.start();
    actor.send({ type: "start", mode: "reissuance", level: "l2" });

    expect(actor.getSnapshot().value).toStrictEqual(
      "TrustFederationVerification"
    );

    jest.advanceTimersByTime(6000);

    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    expect(navigateToIdentificationScreen).toHaveBeenCalledTimes(1);
  });

  it("Should start the MRTD PoP flow", async () => {
    /** Initial part - setup with L3 and existing WIA */
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" },
      context: {
        level: "l3",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    /** Choose SPID as identification mode (L3 requires MRTD PoP for SPID/CieID) */
    actor.send({ type: "select-identification-mode", mode: "spid" });

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        Spid: "IdpSelection"
      }
    });

    /** Choose first IDP in list for SPID identification */
    startAuthFlow.mockImplementation(() => Promise.resolve({}));

    actor.send({ type: "select-spid-idp", idp: idps[0] });

    await waitFor(() => expect(startAuthFlow).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual({
      UserIdentification: {
        Spid: "CompletingSpidAuthFlow"
      }
    });

    /** Complete user identification - this should trigger MRTD PoP flow */
    const mockMrtdContext: MrtdPoPContext = {
      challenge: "mock-challenge",
      mrtd_auth_session: "mock-session",
      mrtd_pop_nonce: "mock-nonce",
      validationUrl: "http://validation.test.it"
    };

    initMrtdPoPChallenge.mockImplementation(() =>
      Promise.resolve(mockMrtdContext)
    );

    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "http://spid.test.it?challenge_info=mock_challenge"
    });

    expect(actor.getSnapshot().context).toMatchObject({
      authenticationContext: {
        callbackUrl: "http://spid.test.it?challenge_info=mock_challenge"
      }
    });

    /** Should enter MRTD PoP flow instead of going directly to issuance */
    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        MrtdPoP: "InitializingChallenge"
      })
    );
    expect(trackItwIdAuthenticationCompleted).toHaveBeenCalledTimes(1);

    await waitFor(() => expect(initMrtdPoPChallenge).toHaveBeenCalledTimes(1));

    /** Challenge initialized, should display CAN preparation instructions */
    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        MrtdPoP: "DisplayingCanPreparationInstructions"
      })
    );

    expect(navigateToCieCanPreparationScreen).toHaveBeenCalledTimes(1);
    expect(actor.getSnapshot().context.mrtdContext).toStrictEqual(
      mockMrtdContext
    );

    /** User proceeds to CAN input */
    actor.send({ type: "next" });

    expect(actor.getSnapshot().value).toStrictEqual({
      MrtdPoP: "WaitingForCan"
    });
    expect(navigateToCieCanScreen).toHaveBeenCalledTimes(1);

    /** User enters CAN */
    const testCan = "123456";
    actor.send({ type: "cie-can-entered", can: testCan });

    expect(actor.getSnapshot().value).toStrictEqual({
      MrtdPoP: "DisplayingCieNfcPreparationInstructions"
    });
    expect(actor.getSnapshot().context.mrtdContext).toMatchObject({
      ...mockMrtdContext,
      can: testCan
    });
    expect(navigateToCieNfcPreparationScreen).toHaveBeenCalledTimes(1);

    /** User proceeds to sign the challenge */
    actor.send({ type: "next" });

    expect(actor.getSnapshot().value).toStrictEqual({
      MrtdPoP: "SigningChallenge"
    });
    expect(navigateToCieInternalAuthAndMrtdScreen).toHaveBeenCalledTimes(1);

    /** MRTD challenge signed successfully */
    const mockSignedData = {
      nis_data: {
        nis: "nis-data",
        signedChallenge: "signed-challenge-data",
        publicKey: "public-key-data",
        sod: "sod-ias-data"
      },
      mrtd_data: {
        dg1: "dg1-data",
        dg11: "dg11-data",
        sod: "sod-mrtd-data"
      }
    };

    validateMrtdPoPChallenge.mockImplementation(() =>
      Promise.resolve("http://callback.test.it")
    );

    actor.send({
      type: "mrtd-challenged-signed",
      data: mockSignedData
    });

    expect(actor.getSnapshot().value).toStrictEqual({
      MrtdPoP: "ChallengeValidation"
    });

    expect(actor.getSnapshot().context.mrtdContext).toMatchObject({
      ...mockMrtdContext,
      can: testCan,
      ias: {
        challenge_signed: mockSignedData.nis_data.signedChallenge,
        ias_pk: mockSignedData.nis_data.publicKey,
        sod_ias: mockSignedData.nis_data.sod
      },
      mrtd: {
        dg1: mockSignedData.mrtd_data.dg1,
        dg11: mockSignedData.mrtd_data.dg11,
        sod_mrtd: mockSignedData.mrtd_data.sod
      }
    });

    /** Challenge validation in progress */
    await waitFor(() =>
      expect(validateMrtdPoPChallenge).toHaveBeenCalledTimes(1)
    );

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        MrtdPoP: "Authorization"
      })
    );

    expect(actor.getSnapshot().context.mrtdContext?.callbackUrl).toBe(
      "http://callback.test.it"
    );

    /** Complete MRTD PoP verification */
    actor.send({
      type: "mrtd-pop-verification-completed",
      authRedirectUrl: "http://final-auth.test.it"
    });

    expect(storeAuthLevel).toHaveBeenCalled();

    /** Should transition to Issuance state */
    requestEid.mockImplementation(() =>
      Promise.resolve(ItwStoredCredentialsMocks.eid)
    );
    issuedEidMatchesAuthenticatedUser.mockImplementation(() => true);

    await waitForActor(actor, s =>
      s.matches({
        Issuance: "RequestingEid"
      })
    );

    expect(requestEid).toHaveBeenCalledTimes(1);

    // EID obtained
    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual({
        Issuance: "DisplayingPreview"
      })
    );
    expect(navigateToEidPreviewScreen).toHaveBeenCalledTimes(1);
  });

  it("Should skip MrtdPoP state entirely and go straight to Issuance when challenge_info is absent (LoA High)", async () => {
    const initialSnapshot: MachineSnapshot = createActor(
      itwEidIssuanceMachine,
      { input: { deps: T_DEPS } }
    ).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: "Identification" },
      context: {
        level: "l3",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA }
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    startAuthFlow.mockImplementation(() => Promise.resolve({}));
    actor.send({ type: "select-identification-mode", mode: "cieId" });

    await waitFor(() => expect(startAuthFlow).toHaveBeenCalledTimes(1));

    // No challenge_info → requiresMrtdVerification guard is false → MrtdPoP is skipped entirely
    requestAccessToken.mockImplementation(() =>
      Promise.resolve(T_ACCESS_TOKEN)
    );
    requestEid.mockImplementation(() =>
      Promise.resolve({
        credential: { credential: "", metadata: ItwStoredCredentialsMocks.eid },
        keyAttestations: T_KA
      })
    );
    issuedEidMatchesAuthenticatedUser.mockImplementation(() => true);

    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "https://wallet.test.it/cb?code=abc&state=xyz"
    });

    await waitForActor(actor, s =>
      s.matches({ Issuance: "DisplayingPreview" })
    );

    expect(actor.getSnapshot().context.mrtdContext).toBeUndefined();
    expect(actor.getSnapshot().context.authenticationContext).toMatchObject({
      callbackUrl: "https://wallet.test.it/cb?code=abc&state=xyz"
    });
    expect(initMrtdPoPChallenge).not.toHaveBeenCalled();
    expect(validateMrtdPoPChallenge).not.toHaveBeenCalled();
    expect(trackItwIdAuthenticationCompleted).toHaveBeenCalledTimes(1);
  });

  it("Should wait for session refresh then retry the eID request", async () => {
    requestAccessToken.mockImplementation(() =>
      Promise.resolve(T_ACCESS_TOKEN)
    );
    requestEid.mockImplementationOnce(() => Promise.reject({}));
    requestEid.mockImplementationOnce(() =>
      Promise.resolve({
        credential: { credential: "", metadata: ItwStoredCredentialsMocks.eid },
        keyAttestations: T_KA
      })
    );
    isSessionExpired.mockImplementation(() => true);
    issuedEidMatchesAuthenticatedUser.mockImplementation(() => true);

    const initialSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: { CiePin: "ReadingCieCard" } },
      context: {
        level: "l3",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        identification: {
          level: "L3",
          mode: "ciePin",
          pin: "123456"
        },
        authenticationContext: {}
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });

    actor.start();
    actor.send({
      type: "user-identification-completed",
      authRedirectUrl: "http://test.it"
    });

    const intermediateSnapshot1 = await waitForActor(actor, s =>
      s.matches({
        Issuance: "WaitingForSessionRefresh"
      })
    );

    expect(intermediateSnapshot1.value).toEqual({
      Issuance: "WaitingForSessionRefresh"
    });
    expect(handleSessionExpired).toHaveBeenCalledTimes(1);

    actor.send({ type: "session-refresh-complete" });

    const intermediateSnapshot2 = await waitForActor(actor, s =>
      s.matches({
        Issuance: "DisplayingPreview"
      })
    );
    expect(intermediateSnapshot2.value).toEqual({
      Issuance: "DisplayingPreview"
    });
    expect(intermediateSnapshot2.context).toMatchObject<Partial<Context>>({
      eid: { credential: "", metadata: ItwStoredCredentialsMocks.eid },
      keyAttestations: T_KA
    });
  });

  it("Should re-create the Wallet Instance in the upgrade flow", async () => {
    onInit.mockImplementation(() => ({
      integrityKeyTag: T_INTEGRITY_KEY,
      credentialsToUpgrade: {}
    }));

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();
    actor.send({ type: "start", mode: "upgrade", level: "l3" });
    actor.send({ type: "accept-tos" });

    await waitForActor(actor, s => s.matches("WalletInstanceCreation"));
    expect(createWalletInstance).toHaveBeenCalledTimes(1);
    expect(createWalletInstance.mock.lastCall?.[0].input.isRenewal).toBe(true);
  });

  it("Should re-create the Wallet Instance when it is not reusable", async () => {
    onInit.mockImplementation(() => ({
      integrityKeyTag: T_INTEGRITY_KEY,
      walletInstanceAttestation: { jwt: T_WIA },
      credentialsToUpgrade: {}
    }));
    isWalletInstanceReusable.mockReturnValue(false);

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();
    actor.send({ type: "start", mode: "issuance", level: "l3" });
    actor.send({ type: "accept-tos" });

    await waitForActor(actor, s => s.matches("WalletInstanceCreation"));
    expect(createWalletInstance).toHaveBeenCalledTimes(1);
    expect(createWalletInstance.mock.lastCall?.[0].input.isRenewal).toBe(false);
  });

  it("Should NOT re-create the Wallet Instance in the regular flow (no upgrade)", async () => {
    onInit.mockImplementation(() => ({
      integrityKeyTag: T_INTEGRITY_KEY,
      credentialsToUpgrade: {}
    }));

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();
    actor.send({ type: "start", mode: "issuance", level: "l3" });
    actor.send({ type: "accept-tos" });

    // Wait for the state immediately after WalletInstanceCreation
    await waitForActor(actor, s =>
      s.matches("WalletInstanceAttestationObtainment")
    );
    expect(createWalletInstance).not.toHaveBeenCalled();
  });

  it("Should transition to the Issuer generic failure state if a WebView error is received during CIE PIN identification", () => {
    const initialSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: { CiePin: "StartingCieAuthFlow" } },
      context: {
        level: "l3",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        identification: { level: "L3", mode: "ciePin", pin: "123456" },
        authenticationContext: {}
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });

    actor.start();

    actor.send({
      type: "error",
      scope: "cie-auth",
      error: { name: "WEBVIEW_ERROR", message: "500 Internal Server Error" }
    });

    expect(actor.getSnapshot().value).toEqual("Failure");
    expect(actor.getSnapshot().context.failure?.type).toEqual(
      IssuanceFailureType.ISSUER_GENERIC
    );
  });

  it("Should transition to the Issuer generic failure state if a WebView error is received during CieID identification", () => {
    const initialSnapshot = createActor(itwEidIssuanceMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(undefined, initialSnapshot, {
      value: { UserIdentification: { CiePin: "StartingCieAuthFlow" } },
      context: {
        level: "l3",
        mode: "issuance",
        integrityKeyTag: T_INTEGRITY_KEY,
        walletInstanceAttestation: { jwt: T_WIA },
        identification: { level: "L3", mode: "cieId" },
        authenticationContext: {}
      }
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });

    actor.start();

    actor.send({
      type: "error",
      scope: "cieid-login",
      error: new Error("CIEID_WEBVIEW_HTTP_ERROR_500")
    });

    expect(actor.getSnapshot().value).toEqual("Failure");
    expect(actor.getSnapshot().context.failure?.type).toEqual(
      IssuanceFailureType.ISSUER_GENERIC
    );
  });
});

describe("itwEidIssuanceMachine itwVersion routing", () => {
  const mockedMachine = itwEidIssuanceMachine.provide({
    actions: {
      onInit: assign(onInit),
      storeIntegrityKeyTag,
      storeWalletInstanceAttestation,
      navigateToIdentificationScreen,
      navigateToTosScreen,
      trackIntroScreen
    },
    actors: {
      getCieStatus: fromPromise(getCieStatus),
      getWalletAttestation: fromPromise(getWalletAttestation),
      createWalletInstance: fromPromise(createWalletInstance),
      verifyTrustFederation: fromPromise(verifyTrustFederation)
    },
    guards: {
      hasValidWalletInstanceAttestation
    }
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test.each`
    mode            | level            | expected
    ${"issuance"}   | ${"l2"}          | ${"1.0.0"}
    ${"issuance"}   | ${"l2-fallback"} | ${"1.0.0"}
    ${"issuance"}   | ${"l3"}          | ${"1.4.6"}
    ${"upgrade"}    | ${"l3"}          | ${"1.4.6"}
    ${"reissuance"} | ${"l2"}          | ${"1.0.0"}
    ${"reissuance"} | ${"l3"}          | ${"1.4.6"}
  `(
    "Mode: $mode, level: $level -> ITW: $expected",
    ({ mode, level, expected }) => {
      createWalletInstance.mockResolvedValue(T_INTEGRITY_KEY);
      const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
      actor.start();
      actor.send({ type: "start", mode, level });
      expect(actor.getSnapshot().context.itwVersion).toBe(expected);
    }
  );
});

describe("itwEidIssuanceMachine credential trigger", () => {
  const T_CREDENTIAL_OFFER_URI =
    "openid-credential-offer://?credential_offer_uri=https://issuer.example/offer";

  const mockedMachine = itwEidIssuanceMachine.provide({
    actions: {
      onInit: assign(onInit),
      storeIntegrityKeyTag,
      storeWalletInstanceAttestation,
      navigateToIdentificationScreen,
      navigateToTosScreen,
      trackIntroScreen
    },
    actors: {
      getCieStatus: fromPromise(getCieStatus),
      getWalletAttestation: fromPromise(getWalletAttestation),
      createWalletInstance: fromPromise(createWalletInstance),
      verifyTrustFederation: fromPromise(verifyTrustFederation)
    },
    guards: {
      hasValidWalletInstanceAttestation
    }
  });

  beforeEach(() => {
    jest.clearAllMocks();
    createWalletInstance.mockResolvedValue(T_INTEGRITY_KEY);
  });

  test.each([
    {
      name: "a credential offer",
      credentialOfferUri: T_CREDENTIAL_OFFER_URI
    },
    { name: "the catalogue", credentialOfferUri: undefined }
  ])(
    "keeps the credential trigger from $name on start and restart, dropping the offer for 1.0.0 specs",
    ({ credentialOfferUri }) => {
      const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
      actor.start();

      actor.send({
        type: "start",
        mode: "issuance",
        level: "l3",
        credentialType: "MDL",
        credentialOfferUri
      });
      expect(actor.getSnapshot().context).toMatchObject({
        credentialType: "MDL",
        credentialOfferUri
      });

      actor.send({
        type: "restart",
        mode: "issuance",
        level: "l2-fallback",
        credentialType: "MDL",
        credentialOfferUri
      });
      expect(actor.getSnapshot().context).toMatchObject({
        level: "l2-fallback",
        itwVersion: "1.0.0",
        credentialType: "MDL",
        credentialOfferUri: undefined
      });
    }
  );

  test.each([
    {
      name: "keeps the offer for an L3 issuance",
      mode: "issuance",
      level: "l3",
      expected: T_CREDENTIAL_OFFER_URI
    },
    {
      name: "keeps the offer for an upgrade",
      mode: "upgrade",
      level: "l2",
      expected: T_CREDENTIAL_OFFER_URI
    },
    {
      name: "drops the offer for an L2 issuance",
      mode: "issuance",
      level: "l2",
      expected: undefined
    },
    {
      name: "drops the offer for an L2 reissuance",
      mode: "reissuance",
      level: "l2",
      expected: undefined
    }
  ] as const)("$name", ({ mode, level, expected }) => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    actor.send({
      type: "start",
      mode,
      level,
      credentialType: "MDL",
      credentialOfferUri: T_CREDENTIAL_OFFER_URI
    });

    expect(actor.getSnapshot().context.credentialOfferUri).toBe(expected);
  });

  test.each([
    {
      name: "keeps the offer when the SDK supports credential offers",
      isSupported: true,
      expected: T_CREDENTIAL_OFFER_URI
    },
    {
      name: "drops the offer when the SDK does not support credential offers",
      isSupported: false,
      expected: undefined
    }
  ])("$name", ({ isSupported, expected }) => {
    const getIoWalletSpy = jest
      .spyOn(itwIoWallet, "getIoWallet")
      .mockReturnValue({ CredentialsOffer: { isSupported } } as never);

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    actor.send({
      type: "start",
      mode: "issuance",
      level: "l3",
      credentialType: "MDL",
      credentialOfferUri: T_CREDENTIAL_OFFER_URI
    });

    expect(getIoWalletSpy).toHaveBeenCalledWith("1.4.6");
    expect(actor.getSnapshot().context.credentialOfferUri).toBe(expected);

    getIoWalletSpy.mockRestore();
  });
});
