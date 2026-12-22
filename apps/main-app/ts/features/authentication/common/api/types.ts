import { z } from "zod";

export const FISCAL_CODE_REGEX =
  /^[A-Z]{6}[0-9LMNPQRSTUV]{2}[ABCDEHLMPRST][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]$/;

const ASSERTION_REF_SHA256_REGEX = /^sha256-[\w=-]{1,44}$/;
const ASSERTION_REF_SHA384_REGEX = /^sha384-[\w=-]{1,66}$/;
const ASSERTION_REF_SHA512_REGEX = /^sha512-[\w=-]{1,88}$/;

/** Lollipop assertion reference: the hash algorithm followed by the thumbprint. */
export const AssertionRefSchema = z.union([
  z.string().regex(ASSERTION_REF_SHA512_REGEX),
  z.string().regex(ASSERTION_REF_SHA384_REGEX),
  z.string().regex(ASSERTION_REF_SHA256_REGEX)
]);

export type AssertionRef = z.infer<typeof AssertionRefSchema>;

export const SpidLevelSchema = z.enum([
  "https://www.spid.gov.it/SpidL1",
  "https://www.spid.gov.it/SpidL2",
  "https://www.spid.gov.it/SpidL3"
]);

export type SpidLevel = z.output<typeof SpidLevelSchema>;

export const PasswordLoginSchema = z.object({
  username: z.string().regex(FISCAL_CODE_REGEX),
  password: z.string().min(1)
});

export type PasswordLogin = z.output<typeof PasswordLoginSchema>;

export const PublicSessionSchema = z.object({
  spidLevel: SpidLevelSchema.optional(),
  expirationDate: z.string().pipe(z.coerce.date()).optional(),
  lollipopAssertionRef: AssertionRefSchema.optional(),
  walletToken: z.string().optional(),
  myPortalToken: z.string().optional(),
  bpdToken: z.string().optional(),
  zendeskToken: z.string().optional(),
  fimsToken: z.string().optional()
});

export type PublicSession = z.output<typeof PublicSessionSchema>;

export const SuccessResponseSchema = z.object({
  message: z.string().optional()
});

export type SuccessResponse = z.output<typeof SuccessResponseSchema>;

export const AccessTokenSchema = z.object({
  token: z.string().min(1)
});

export type AccessToken = z.output<typeof AccessTokenSchema>;

export type ReserveRequestBody = {
  current_user?: string;
  env: string;
  login_type: "LEGACY" | "LV";
  lollipop_hash_algo: string;
  lollipop_pub_key: string;
  min_auth_level: string;
};

export const ReserveSchema = z.object({
  acr_values: z.string(),
  authorization_endpoint: z.string(),
  client_id: z.string(),
  nonce: z.string(),
  redirect_uri: z.string(),
  state: z.string()
});

export type GetSessionStateParams = {
  fields?: string;
};

export type Reserve = z.infer<typeof ReserveSchema>;

export type TestLoginParams = {
  body: PasswordLogin;
  headers?: Record<string, string>;
};
