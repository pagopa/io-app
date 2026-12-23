import { deleteKey } from "@io-app/expo-crypto";
import { Errors } from "@pagopa/io-react-native-wallet";

import { Env } from "../environment";
import {
  getKeyAttestation,
  registerWalletInstance
} from "../itwAttestationUtils";
import {
  deleteIntegrityHardwareKey,
  generateIntegrityHardwareKeyTag
} from "../itwIntegrityUtils";
import { getIoWallet } from "../itwIoWallet";

jest.mock("@io-app/expo-crypto", () => ({
  deleteKey: jest.fn(() => Promise.resolve())
}));
jest.mock("../itwIoWallet", () => ({ getIoWallet: jest.fn() }));
jest.mock("../itwIntegrityUtils", () => ({
  deleteIntegrityHardwareKey: jest.fn(() => Promise.resolve()),
  generateIntegrityHardwareKeyTag: jest.fn(),
  getIntegrityContext: jest.fn((hardwareKeyTag: string) => ({
    getHardwareKeyTag: () => hardwareKeyTag
  }))
}));
jest.mock("../itwCryptoContextUtils", () => ({
  createKeyAttestationCryptoContextFor: jest.fn((keyTag: string) => keyTag)
}));

const env = { WALLET_PROVIDER_BASE_URL: "https://wallet.example.com" } as Env;

const serviceUnavailableError = new Errors.WalletProviderResponseError({
  message: "Service Unavailable",
  reason: { status: 503, title: "Service Unavailable" },
  statusCode: 503
});

const createWalletInstance = jest.fn();
const getAttestation = jest.fn();

describe("itwAttestationUtils retry", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    (getIoWallet as jest.Mock).mockReturnValue({
      WalletInstance: { createWalletInstance },
      KeyAttestation: { isSupported: true, getAttestation }
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("should register the wallet instance with a new hardware key on each attempt", async () => {
    (generateIntegrityHardwareKeyTag as jest.Mock)
      .mockResolvedValueOnce("first-key")
      .mockResolvedValueOnce("second-key");
    createWalletInstance
      .mockRejectedValueOnce(serviceUnavailableError)
      .mockResolvedValueOnce("second-key");

    const result = registerWalletInstance(env, "1.4.6", "token");
    await jest.runAllTimersAsync();

    await expect(result).resolves.toBe("second-key");
    const usedKeyTags = createWalletInstance.mock.calls.map(
      ([{ integrityContext }]) => integrityContext.getHardwareKeyTag()
    );
    expect(usedKeyTags).toEqual(["first-key", "second-key"]);
    expect(deleteIntegrityHardwareKey).toHaveBeenCalledTimes(1);
    expect(deleteIntegrityHardwareKey).toHaveBeenCalledWith("first-key");
  });

  it("should delete the hardware key and throw the registration error when the last attempt fails", async () => {
    (generateIntegrityHardwareKeyTag as jest.Mock).mockResolvedValue("key");
    (deleteIntegrityHardwareKey as jest.Mock).mockRejectedValue(
      new Error("deletion failed")
    );
    createWalletInstance.mockRejectedValue(serviceUnavailableError);

    const result = registerWalletInstance(env, "1.4.6", "token");
    result.catch(() => undefined);
    await jest.runAllTimersAsync();

    await expect(result).rejects.toBe(serviceUnavailableError);
    expect(deleteIntegrityHardwareKey).toHaveBeenCalledTimes(
      createWalletInstance.mock.calls.length
    );
  });

  it("should delete the keys to attest before retrying the key attestation", async () => {
    getAttestation
      .mockRejectedValueOnce(serviceUnavailableError)
      .mockResolvedValueOnce({ attestation: "key-attestation" });

    const result = getKeyAttestation(
      env,
      "1.4.6",
      ["key-1", "key-2"],
      "hardware-key",
      "token"
    );
    await jest.runAllTimersAsync();

    await expect(result).resolves.toBe("key-attestation");
    expect(getAttestation).toHaveBeenCalledTimes(2);
    expect(deleteKey).toHaveBeenCalledTimes(2);
    expect(deleteKey).toHaveBeenCalledWith("key-1");
    expect(deleteKey).toHaveBeenCalledWith("key-2");
    expect((deleteKey as jest.Mock).mock.invocationCallOrder[0]).toBeLessThan(
      getAttestation.mock.invocationCallOrder[1]
    );
  });
});
