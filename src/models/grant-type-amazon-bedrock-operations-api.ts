import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the kind of credentials to use for authorization: CLIENT_CREDENTIALS - Authorization
 * with a client ID and secret. AUTHORIZATION_CODE - Authorization with a token that is specific to
 * an individual end user. TOKEN_EXCHANGE - Authorization using on-behalf-of token exchange. An
 * inbound user token is exchanged for a downstream access token scoped to the target audience.
 */
export const GrantTypeAmazonBedrockOperationsApi = {
  ClientCredentials: "CLIENT_CREDENTIALS",
  AuthorizationCode: "AUTHORIZATION_CODE",
  TokenExchange: "TOKEN_EXCHANGE",
} as const;
export type GrantTypeAmazonBedrockOperationsApi =
  | (typeof GrantTypeAmazonBedrockOperationsApi)[keyof typeof GrantTypeAmazonBedrockOperationsApi]
  | (string & {});

export const grantTypeAmazonBedrockOperationsApiSchema: EnumSchema<GrantTypeAmazonBedrockOperationsApi> =
  s.enumOf<GrantTypeAmazonBedrockOperationsApi>(GrantTypeAmazonBedrockOperationsApi);
