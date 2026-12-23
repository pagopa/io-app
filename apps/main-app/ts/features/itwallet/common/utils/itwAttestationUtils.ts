import { deleteKey } from "@io-app/expo-crypto";
import { type ItwVersion } from "@pagopa/io-react-native-wallet";

import { getAppVersion } from "../../../../utils/appVersion";
import { assert } from "../../../../utils/assert";
import { createItWalletFetch } from "../../api/client";
import { WALLET_SOLUTION_ID } from "./constants";
import { Env } from "./environment.ts";
import {
  createLocalSignerFor,
  generateKeyToAttest,
  regenerateCryptoKey,
  WIA_KEYTAG
} from "./itwCryptoContextUtils";
import {
  deleteIntegrityHardwareKey,
  generateIntegrityHardwareKeyTag,
  getIntegrityContext
} from "./itwIntegrityUtils";
import { getIoWallet } from "./itwIoWallet";
import { withWalletRetry } from "./itwRetryUtils";
import { WalletInstanceAttestations } from "./itwTypesUtils.ts";

/**
 * Register a new wallet instance bound to a newly generated integrity hardware
 * key. Temporary Wallet Provider errors are retried with a new nonce and a new
 * hardware key, since on iOS an App Attest key can be attested only once.
 *
 * @param env - The environment to use for the wallet provider base URL
 * @param itwVersion - IT-Wallet technical specs version
 * @param sessionToken - The session token to use for the API calls
 * @param options - Options to specify if the registration is for a renewal or
 *   not
 * @returns The hardware key tag of the registered wallet instance, to be
 *   persisted
 */
export const registerWalletInstance = async (
  { WALLET_PROVIDER_BASE_URL }: Env,
  itwVersion: ItwVersion,
  sessionToken: string,
  options?: { isRenewal?: boolean }
): Promise<string> => {
  const ioWallet = getIoWallet(itwVersion);
  // This must be used only for API calls mediated through our backend which are related to the wallet instance only
  const appFetch = createItWalletFetch(
    sessionToken,
    WALLET_PROVIDER_BASE_URL,
    WALLET_PROVIDER_BASE_URL
  );

  return withWalletRetry(async () => {
    const hardwareKeyTag = await generateIntegrityHardwareKeyTag();
    try {
      await ioWallet.WalletInstance.createWalletInstance({
        integrityContext: getIntegrityContext(hardwareKeyTag),
        walletProviderBaseUrl: WALLET_PROVIDER_BASE_URL,
        isRenewal: options?.isRenewal,
        appFetch
      });
      return hardwareKeyTag;
    } catch (error) {
      // The key tag of a failed attempt is discarded, so its key would be left
      // orphaned. A failed deletion must not hide the registration error.
      await deleteIntegrityHardwareKey(hardwareKeyTag).catch(() => undefined);
      throw error;
    }
  });
};

/**
 * Getter for the wallet attestation binded to the wallet instance created with
 * the given hardwareKeyTag.
 *
 * @param env - The environment to use for the wallet provider base URL
 * @param itwVersion - IT-Wallet technical specs version
 * @param hardwareKeyTag - The hardware key tag of the wallet instance
 * @param sessionToken - The session token to use for the API calls
 * @returns The wallet attestation in multiple formats
 */
export const getWalletInstanceAttestation = async (
  { WALLET_PROVIDER_BASE_URL }: Env,
  itwVersion: ItwVersion,
  hardwareKeyTag: string,
  sessionToken: string
): Promise<WalletInstanceAttestations> => {
  const ioWallet = getIoWallet(itwVersion);
  const integrityContext = getIntegrityContext(hardwareKeyTag);
  const wiaSigner = createLocalSignerFor(WIA_KEYTAG);
  const appFetch = createItWalletFetch(
    sessionToken,
    WALLET_PROVIDER_BASE_URL,
    WALLET_PROVIDER_BASE_URL
  );

  const attestations = await withWalletRetry(async () => {
    await regenerateCryptoKey(WIA_KEYTAG);
    return ioWallet.WalletInstanceAttestation.getAttestation(
      {
        walletSolutionId: WALLET_SOLUTION_ID,
        walletProviderBaseUrl: WALLET_PROVIDER_BASE_URL,
        walletSolutionVersion: getAppVersion()
      },
      {
        wiaSigner,
        integrityContext,
        appFetch
      }
    );
  });

  return attestations.reduce(
    (acc, { format, attestation }) => ({
      ...acc,
      [format]: attestation
    }),
    {} as WalletInstanceAttestations
  );
};

/**
 * Checks if the Wallet Instance Attestation needs to be requested by checking
 * the expiry date
 *
 * @param itwVersion - IT-Wallet technical specs version
 * @param attestation - The Wallet Instance Attestation to validate
 * @returns True if the Wallet Instance Attestation is expired or not present
 */
