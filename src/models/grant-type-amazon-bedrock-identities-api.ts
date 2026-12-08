import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The grant type for the on-behalf-of token exchange. */
export const GrantTypeAmazonBedrockIdentitiesApi = {
  TokenExchange: "TOKEN_EXCHANGE",
  JwtAuthorizationGrant: "JWT_AUTHORIZATION_GRANT",
} as const;
export type GrantTypeAmazonBedrockIdentitiesApi =
  | (typeof GrantTypeAmazonBedrockIdentitiesApi)[keyof typeof GrantTypeAmazonBedrockIdentitiesApi]
  | (string & {});

export const grantTypeAmazonBedrockIdentitiesApiSchema: EnumSchema<GrantTypeAmazonBedrockIdentitiesApi> =
  s.enumOf<GrantTypeAmazonBedrockIdentitiesApi>(GrantTypeAmazonBedrockIdentitiesApi);
