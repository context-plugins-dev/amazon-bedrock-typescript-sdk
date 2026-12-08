import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The client authentication method to use when authenticating with the token endpoint. */
export const ClientAuthenticationMethodCustomOauth2ProviderConfigInput = {
  ClientSecretBasic: "CLIENT_SECRET_BASIC",
  ClientSecretPost: "CLIENT_SECRET_POST",
  AwsIamIdTokenJwt: "AWS_IAM_ID_TOKEN_JWT",
  PrivateKeyJwt: "PRIVATE_KEY_JWT",
} as const;
export type ClientAuthenticationMethodCustomOauth2ProviderConfigInput =
  | (typeof ClientAuthenticationMethodCustomOauth2ProviderConfigInput)[keyof typeof ClientAuthenticationMethodCustomOauth2ProviderConfigInput]
  | (string & {});

export const clientAuthenticationMethodCustomOauth2ProviderConfigInputSchema: EnumSchema<ClientAuthenticationMethodCustomOauth2ProviderConfigInput> =
  s.enumOf<ClientAuthenticationMethodCustomOauth2ProviderConfigInput>(
    ClientAuthenticationMethodCustomOauth2ProviderConfigInput,
  );
