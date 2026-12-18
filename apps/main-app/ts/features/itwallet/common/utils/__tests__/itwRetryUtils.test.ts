import { Errors } from "@pagopa/io-react-native-wallet";

import {
  isRetryableWalletProviderError,
  WALLET_PROVIDER_MAX_ATTEMPTS,
  withWalletProviderRetry
} from "../itwRetryUtils";

const walletProviderError = (statusCode: number) =>
  new Errors.WalletProviderResponseError({
    message: "Wallet Provider error",
    reason: { status: statusCode, title: "Error" },
    statusCode
  });

describe("isRetryableWalletProviderError", () => {
  test.each([
    { name: "429", error: walletProviderError(429), expected: true },
    { name: "503", error: walletProviderError(503), expected: true },
    { name: "403", error: walletProviderError(403), expected: false },
    { name: "500", error: walletProviderError(500), expected: false },
    { name: "generic error", error: new Error("503"), expected: false }
  ])("should return $expected for $name", ({ error, expected }) => {
    expect(isRetryableWalletProviderError(error)).toBe(expected);
  });
});

describe("withWalletProviderRetry", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const run = async <T>(operation: (attempt: number) => Promise<T>) => {
    const result = withWalletProviderRetry(operation);
    // Avoid unhandled rejections while the timers are advanced
    result.catch(() => undefined);
    await jest.runAllTimersAsync();
    return result;
  };

  test.each([{ statusCode: 429 }, { statusCode: 503 }])(
    "should retry the whole operation on $statusCode and return the first success",
    async ({ statusCode }) => {
      const operation = jest
        .fn()
        .mockRejectedValueOnce(walletProviderError(statusCode))
        .mockResolvedValueOnce("ok");

      await expect(run(operation)).resolves.toBe("ok");
      expect(operation).toHaveBeenNthCalledWith(1, 0);
      expect(operation).toHaveBeenNthCalledWith(2, 1);
    }
  );

  it("should throw the last error after the maximum number of attempts", async () => {
    const error = walletProviderError(503);
    const operation = jest.fn().mockRejectedValue(error);

    await expect(run(operation)).rejects.toBe(error);
    expect(operation).toHaveBeenCalledTimes(WALLET_PROVIDER_MAX_ATTEMPTS);
  });

  test.each([
    { name: "403 (invalid nonce)", error: walletProviderError(403) },
    { name: "a generic error", error: new Error("network") }
  ])("should not retry on $name", async ({ error }) => {
    const operation = jest.fn().mockRejectedValue(error);

    await expect(run(operation)).rejects.toBe(error);
    expect(operation).toHaveBeenCalledTimes(1);
  });
});
