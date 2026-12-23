import { waitFor } from "@testing-library/react-native";
import _ from "lodash";
import { applyMiddleware, createStore } from "redux";
import createSagaMiddleware from "redux-saga";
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
import { getNetworkError } from "../../../../../utils/errors";
import { itwSetFiscalCodeWhitelisted } from "../../../common/store/actions/preferences";
import * as envSelectors from "../../../common/store/selectors/environment";
import { getEnv } from "../../../common/utils/environment";
import * as catalogueUtils from "../../../common/utils/itwCredentialsCatalogueUtils";
import { DigitalCredentialsCatalogue } from "../../../common/utils/itwCredentialsCatalogueUtils";
import { createLocalSignerFor } from "../../../common/utils/itwCryptoContextUtils";
import { ItwStoredCredentialsMocks } from "../../../common/utils/itwMocksUtils";
import {
  CredentialAccessToken,
  CredentialBundle,
  CredentialMetadata,
  CredentialOfferResolved,
  EvaluatedDcqlQueryResult,
  IssuerConfiguration,
  RequestObject
} from "../../../common/utils/itwTypesUtils";
import { itwCredentialsStore } from "../../../credentials/store/actions";
import { watchItwCredentialsCatalogueSaga } from "../../../credentialsCatalogue/saga";
import {
  itwFetchCatalogueTranslations,
  itwFetchCredentialsCatalogue
} from "../../../credentialsCatalogue/store/actions";
import { ItwTags } from "../../tags";
import { testCredentialIssuanceDeps } from "../../utils/testDeps";
import { onInitAction } from "../actions";
import {
  GetWalletAttestationActorInput,
  GetWalletAttestationActorOutput,
  ObtainAccessTokenActorInput,
  ObtainCredentialActorInput,
  ObtainCredentialActorOutput,
  ObtainCredentialStatusActorInput,
  ProcessCredentialOfferActorInput,
  ProcessCredentialOfferActorOutput,
  RequestCredentialActorInput,
  RequestCredentialActorOutput,
  VerifyTrustFederationActorInput
} from "../actors";
import { Context, InitialContext } from "../context";
import { CredentialIssuanceFailureType } from "../failure";
import { hasCredentialIntroContentGuard } from "../guards";
import {
  ItwCredentialIssuanceMachine,
  itwCredentialIssuanceMachine
} from "../machine";

type MachineSnapshot = StateFrom<ItwCredentialIssuanceMachine>;

const T_DEPS = testCredentialIssuanceDeps();

const T_WIA = "abcdefg";
const T_KA = { ka1: "ka-jwt" };
const T_CLIENT_ID = "clientId";
const T_CODE_VERIFIER = "codeVerifier";
const T_ISSUER_CONFIG: IssuerConfiguration = {
  federation_entity: {},
  keys: [],
  authorization_endpoint: "",
  pushed_authorization_request_endpoint: "",
  token_endpoint: "",
  credential_issuer: "",
  response_modes_supported: [],
  credential_configurations_supported: {},
  credential_endpoint: "",
  nonce_endpoint: ""
};
const T_REQUESTED_CREDENTIAL: RequestObject = {
  dcql_query: {},
  client_id: T_CLIENT_ID,
  iss: "",
  nonce: "",
  response_mode: "direct_post.jwt",
  response_type: "vp_token",
  response_uri: "",
  state: ""
};
const T_EVALUATED_DCQL_QUERY: EvaluatedDcqlQueryResult = [
  {
    id: "pid",
    format: "dc+sd-jwt",
    signer: createLocalSignerFor("pid-key-tag"),
    credential: "pid-credential",
    requiredDisclosures: [{ name: "name", value: "John" }],
    presentationFrame: {},
    purposes: [{ required: true }],
    vct: "pid"
  }
];
const T_VALIDITY: CredentialMetadata["validity"] = {
  type: "status_list",
  status: "valid",
  rawStatus: "0x00",
  statusList: { idx: 0, uri: "status-list-uri" }
};

const T_OFFER_URI =
  "openid-credential-offer://?credential_offer_uri=https://eaa.wallet.ipzs.it/offers/123";
const T_CREDENTIAL_TYPE = "education_degree";
const T_CATALOGUE: DigitalCredentialsCatalogue = {
  taxonomy_uri: "",
  exp: 1700000000,
  iat: 1600000000,
  credentials: [
    {
      credential_type: T_CREDENTIAL_TYPE,
      authentic_sources: [
        {
          id: "source",
          organization_country: "IT",
          organization_type: "public",
          user_information_l10n_id: "source.intro"
        }
      ],
      issuers: [],
      legal_type: "public",
      purposes: [],
      validity_info: {
        allowed_states: [],
        max_validity_days: 365,
        status_methods: []
      },
      version: "1"
    }
  ]
};
const T_TRANSLATIONS = { it: { "source.intro": "Credential introduction" } };
const T_TRUST_ISSUER_BASE_URL = "https://eaa.wallet.ipzs.it";
const T_RESOLVED_CREDENTIAL_OFFER: CredentialOfferResolved = {
  offer: {
    credential_issuer: T_TRUST_ISSUER_BASE_URL,
    credential_configuration_ids: ["EducationDegreeCredential"],
    grants: {
      authorization_code: {
        authorization_server: T_TRUST_ISSUER_BASE_URL,
        issuer_state: "issuer-state"
      }
    }
  },
  grantDetails: {
    grantType: "authorization_code",
    authorizationCodeGrant: {
      authorizationServer: T_TRUST_ISSUER_BASE_URL,
      issuerState: "issuer-state"
    }
  }
};

