import { Errors } from "@pagopa/io-react-native-wallet";

/**
 * Wallet Provider status codes that signal a temporary condition: 429 (rate
 * limited) and 503 (`temporarily_unavailable`, "Si prega di riprovare più
 * tardi" in the IT-Wallet specs).
 *
 * 403 is intentionally excluded: the specs return the same `invalid_request`
 * for an invalid nonce and for permanent failures (revoked instance, invalid
 * signature or integrity), so the client cannot safely tell them apart.
 */
const RETRYABLE_STATUS_CODES: ReadonlyArray<number> = [429, 503];

/** Maximum number of attempts, first call included. */
export const WALLET_PROVIDER_MAX_ATTEMPTS = 3;

const BACKOFF_BASE_DELAY_MS = 500;
const BACKOFF_MAX_DELAY_MS = 4000;

/**
 * Exponential backoff delay for the given failed attempt index: 500ms, 1000ms,
 * 2000ms, ... capped at {@link BACKOFF_MAX_DELAY_MS}.
 */
const getBackoffDelay = (attempt: number): number =>
  Math.min(BACKOFF_BASE_DELAY_MS * 2 ** attempt, BACKOFF_MAX_DELAY_MS);

const sleep = (delayMs: number) =>
  new Promise<void>(resolve => setTimeout(resolve, delayMs));

/**
 * Checks whether the error is a Wallet Provider response with a temporary
 * status code that can be retried.
 */
export const isRetryableWalletProviderError = (error: unknown): boolean =>
  Errors.isWalletProviderResponseError(error) &&
  RETRYABLE_STATUS_CODES.includes(error.statusCode);

/**
 * Runs a Wallet Provider operation, retrying it with exponential backoff when
 * it fails with a temporary error (see
 * {@link isRetryableWalletProviderError}).
 *
 * The whole operation is retried, not the single HTTP request: operations that
 * consume a nonce MUST request a new one on every attempt, because the
 * IT-Wallet specs define it as single-use. Any other per-attempt resource
 * (keys, attestations, signatures) must be recreated inside the operation as
 * well.
 *
 * @param operation - The operation to run
 * @param options.onRetry - Runs right before each retry, after the backoff
 *   delay, to release resources left by the failed attempt. It is not called
 *   when no retry follows. If it throws, no further attempts are made and its
 *   error is propagated.
 * @returns The result of the first successful attempt
 * @throws The last error if it is not retryable or no attempts are left
 */
export const withWalletRetry = async <T>(
  operation: () => Promise<T>,
  options?: { onRetry?: () => Promise<unknown> }
): Promise<T> => {
  const run = async (attempt: number): Promise<T> => {
    try {
      return await operation();
    } catch (error) {
      const hasAttemptsLeft = attempt + 1 < WALLET_PROVIDER_MAX_ATTEMPTS;
      if (!hasAttemptsLeft || !isRetryableWalletProviderError(error)) {
        throw error;
      }
      await sleep(getBackoffDelay(attempt));
      await options?.onRetry?.();
      return run(attempt + 1);
    }
  };

  return run(0);
};
