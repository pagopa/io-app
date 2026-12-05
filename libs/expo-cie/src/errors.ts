import { z } from "zod";

/** Error codes which the module uses to reject a promise. */
const CieErrorCodesSchema = z.enum([
  "PIN_REGEX_NOT_VALID",
  "INVALID_AUTH_URL",
  "UNSUPPORTED", // Android only
  "UNEXPECTED_ERROR",
  "ERR_UNEXPECTED" // Expo fallback for non-coded native errors
]);

export type CieErrorCodes = z.infer<typeof CieErrorCodesSchema>;

/** Schema for a rejected native module promise. */
export const CieErrorSchema = z.object({
  code: CieErrorCodesSchema,
  message: z.string(),
  name: z.string().optional()
});

export type CieError = z.infer<typeof CieErrorSchema>;