describe("itwCredentialIssuanceMachine", () => {
  const onInit = jest.fn();
  const navigateToTrustIssuerScreen = jest.fn();
  const navigateToCredentialPreviewScreen = jest.fn();
  const navigateToFailureScreen = jest.fn();
  const navigateToWallet = jest.fn();
  const navigateToCredentialIntroductionScreen = jest.fn();
  const navigateToEidVerificationExpiredScreen = jest.fn();
  const navigateToCardOnboardingScreen = jest.fn();
  const closeIssuance = jest.fn();
  const storeWalletInstanceAttestation = jest.fn();
  const storeCredential = jest.fn();
  const handleSessionExpired = jest.fn();
  const trackStartAddCredential = jest.fn();
  const trackAddCredential = jest.fn();
  const trackCredentialIssuingDataShare = jest.fn();
  const trackCredentialIssuingDataShareAccepted = jest.fn();

  const verifyTrustFederation = jest.fn();
  const getWalletAttestation = jest.fn();
  const requestCredential = jest.fn();
  const obtainAccessToken = jest.fn();
  const obtainCredential = jest.fn();
  const obtainCredentialStatus = jest.fn();
  const processCredentialOffer = jest.fn();
  const waitForSessionRefresh = jest.fn();

  const isSessionExpired = jest.fn();
  const hasValidWalletInstanceAttestation = jest.fn();
  const isSkipNavigation = jest.fn();
  const isEidExpired = jest.fn();
  const hasCredentialIntroContent = jest.fn();

  const mockedMachine = itwCredentialIssuanceMachine.provide({
    actions: {
      onInit: assign(onInit),
      navigateToTrustIssuerScreen,
      navigateToCredentialPreviewScreen,
      navigateToCredentialIntroductionScreen,
      navigateToFailureScreen,
      navigateToWallet,
      navigateToEidVerificationExpiredScreen,
      navigateToCardOnboardingScreen,
      closeIssuance,
      storeWalletInstanceAttestation,
      storeCredential,
      handleSessionExpired,
      trackStartAddCredential,
      trackAddCredential,
      trackCredentialIssuingDataShare,
      trackCredentialIssuingDataShareAccepted
    },
    actors: {
      verifyTrustFederation: fromPromise<void, VerifyTrustFederationActorInput>(
        verifyTrustFederation
      ),
      getWalletAttestation: fromPromise<
        GetWalletAttestationActorOutput,
        GetWalletAttestationActorInput
      >(getWalletAttestation),
      requestCredential: fromPromise<
        RequestCredentialActorOutput,
        RequestCredentialActorInput
      >(requestCredential),
      obtainAccessToken: fromPromise<
        CredentialAccessToken,
        ObtainAccessTokenActorInput
      >(obtainAccessToken),
      obtainCredential: fromPromise<
        ObtainCredentialActorOutput,
        ObtainCredentialActorInput
      >(obtainCredential),
      obtainCredentialStatus: fromPromise<
        ReadonlyArray<CredentialBundle>,
        ObtainCredentialStatusActorInput
      >(obtainCredentialStatus),
      waitForSessionRefresh: fromCallback(waitForSessionRefresh),
      processCredentialOffer: fromPromise<
        ProcessCredentialOfferActorOutput,
        ProcessCredentialOfferActorInput
      >(processCredentialOffer)
    },
    guards: {
      isSessionExpired,
      hasValidWalletInstanceAttestation,
      isEidExpired,
      hasCredentialIntroContent
    }
  });

  beforeEach(() => {
    onInit.mockImplementation(() => ({ walletInstanceAttestation: undefined }));
    hasValidWalletInstanceAttestation.mockImplementation(() => false);
    isEidExpired.mockImplementation(() => false);
    isSkipNavigation.mockImplementation(() => true);
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test.each([
    { name: "credential selection", offer: false },
    { name: "confirmed credential offer", offer: true }
  ])(
    "waits for the ongoing catalogue request and its translations on $name",
    async ({ offer }) => {
      const store = createStore(appReducer);
      store.dispatch(applicationChangeState("active"));
      store.dispatch(itwFetchCredentialsCatalogue.request());
      const dispatch = jest.spyOn(store, "dispatch");
      const machine = mockedMachine.provide({
        guards: { hasCredentialIntroContent: hasCredentialIntroContentGuard }
      });
      const actor = createActor(machine, {
        input: { deps: testCredentialIssuanceDeps({ store }) },
        ...(offer
          ? {
              snapshot: machine.resolveState({
                value: "CredentialOfferResolved",
                context: {
                  ...InitialContext,
                  deps: testCredentialIssuanceDeps({ store }),
                  resolvedCredentialOffer: T_RESOLVED_CREDENTIAL_OFFER
                }
              })
            }
          : {})
      });
      actor.start();
      actor.send(
        offer
          ? { type: "confirm-credential-offer" }
          : {
              type: "select-credential",
              credentialType: T_CREDENTIAL_TYPE,
              mode: "issuance"
            }
      );
      expect(
        actor.getSnapshot().matches("WaitingForCredentialsCatalogue")
      ).toBe(true);
      expect(actor.getSnapshot().hasTag(ItwTags.Loading)).toBe(true);
      expect(dispatch).not.toHaveBeenCalled();
      expect(hasCredentialIntroContent).not.toHaveBeenCalled();

      store.dispatch(itwFetchCatalogueTranslations.request());
      store.dispatch(itwFetchCredentialsCatalogue.success(T_CATALOGUE));
      expect(
        actor.getSnapshot().matches("WaitingForCredentialsCatalogue")
      ).toBe(true);
      store.dispatch(itwFetchCatalogueTranslations.success(T_TRANSLATIONS));
      await waitForActor(actor, snapshot =>
        snapshot.matches(
          offer ? "TrustFederationVerification" : "CredentialIntroduction"
        )
      );
      actor.stop();
    }
  );

  it("reuses the cached catalogue and translations across credential issuances", () => {
    const store = createStore(appReducer);
    store.dispatch(applicationChangeState("active"));
    store.dispatch(itwFetchCredentialsCatalogue.success(T_CATALOGUE));
    store.dispatch(itwFetchCatalogueTranslations.success(T_TRANSLATIONS));
    const dispatch = jest.spyOn(store, "dispatch");
    const machine = mockedMachine.provide({
      guards: { hasCredentialIntroContent: hasCredentialIntroContentGuard }
    });
    const actor = createActor(machine, {
      input: { deps: testCredentialIssuanceDeps({ store }) }
    }).start();

    actor.send({
      type: "select-credential",
      credentialType: T_CREDENTIAL_TYPE,
      mode: "issuance"
    });
    expect(actor.getSnapshot().matches("CredentialIntroduction")).toBe(true);
    actor.send({ type: "back" });
    actor.send({
      type: "select-credential",
      credentialType: T_CREDENTIAL_TYPE,
      mode: "issuance"
    });
    expect(actor.getSnapshot().matches("CredentialIntroduction")).toBe(true);
    expect(dispatch).not.toHaveBeenCalled();
    actor.stop();
  });

  test.each([
    {
      name: "waiting for the catalogue",
      settled: false,
      hasIntro: true,
      continued: false,
      expectedState: "Idle"
    },
    {
      name: "displaying the introduction",
      settled: true,
      hasIntro: true,
      continued: false,
      expectedState: "Idle"
    },
    {
      name: "issuance has moved on",
      settled: true,
      hasIntro: false,
      continued: false,
      expectedState: "TrustFederationVerification"
    },
    {
      name: "continuing from the introduction",
      settled: true,
      hasIntro: true,
      continued: true,
      expectedState: "TrustFederationVerification"
    }
  ])(
    "handles leaving the introduction when $name",
    async ({ settled, hasIntro, continued, expectedState }) => {
      verifyTrustFederation.mockImplementation(
        () => new Promise<void>(() => undefined)
      );
      const store = createStore(appReducer);
      store.dispatch(applicationChangeState("active"));
      store.dispatch(itwFetchCredentialsCatalogue.request());
      hasCredentialIntroContent.mockReturnValue(hasIntro);
      const actor = createActor(mockedMachine, {
        input: { deps: testCredentialIssuanceDeps({ store }) }
      }).start();
      actor.send({
        type: "select-credential",
        credentialType: T_CREDENTIAL_TYPE,
        mode: "issuance"
      });
      const finishRefresh = () => {
        store.dispatch(itwFetchCatalogueTranslations.request());
        store.dispatch(itwFetchCredentialsCatalogue.success(T_CATALOGUE));
        store.dispatch(itwFetchCatalogueTranslations.success(T_TRANSLATIONS));
      };
      if (settled) {
        finishRefresh();
        await waitForActor(actor, snapshot =>
          snapshot.matches(
            hasIntro ? "CredentialIntroduction" : "TrustFederationVerification"
          )
        );
      }
      if (continued) {
        actor.send({ type: "continue" });
      }
      actor.send({ type: "back" });
      if (!settled) {
        finishRefresh();
      }
      expect(actor.getSnapshot().value).toBe(expectedState);
      expect(actor.getSnapshot().context.credentialType).toBe(
        expectedState === "Idle" ? undefined : T_CREDENTIAL_TYPE
      );
      expect(navigateToCredentialIntroductionScreen).toHaveBeenCalledTimes(
        settled && hasIntro ? 1 : 0
      );
      actor.stop();
    }
  );

  test.each([
    {
      name: "catalogue failure without cache",
      translations: false,
      cached: false
    },
    { name: "catalogue failure with cache", translations: false, cached: true },
    { name: "translation failure", translations: true, cached: true }
  ])(
    "continues with the existing fallback after $name",
    async ({ translations, cached }) => {
      const store = createStore(appReducer);
      store.dispatch(applicationChangeState("active"));
      if (cached) {
        store.dispatch(itwFetchCredentialsCatalogue.success(T_CATALOGUE));
        store.dispatch(itwFetchCatalogueTranslations.success(T_TRANSLATIONS));
      }
      store.dispatch(
        translations
          ? itwFetchCatalogueTranslations.request()
          : itwFetchCredentialsCatalogue.request()
      );
      const machine = mockedMachine.provide({
        guards: { hasCredentialIntroContent: hasCredentialIntroContentGuard }
      });
      const actor = createActor(machine, {
        input: { deps: testCredentialIssuanceDeps({ store }) }
      });
      actor.start();
      actor.send({
        type: "select-credential",
        credentialType: T_CREDENTIAL_TYPE,
        mode: "issuance"
      });
      expect(
        actor.getSnapshot().matches("WaitingForCredentialsCatalogue")
      ).toBe(true);
      if (translations) {
        store.dispatch(itwFetchCredentialsCatalogue.success(T_CATALOGUE));
      }
      const error = getNetworkError(new Error("Unavailable"));
      store.dispatch(
        translations
          ? itwFetchCatalogueTranslations.failure(error)
          : itwFetchCredentialsCatalogue.failure(error)
      );
      await waitForActor(actor, snapshot =>
        snapshot.matches(
          cached ? "CredentialIntroduction" : "TrustFederationVerification"
        )
      );
      expect(navigateToFailureScreen).not.toHaveBeenCalled();
      actor.stop();
    }
  );

  it.each([
    { name: "no introduction", content: {}, showsIntroduction: false },
    {
      name: "inline introduction",
      content: { user_information: "Credential introduction" },
      showsIntroduction: true
    },
    {
      name: "translated introduction",
      content: { user_information_l10n_id: "source.intro" },
      showsIntroduction: true
    }
  ])(
    "uses the L2 catalogue with $name after CieID fallback",
    async ({ content, showsIntroduction }) => {
      const sagaMiddleware = createSagaMiddleware();
      const store = createStore(appReducer, applyMiddleware(sagaMiddleware));
      store.dispatch(applicationChangeState("active"));
      store.dispatch(itwSetFiscalCodeWhitelisted(true));
      store.dispatch(
        itwCredentialsStore([
          { ...ItwStoredCredentialsMocks.eid, spec_version: "1.0.0" }
        ])
      );
      const catalogue = {
        ...T_CATALOGUE,
        credentials: T_CATALOGUE.credentials.map(credential => ({
          ...credential,
          credential_type: "mDL",
          authentic_sources: [
            {
              id: "source",
              organization_country: "IT",
              organization_type: "public" as const,
              ...content
            }
          ]
        }))
      };
      // A stale introduction must not survive a refresh that provides none.
      store.dispatch(
        itwFetchCredentialsCatalogue.success({
          ...catalogue,
          credentials: catalogue.credentials.map(credential => ({
            ...credential,
            authentic_sources: T_CATALOGUE.credentials[0].authentic_sources
          }))
        })
      );
      store.dispatch(itwFetchCatalogueTranslations.success(T_TRANSLATIONS));
      const fetchCatalogue = jest
        .spyOn(catalogueUtils, "fetchCredentialsCatalogue")
        .mockResolvedValue(catalogue);
      const fetchTranslations = jest
        .spyOn(catalogueUtils, "fetchCatalogueTranslations")
        .mockResolvedValue(T_TRANSLATIONS);
      const task = sagaMiddleware.run(watchItwCredentialsCatalogueSaga);
      const machine = mockedMachine.provide({
        actions: { onInit: onInitAction },
        guards: { hasCredentialIntroContent: hasCredentialIntroContentGuard }
      });
      const actor = createActor(machine, {
        input: { deps: testCredentialIssuanceDeps({ store }) }
      });
      try {
        // eID completion refreshes the catalogue after the wallet version changes.
        store.dispatch(itwFetchCredentialsCatalogue.request());
        actor.start();
        actor.send({
          type: "select-credential",
          credentialType: "mDL",
          mode: "issuance"
        });
        await waitForActor(actor, snapshot =>
          snapshot.matches(
            showsIntroduction
              ? "CredentialIntroduction"
              : "TrustFederationVerification"
          )
        );
        expect(fetchCatalogue).toHaveBeenCalledWith(getEnv("prod"), "1.0.0");
        expect(fetchCatalogue).toHaveBeenCalledTimes(1);
        expect(fetchTranslations).toHaveBeenCalledWith("1.0.0", catalogue, [
          "it"
        ]);
        expect(actor.getSnapshot().context.deps.itwVersion).toBe("1.0.0");
        expect(navigateToCredentialIntroductionScreen).toHaveBeenCalledTimes(
          showsIntroduction ? 1 : 0
        );
        expect(verifyTrustFederation).toHaveBeenCalledTimes(
          showsIntroduction ? 0 : 1
        );
      } finally {
        actor.stop();
        task.cancel();
        fetchCatalogue.mockRestore();
        fetchTranslations.mockRestore();
      }
    }
  );

  // The machine may be idle with a stale itwVersion from its input.
  // When the issuance flow actually starts, we must ensure the itwVersion is updated.
  // This test uses the real `onInit` implementation to catch regressions.
  it("initializes dependencies from the store when leaving the idle state", () => {
    jest
      .spyOn(envSelectors, "selectItwSpecsVersion")
      .mockReturnValueOnce("1.0.0");

    const deps = testCredentialIssuanceDeps({ itwVersion: "1.4.6" });
    const machineWithRealOnInit = mockedMachine.provide({
      actions: { onInit: onInitAction }
    });
    const actor = createActor(machineWithRealOnInit, { input: { deps } });

    actor.start();
    actor.send({
      type: "select-credential",
      credentialType: T_CREDENTIAL_TYPE,
      mode: "issuance"
    });

    expect(actor.getSnapshot().context.deps.itwVersion).toBe("1.0.0");
  });

  it("Should obtain a credential with a valid status assertion", async () => {
    hasValidWalletInstanceAttestation.mockImplementation(() => false);
    getWalletAttestation.mockImplementation(() =>
      Promise.resolve({ jwt: T_WIA })
    );
    requestCredential.mockImplementation(() =>
      Promise.resolve({
        clientId: T_CLIENT_ID,
        codeVerifier: T_CODE_VERIFIER,
        requestedCredential: T_REQUESTED_CREDENTIAL,
        evaluatedDcqlQuery: T_EVALUATED_DCQL_QUERY,
        issuerConf: T_ISSUER_CONFIG
      })
    );

    /** Start */

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    actor.send({
      type: "select-credential",
      credentialType: "MDL",
      mode: "issuance"
    });

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      credentialType: "MDL"
    });
    /** Obtaint a new WIA if not present or expired */

    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(1));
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
    await waitFor(() => expect(requestCredential).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      walletInstanceAttestation: { jwt: T_WIA },
      clientId: T_CLIENT_ID,
      codeVerifier: T_CODE_VERIFIER,
      requestedCredential: T_REQUESTED_CREDENTIAL,
      evaluatedDcqlQuery: T_EVALUATED_DCQL_QUERY,
      issuerConf: T_ISSUER_CONFIG
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([]));

    /** Start credential issuance */

    expect(navigateToTrustIssuerScreen).toHaveBeenCalledTimes(1);

    /** Obtain credential */

    obtainCredential.mockImplementation(() =>
      Promise.resolve({
        credentials: [
          { credential: "", metadata: ItwStoredCredentialsMocks.mdl }
        ],
        keyAttestations: T_KA
      })
    );

    obtainCredentialStatus.mockImplementation(() =>
      Promise.resolve([
        {
          credential: "",
          metadata: {
            ...ItwStoredCredentialsMocks.mdl,
            validity: T_VALIDITY
          }
        }
      ])
    );

    actor.send({
      type: "confirm-trust-data"
    });

    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Issuing]));

    // Step 1: get the access token
    const intermediateState1 = await waitForActor(actor, snapshot =>
      snapshot.matches({ Issuance: "ObtainingAccessToken" })
    );
    expect(intermediateState1.value).toStrictEqual({
      Issuance: "ObtainingAccessToken"
    });
    expect(obtainAccessToken).toHaveBeenCalledTimes(1);

    // Step 2: get the credential
    const intermediateState2 = await waitForActor(actor, snapshot =>
      snapshot.matches({ Issuance: "ObtainingCredential" })
    );
    expect(intermediateState2.value).toStrictEqual({
      Issuance: "ObtainingCredential"
    });
    expect(obtainCredential).toHaveBeenCalledTimes(1);

    // Step 3: get the status assertion
    const intermediateState3 = await waitForActor(actor, snapshot =>
      snapshot.matches({ Issuance: "ObtainingCredentialStatus" })
    );
    expect(intermediateState3.value).toStrictEqual({
      Issuance: "ObtainingCredentialStatus"
    });
    expect(obtainCredentialStatus).toHaveBeenCalledTimes(1);

    expect(actor.getSnapshot().value).toStrictEqual(
      "DisplayingCredentialPreview"
    );
    expect(actor.getSnapshot().context).toEqual(
      expect.objectContaining<Partial<Context>>({
        keyAttestations: T_KA,
        credentials: [
          {
            credential: "",
            metadata: {
              ...ItwStoredCredentialsMocks.mdl,
              validity: T_VALIDITY
            }
          }
        ]
      })
    );
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([]));
    expect(navigateToCredentialPreviewScreen).toHaveBeenCalledTimes(1);

    /** Store the credential */

    actor.send({
      type: "add-to-wallet"
    });

    await waitForActor(actor, snap => snap.matches("Completed"));
    expect(storeCredential).toHaveBeenCalledTimes(1);
    expect(navigateToWallet).toHaveBeenCalledTimes(1);
  });

  it("Should skip WIA obtainment if still valid", async () => {
    onInit.mockImplementation(() => ({
      walletInstanceAttestation: { jwt: T_WIA }
    }));
    hasValidWalletInstanceAttestation.mockImplementation(() => true);
    getWalletAttestation.mockImplementation(() =>
      Promise.resolve({ jwt: T_WIA })
    );
    requestCredential.mockImplementation(() =>
      Promise.resolve({
        clientId: T_CLIENT_ID,
        codeVerifier: T_CODE_VERIFIER,
        requestedCredential: T_REQUESTED_CREDENTIAL,
        evaluatedDcqlQuery: T_EVALUATED_DCQL_QUERY,
        issuerConf: T_ISSUER_CONFIG
      })
    );

    /** Start */

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context).toStrictEqual<Context>({
      ...InitialContext,
      deps: T_DEPS
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    actor.send({
      type: "select-credential",
      credentialType: "MDL",
      mode: "issuance"
    });

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      credentialType: "MDL",
      walletInstanceAttestation: { jwt: T_WIA }
    });
    /** Obtaint a new WIA if not present or expired */

    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(0));
    await waitFor(() =>
      expect(storeWalletInstanceAttestation).not.toHaveBeenCalledWith(
        expect.objectContaining({
          context: expect.objectContaining({
            walletInstanceAttestation: { jwt: T_WIA }
          })
        }),
        undefined
      )
    );
    expect(actor.getSnapshot().value).toStrictEqual("DisplayingTrustIssuer");
  });

  it("Should not store the credential if the user closes the issuance", () => {
    /**
     * Initial part is the same as the previous test, we can start from the
     * preview
     */

    const initialSnapshot: MachineSnapshot = createActor(mockedMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();

    const snapshot = _.merge(undefined, initialSnapshot, {
      value: "DisplayingCredentialPreview",
      context: {
        credentials: [
          { credential: "", metadata: ItwStoredCredentialsMocks.mdl }
        ]
      }
    });

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    expect(actor.getSnapshot().value).toStrictEqual(
      "DisplayingCredentialPreview"
    );
    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      credentials: [{ credential: "", metadata: ItwStoredCredentialsMocks.mdl }]
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([]));

    actor.send({
      type: "close"
    });

    expect(actor.getSnapshot().value).toStrictEqual("Completed");
    expect(storeCredential).toHaveBeenCalledTimes(0);
    expect(navigateToWallet).toHaveBeenCalledTimes(0);
    expect(closeIssuance).toHaveBeenCalledTimes(1);
  });
  // TODO: SIW-2947 Fix this test

  /*  it("Should go to failure if wallet instance attestation obtainment fails", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    /!**
     * Initialize wallet and start credential issuance
     *!/

    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    getWalletAttestation.mockImplementation(
      () =>
        new Promise((__, reject) =>
          setTimeout(() => reject("SOME FAILURE"), 10)
        )
    );

    actor.send({
      type: "select-credential",
      credentialType: "MDL",
      mode: "issuance"
    });

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual(
        "TrustFederationVerification"
      )
    );

    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual(
        "ObtainingWalletInstanceAttestation"
      )
    );

    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      credentialType: "MDL"
    });
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    expect(navigateToTrustIssuerScreen).toHaveBeenCalledTimes(0);
    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(requestCredential).toHaveBeenCalledTimes(0));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("Failure")
    );
    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      failure: {
        type: CredentialIssuanceFailureType.UNEXPECTED,
        reason: "SOME FAILURE"
      }
    });

    actor.send({
      type: "close"
    });

    expect(actor.getSnapshot().value).toStrictEqual("Failure");
    expect(closeIssuance).toHaveBeenCalledTimes(1);
  }); */

  it("Should go to failure if credential request fails", async () => {
    onInit.mockImplementation(() => ({
      walletInstanceAttestation: { jwt: T_WIA }
    }));
    hasValidWalletInstanceAttestation.mockImplementation(() => true);

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));

    /** Initialize wallet and start credential issuance */

    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    requestCredential.mockImplementation(
      () =>
        new Promise((__, reject) =>
          setTimeout(() => reject("SOME FAILURE"), 10)
        )
    );

    actor.send({
      type: "select-credential",
      credentialType: "MDL",
      mode: "issuance"
    });

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    expect(actor.getSnapshot().value).toStrictEqual("RequestingCredential");

    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("RequestingCredential")
    );
    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      credentialType: "MDL"
    });
    expect(navigateToTrustIssuerScreen).toHaveBeenCalledTimes(0);
    await waitFor(() => expect(getWalletAttestation).toHaveBeenCalledTimes(0));
    await waitFor(() => expect(requestCredential).toHaveBeenCalledTimes(1));

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("Failure")
    );
    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      failure: {
        type: CredentialIssuanceFailureType.UNEXPECTED,
        reason: "SOME FAILURE"
      }
    });

    actor.send({
      type: "close"
    });

    expect(actor.getSnapshot().value).toStrictEqual("Failure");
    expect(closeIssuance).toHaveBeenCalledTimes(1);
  });

  it("Should close the issuance if the user does not confirm trust issuer data", () => {
    /**
     * Initial part is the same as the previous test, we can start from the
     * preview
     */

    const initialSnapshot: MachineSnapshot = createActor(mockedMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(initialSnapshot, {
      value: "DisplayingTrustIssuer"
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    expect(actor.getSnapshot().value).toStrictEqual("DisplayingTrustIssuer");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([]));

    actor.send({
      type: "close"
    });

    expect(actor.getSnapshot().value).toStrictEqual("Completed");
    expect(closeIssuance).toHaveBeenCalledTimes(1);
  });

  it("Should go to failure if credential issaunce fails", async () => {
    /**
     * Initial part is the same as the previous test, we can start from the
     * preview
     */

    const initialSnapshot: MachineSnapshot = createActor(mockedMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(initialSnapshot, {
      value: "DisplayingTrustIssuer"
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    expect(actor.getSnapshot().value).toStrictEqual("DisplayingTrustIssuer");
    expect(actor.getSnapshot().tags).toStrictEqual(new Set([]));

    obtainCredential.mockImplementation(() => Promise.reject("SOME FAILURE"));

    actor.send({
      type: "confirm-trust-data"
    });

    const intermediateSnapshot = await waitForActor(actor, s =>
      s.matches({
        Issuance: "ObtainingCredential"
      })
    );
    expect(intermediateSnapshot.tags).toStrictEqual(new Set([ItwTags.Issuing]));
    expect(obtainAccessToken).toHaveBeenCalledTimes(1);
    expect(obtainCredential).toHaveBeenCalledTimes(1);
    expect(obtainCredentialStatus).not.toHaveBeenCalled();

    expect(actor.getSnapshot().value).toStrictEqual("Failure");
    expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
      failure: {
        type: CredentialIssuanceFailureType.UNEXPECTED,
        reason: "SOME FAILURE"
      }
    });

    actor.send({
      type: "close"
    });

    expect(actor.getSnapshot().value).toStrictEqual("Failure");
    expect(closeIssuance).toHaveBeenCalledTimes(1);
  });

  it("Should navigate to the next screen if mode is 'reissaunce'", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    isSkipNavigation.mockImplementation(() => false);

    requestCredential.mockImplementation(
      () =>
        new Promise(resolve =>
          setTimeout(
            () =>
              resolve({
                clientId: T_CLIENT_ID,
                codeVerifier: T_CODE_VERIFIER,
                requestedCredential: T_REQUESTED_CREDENTIAL,
                evaluatedDcqlQuery: T_EVALUATED_DCQL_QUERY,
                issuerConf: T_ISSUER_CONFIG
              }),
            10
          )
        )
    );

    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    actor.send({
      type: "select-credential",
      credentialType: "MDL",
      mode: "reissuance"
    });

    await waitFor(() => expect(onInit).toHaveBeenCalledTimes(1));

    await waitFor(() => expect(verifyTrustFederation).toHaveBeenCalledTimes(1));

    expect(navigateToTrustIssuerScreen).toHaveBeenCalledTimes(1);

    await waitFor(() =>
      expect(actor.getSnapshot().value).toStrictEqual("DisplayingTrustIssuer")
    );
  });

  it("should not call navigateToExtendedLoadingScreen before 5000ms in TrustFederationVerification state", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    requestCredential.mockImplementation(
      () =>
        new Promise(resolve =>
          setTimeout(
            () =>
              resolve({
                clientId: T_CLIENT_ID,
                codeVerifier: T_CODE_VERIFIER,
                requestedCredential: T_REQUESTED_CREDENTIAL,
                evaluatedDcqlQuery: T_EVALUATED_DCQL_QUERY,
                issuerConf: T_ISSUER_CONFIG
              }),
            10
          )
        )
    );
    verifyTrustFederation.mockImplementation(() => Promise.resolve());

    actor.start();
    actor.send({
      type: "select-credential",
      credentialType: "MDL",
      mode: "issuance"
    });

    await waitForActor(actor, snapshot =>
      snapshot.matches("TrustFederationVerification")
    );

    jest.advanceTimersByTime(4000);

    expect(navigateToTrustIssuerScreen).toHaveBeenCalledTimes(0);
  });

  it("should call navigateToExtendedLoadingScreen once after 5000ms in TrustFederationVerification state", async () => {
    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    requestCredential.mockImplementation(
      () =>
        new Promise(resolve =>
          setTimeout(
            () =>
              resolve({
                clientId: T_CLIENT_ID,
                codeVerifier: T_CODE_VERIFIER,
                requestedCredential: T_REQUESTED_CREDENTIAL,
                evaluatedDcqlQuery: T_EVALUATED_DCQL_QUERY,
                issuerConf: T_ISSUER_CONFIG
              }),
            10
          )
        )
    );
    verifyTrustFederation.mockImplementation(
      () => new Promise(resolve => setTimeout(() => resolve({}), 6000))
    );

    actor.start();

    actor.send({
      type: "select-credential",
      credentialType: "MDL",
      mode: "issuance"
    });

    await waitForActor(actor, snapshot =>
      snapshot.matches("TrustFederationVerification")
    );

    jest.advanceTimersByTime(5000);

    expect(actor.getSnapshot().tags).toStrictEqual(new Set([ItwTags.Loading]));
    await waitFor(() =>
      expect(navigateToTrustIssuerScreen).toHaveBeenCalledTimes(1)
    );
  });

  it("should navigate to the introduction screen if the catalogue contains the Auth Source user information", async () => {
    isEidExpired.mockImplementation(() => false);
    hasValidWalletInstanceAttestation.mockImplementation(() => true);
    hasCredentialIntroContent.mockImplementation(() => true);

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();

    actor.send({
      type: "select-credential",
      credentialType: "education_degree",
      mode: "issuance"
    });

    await waitForActor(actor, snapshot =>
      snapshot.matches("CredentialIntroduction")
    );
    expect(navigateToCredentialIntroductionScreen).toHaveBeenCalledTimes(1);
  });

  it("should clear the selected credential when leaving the introduction screen", async () => {
    hasValidWalletInstanceAttestation.mockImplementation(() => true);
    hasCredentialIntroContent.mockImplementation(() => true);

    const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
    actor.start();
    actor.send({
      type: "select-credential",
      credentialType: "education_degree",
      mode: "issuance"
    });

    await waitForActor(actor, snapshot =>
      snapshot.matches("CredentialIntroduction")
    );

    actor.send({ type: "back" });

    expect(actor.getSnapshot().value).toStrictEqual("Idle");
    expect(actor.getSnapshot().context.credentialType).toBeUndefined();
    expect(navigateToCardOnboardingScreen).not.toHaveBeenCalled();
  });

  describe("Credential Offer flow", () => {
    it("Should process a credential offer and populate the resolved offer in context", async () => {
      processCredentialOffer.mockResolvedValue({
        ...T_RESOLVED_CREDENTIAL_OFFER,
        credentialType: T_CREDENTIAL_TYPE,
        issuerConf: T_ISSUER_CONFIG
      });
      hasValidWalletInstanceAttestation.mockImplementation(() => true);
      hasCredentialIntroContent.mockImplementation(() => false);

      const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
      actor.start();

      expect(actor.getSnapshot().value).toStrictEqual("Idle");

      actor.send({
        type: "start-credential-offer",
        itwCredentialOfferUri: T_OFFER_URI
      });

      expect(onInit).toHaveBeenCalledTimes(1);
      expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
        credentialOfferUri: T_OFFER_URI,
        mode: "issuance"
      });

      await waitFor(() =>
        expect(processCredentialOffer).toHaveBeenCalledTimes(1)
      );

      await waitForActor(actor, snapshot =>
        snapshot.matches("CredentialOfferResolved")
      );

      expect(actor.getSnapshot().context).toMatchObject<Partial<Context>>({
        credentialType: T_CREDENTIAL_TYPE,
        credentialOfferUri: T_OFFER_URI,
        issuerConf: T_ISSUER_CONFIG
      });
      expect(actor.getSnapshot().context.resolvedCredentialOffer).toBeDefined();
    });

    it("Should resolve a credential offer without navigating away when the wallet is not valid", async () => {
      onInit.mockImplementation(() => ({
        isWalletValid: false,
        isItWalletValid: false,
        walletInstanceAttestation: undefined
      }));
      processCredentialOffer.mockResolvedValue({
        ...T_RESOLVED_CREDENTIAL_OFFER,
        credentialType: T_CREDENTIAL_TYPE,
        issuerConf: T_ISSUER_CONFIG
      });

      const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
      actor.start();

      actor.send({
        type: "start-credential-offer",
        itwCredentialOfferUri: T_OFFER_URI
      });

      await waitForActor(actor, snapshot =>
        snapshot.matches("CredentialOfferResolved")
      );

      // The wallet activation prompt is rendered by the intro screen, so the
      // machine must not drive any navigation here.
      expect(actor.getSnapshot().context.resolvedCredentialOffer).toBeDefined();
      expect(navigateToCredentialIntroductionScreen).not.toHaveBeenCalled();
      expect(navigateToTrustIssuerScreen).not.toHaveBeenCalled();
    });

    it("Should pass the resolved credential offer to the credential request", async () => {
      processCredentialOffer.mockResolvedValue({
        ...T_RESOLVED_CREDENTIAL_OFFER,
        credentialType: T_CREDENTIAL_TYPE,
        issuerConf: T_ISSUER_CONFIG
      });
      hasValidWalletInstanceAttestation.mockImplementation(() => true);
      hasCredentialIntroContent.mockImplementation(() => true);
      verifyTrustFederation.mockImplementation(() => Promise.resolve());
      requestCredential.mockImplementation(() =>
        Promise.resolve({
          clientId: T_CLIENT_ID,
          codeVerifier: T_CODE_VERIFIER,
          requestedCredential: T_REQUESTED_CREDENTIAL,
          issuerConf: T_ISSUER_CONFIG
        })
      );

      const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
      actor.start();

      actor.send({
        type: "start-credential-offer",
        itwCredentialOfferUri: T_OFFER_URI
      });

      await waitForActor(actor, snapshot =>
        snapshot.matches("CredentialOfferResolved")
      );

      actor.send({ type: "confirm-credential-offer" });

      await waitFor(() => expect(requestCredential).toHaveBeenCalledTimes(1));
      expect(requestCredential).toHaveBeenCalledWith(
        expect.objectContaining({
          input: expect.objectContaining({
            credentialType: T_CREDENTIAL_TYPE,
            resolvedCredentialOffer: T_RESOLVED_CREDENTIAL_OFFER,
            issuerConf: T_ISSUER_CONFIG
          })
        })
      );
      expect(navigateToCredentialIntroductionScreen).not.toHaveBeenCalled();
    });

    it("Should resume the resolved credential offer after eID activation", async () => {
      onInit
        .mockImplementationOnce(() => ({
          isWalletValid: false,
          isItWalletValid: false,
          walletInstanceAttestation: undefined
        }))
        .mockImplementationOnce(() => ({
          isWalletValid: true,
          isItWalletValid: true,
          walletInstanceAttestation: { jwt: T_WIA }
        }));
      processCredentialOffer.mockResolvedValue({
        ...T_RESOLVED_CREDENTIAL_OFFER,
        credentialType: T_CREDENTIAL_TYPE,
        issuerConf: T_ISSUER_CONFIG
      });
      hasValidWalletInstanceAttestation.mockImplementation(() => true);
      hasCredentialIntroContent.mockImplementation(() => true);
      verifyTrustFederation.mockImplementation(() => Promise.resolve());
      requestCredential.mockImplementation(() =>
        Promise.resolve({
          clientId: T_CLIENT_ID,
          codeVerifier: T_CODE_VERIFIER,
          requestedCredential: T_REQUESTED_CREDENTIAL,
          issuerConf: T_ISSUER_CONFIG
        })
      );

      const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
      actor.start();

      actor.send({
        type: "start-credential-offer",
        itwCredentialOfferUri: T_OFFER_URI
      });

      await waitForActor(actor, snapshot =>
        snapshot.matches("CredentialOfferResolved")
      );

      actor.send({ type: "confirm-credential-offer" });

      await waitFor(() => expect(requestCredential).toHaveBeenCalledTimes(1));
      expect(onInit).toHaveBeenCalledTimes(2);
      expect(requestCredential).toHaveBeenCalledWith(
        expect.objectContaining({
          input: expect.objectContaining({
            credentialType: T_CREDENTIAL_TYPE,
            walletInstanceAttestation: T_WIA,
            resolvedCredentialOffer: T_RESOLVED_CREDENTIAL_OFFER,
            skipMdocIssuance: false,
            issuerConf: T_ISSUER_CONFIG
          })
        })
      );
      expect(navigateToCredentialIntroductionScreen).not.toHaveBeenCalled();
    });

    it("Should keep the resolved credential offer when eID renewal is needed", async () => {
      processCredentialOffer.mockResolvedValue({
        ...T_RESOLVED_CREDENTIAL_OFFER,
        credentialType: T_CREDENTIAL_TYPE,
        issuerConf: T_ISSUER_CONFIG
      });
      isEidExpired.mockImplementation(() => true);

      const actor = createActor(mockedMachine, { input: { deps: T_DEPS } });
      actor.start();

      actor.send({
        type: "start-credential-offer",
        itwCredentialOfferUri: T_OFFER_URI
      });

      await waitForActor(actor, snapshot =>
        snapshot.matches("CredentialOfferResolved")
      );

      actor.send({ type: "confirm-credential-offer" });

      await waitFor(() =>
        expect(navigateToEidVerificationExpiredScreen).toHaveBeenCalledTimes(1)
      );
      expect(actor.getSnapshot().context.resolvedCredentialOffer).toStrictEqual(
        T_RESOLVED_CREDENTIAL_OFFER
      );
    });
  });

  it("Should wait for session refresh then retry the credential request", async () => {
    isSessionExpired.mockImplementationOnce(() => true);
    obtainCredential.mockImplementationOnce(() => Promise.reject({}));
    obtainCredential.mockImplementationOnce(() =>
      Promise.resolve({
        credentials: [
          { credential: "", metadata: ItwStoredCredentialsMocks.mdl }
        ],
        keyAttestations: T_KA
      })
    );

    const initialSnapshot = createActor(mockedMachine, {
      input: { deps: T_DEPS }
    }).getSnapshot();

    const snapshot: MachineSnapshot = _.merge(initialSnapshot, {
      value: "DisplayingTrustIssuer"
    } as MachineSnapshot);

    const actor = createActor(mockedMachine, {
      snapshot,
      input: { deps: T_DEPS }
    });
    actor.start();

    actor.send({ type: "confirm-trust-data" });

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
        Issuance: "ObtainingCredentialStatus"
      })
    );
    expect(intermediateSnapshot2.value).toEqual({
      Issuance: "ObtainingCredentialStatus"
    });
    expect(intermediateSnapshot2.context).toMatchObject<Partial<Context>>({
      credentials: [
        { credential: "", metadata: ItwStoredCredentialsMocks.mdl }
      ],
      keyAttestations: T_KA
    });
  });
});
