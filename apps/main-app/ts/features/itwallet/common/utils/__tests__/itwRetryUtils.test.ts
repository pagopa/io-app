import { Errors } from "@pagopa/io-react-native-wallet";

import {
  isRetryableWalletProviderError,
  WALLET_PROVIDER_MAX_ATTEMPTS,
  withWalletRetry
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

describe("withWalletRetry", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const run = async <T>(
    operation: () => Promise<T>,
    options?: Parameters<typeof withWalletRetry>[1]
  ) => {
    const result = withWalletRetry(operation, options);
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
      expect(operation).toHaveBeenCalledTimes(2);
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

  test.each([
    { name: "a first-attempt success", errors: [], expectedCalls: 0 },
    {
      name: "a non-retryable error",
      errors: [walletProviderError(403)],
      expectedCalls: 0
    },
    {
      name: "a retryable error followed by a success",
      errors: [walletProviderError(503)],
      expectedCalls: 1
    },
    {
      name: "exhausted attempts",
      errors: Array.from({ length: WALLET_PROVIDER_MAX_ATTEMPTS }, () =>
        walletProviderError(503)
      ),
      expectedCalls: WALLET_PROVIDER_MAX_ATTEMPTS - 1
    }
  ])(
    "should call onRetry only before each retry on $name",
    async ({ errors, expectedCalls }) => {
      const operation = errors
        .reduce(
          (mock, error) => mock.mockRejectedValueOnce(error),
          jest.fn<Promise<string>, []>()
        )
        .mockResolvedValue("ok");
      const onRetry = jest.fn(() => Promise.resolve());

      await run(operation, { onRetry }).catch(() => undefined);

      expect(onRetry).toHaveBeenCalledTimes(expectedCalls);
      onRetry.mock.invocationCallOrder.forEach((order, index) =>
        expect(order).toBeLessThan(
          operation.mock.invocationCallOrder[index + 1]
        )
      );
    }
  );

  it("should stop retrying and throw the onRetry error when it fails", async () => {
    const onRetryError = new Error("onRetry failed");
    const operation = jest.fn().mockRejectedValue(walletProviderError(503));
    const onRetry = jest.fn(() => Promise.reject(onRetryError));

    await expect(run(operation, { onRetry })).rejects.toBe(onRetryError);
    expect(operation).toHaveBeenCalledTimes(1);
  });
});
