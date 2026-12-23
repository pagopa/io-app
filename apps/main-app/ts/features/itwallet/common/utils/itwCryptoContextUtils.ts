import {
  deleteKey,
  generate,
  getPublicKeyFixed,
  sign
} from "@io-app/expo-crypto";
import { getAttestation as getAttestationIntegrity } from "@pagopa/io-react-native-integrity";
import { thumbprint } from "@pagopa/io-react-native-jwt";
import {
  type KeyAttestation,
  type LocalKeySigner
} from "@pagopa/io-react-native-wallet";
import { Platform } from "react-native";

// Key tags
export const WIA_KEYTAG = "WIA_KEYTAG";
export const DPOP_KEYTAG = "DPOP_KEYTAG";

export const regenerateCryptoKey = (keyTag: string) =>
  deleteKey(keyTag)
    .catch(() => null)
    // `finally` awaits a returned thenable, so key generation is not fire-and-forget
    // oxlint-disable-next-line typescript/no-misused-promises
    .finally(() => generate(keyTag));

/**
 * Create a {@link LocalKeySigner} bound to a key pair stored in the device's
 * keystore. The key pair is supposed to exist already, identified by the
 * provided key tag.
 *
 * @param keyTag - The tag to reference the cryptographic key
 * @returns The signer
 */
export const createLocalSignerFor = (keyTag: string): LocalKeySigner => ({
  kind: "LOCAL",
  keyTag,
  getPublicKey: async () => {
    const jwk = await getPublicKeyFixed(keyTag);
    // Hardware-backed keys have no KID, by convention the key thumbprint is used
    return { ...jwk, kid: await thumbprint(jwk) };
  },
  sign: value => sign(value, keyTag)
});

/**
 * Generate a key pair to include in a Key Attestation request. On Android the
 * key is generated together with its hardware attestation.
 *
 * @param keyTag - The tag to reference the cryptographic key
 * @param challenge - The challenge obtained from the Wallet Provider
 * @returns The key to attest
 */
export const generateKeyToAttest = (
  keyTag: string,
  challenge: string
): Promise<KeyAttestation.KeyToAttest> =>
  Platform.select({
    android: async () => {
      const attestation = await getAttestationIntegrity(challenge, keyTag);
      return { attestation, signer: createLocalSignerFor(keyTag) };
    },
    // No key attestation on iOS, only key pair creation
    ios: async () => {
      await generate(keyTag);
      return { signer: createLocalSignerFor(keyTag) };
    },
    default: () => {
      throw new Error("Unsupported platform");
    }
  })();
