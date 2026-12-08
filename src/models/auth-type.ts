import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The supported authentication type to authenticate and connect to your Confluence instance. */
export const AuthType = {
  Basic: "BASIC",
  Oauth2ClientCredentials: "OAUTH2_CLIENT_CREDENTIALS",
} as const;
export type AuthType = (typeof AuthType)[keyof typeof AuthType] | (string & {});

export const authTypeSchema: EnumSchema<AuthType> = s.enumOf<AuthType>(AuthType);
