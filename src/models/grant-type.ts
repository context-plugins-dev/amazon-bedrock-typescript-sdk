import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The OAuth 2.0 grant type to use for authentication. */
export const GrantType = {
  ClientCredentials: "CLIENT_CREDENTIALS",
  AuthorizationCode: "AUTHORIZATION_CODE",
  TokenExchange: "TOKEN_EXCHANGE",
} as const;
export type GrantType = (typeof GrantType)[keyof typeof GrantType] | (string & {});

export const grantTypeSchema: EnumSchema<GrantType> = s.enumOf<GrantType>(GrantType);
