import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The client authentication method used when authenticating with the token endpoint. */
export const ClientAuthenticationMethod = {
  ClientSecretBasic: "CLIENT_SECRET_BASIC",
  ClientSecretPost: "CLIENT_SECRET_POST",
  AwsIamIdTokenJwt: "AWS_IAM_ID_TOKEN_JWT",
  PrivateKeyJwt: "PRIVATE_KEY_JWT",
} as const;
export type ClientAuthenticationMethod =
  | (typeof ClientAuthenticationMethod)[keyof typeof ClientAuthenticationMethod]
  | (string & {});

export const clientAuthenticationMethodSchema: EnumSchema<ClientAuthenticationMethod> =
  s.enumOf<ClientAuthenticationMethod>(ClientAuthenticationMethod);