export const isWalletInstanceAttestationValid = (
  itwVersion: ItwVersion,
  attestation: string
): boolean => {
  const ioWallet = getIoWallet(itwVersion);
  // To keep things simple we store the old and new attestation under the same key,
  // so we might end up with a valid old attestation for the new flow.
  // We let decoding fail and catch the error to force the correct attestation to be fetched again.
  try {
    const decoded = ioWallet.WalletInstanceAttestation.decode(attestation);
    const expiryDate = new Date(decoded.exp * 1000);
    const now = new Date();
    return now < expiryDate;
  } catch {
    return false;
  }
};

/**
 * Checks if the Wallet Instance Attestation was issued for the given specs
 * version, regardless of its expiry date. Since each specs version has its own
 * attestation format, this tells which specs the Wallet Instance belongs to.
 *
 * @param itwVersion - IT-Wallet technical specs version
 * @param attestation - The Wallet Instance Attestation to check
 * @returns True if the attestation can be decoded with the given specs version
 */
export const isWalletInstanceAttestationForSpecs = (
  itwVersion: ItwVersion,
  attestation: string
): boolean => {
  try {
    getIoWallet(itwVersion).WalletInstanceAttestation.decode(attestation);
    return true;
  } catch {
    return false;
  }
};

/**
 * Get the wallet instance status from the Wallet Provider. This operation is
 * more lightweight than getting a new attestation to check the status.
 *
 * @param env - The environment to use for the wallet provider base URL
 * @param itwVersion - IT-Wallet technical specs version
 * @param hardwareKeyTag The hardware key tag used to create the wallet instance
 * @param sessionToken The session token to use for the API calls
 */
export const getWalletInstanceStatus = (
  { WALLET_PROVIDER_BASE_URL }: Env,
  itwVersion: ItwVersion,
  hardwareKeyTag: string,
  sessionToken: string
) =>
  withWalletRetry(() =>
    getIoWallet(itwVersion).WalletInstance.getWalletInstanceStatus({
      id: hardwareKeyTag,
      walletProviderBaseUrl: WALLET_PROVIDER_BASE_URL,
      appFetch: createItWalletFetch(
        sessionToken,
        WALLET_PROVIDER_BASE_URL,
        WALLET_PROVIDER_BASE_URL
      )
    })
  );

/**
 * Get the current wallet instance status from the Wallet Provider. This
 * operation will check the wallet instance status based on the current fiscal
 * code of the user.
 *
 * @param env - The environment to use for the wallet provider base URL
 * @param itwVersion - IT-Wallet technical specs version
 * @param sessionToken The session token to use for the API calls
 * @throws Error if the wallet instance status retrieval fails
 */
export const getCurrentWalletInstanceStatus = (
  { WALLET_PROVIDER_BASE_URL }: Env,
  itwVersion: ItwVersion,
  sessionToken: string
) => {
  const ioWallet = getIoWallet(itwVersion);

  return withWalletRetry(() =>
    ioWallet.WalletInstance.getCurrentWalletInstanceStatus({
      walletProviderBaseUrl: WALLET_PROVIDER_BASE_URL,
      appFetch: createItWalletFetch(
        sessionToken,
        WALLET_PROVIDER_BASE_URL,
        WALLET_PROVIDER_BASE_URL
      )
    })
  );
};

export const getKeyAttestation = async (
  { WALLET_PROVIDER_BASE_URL }: Env,
  itwVersion: ItwVersion,
  keyTags: ReadonlyArray<string>,
  hardwareKeyTag: string,
  sessionToken: string
) => {
  const { KeyAttestation } = getIoWallet(itwVersion);

  assert(
    KeyAttestation.isSupported,
    `Key Attestation is not supported by IT-Wallet v${itwVersion}`
  );

  const integrityContext = getIntegrityContext(hardwareKeyTag);
  const appFetch = createItWalletFetch(
    sessionToken,
    WALLET_PROVIDER_BASE_URL,
    WALLET_PROVIDER_BASE_URL
  );

  const { attestation } = await withWalletRetry(
    async () => {
      const challenge = await KeyAttestation.getChallenge(
        { walletProviderBaseUrl: WALLET_PROVIDER_BASE_URL },
        { appFetch }
      );

      const keysToAttest = await Promise.all(
        keyTags.map(keyTag => generateKeyToAttest(keyTag, challenge))
      );

      return await KeyAttestation.getAttestation(
        {
          walletSolutionId: WALLET_SOLUTION_ID,
          walletProviderBaseUrl: WALLET_PROVIDER_BASE_URL,
          walletSolutionVersion: getAppVersion()
        },
        {
          challenge,
          keysToAttest,
          integrityContext,
          appFetch
        }
      );
    },
    {
      // Keys must be generated again with the new nonce, and generating a key
      // with an existing tag fails on iOS
      onRetry: () =>
        Promise.all(
          keyTags.map(keyTag => deleteKey(keyTag).catch(() => undefined))
        )
    }
  );

  return attestation;
};
