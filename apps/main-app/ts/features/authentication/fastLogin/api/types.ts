import { z } from "zod";

const NONCE_REGEX =
  /^[\dA-Fa-f]{8}-[\dA-Fa-f]{4}-[\dA-Fa-f]{4}-[\dA-Fa-f]{4}-[\dA-Fa-f]{12}$/;

export const NonceResponseSchema = z.object({
  nonce: z.string().regex(NONCE_REGEX)
});

export type NonceResponse = z.output<typeof NonceResponseSchema>;
