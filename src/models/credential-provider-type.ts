import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of credential provider. This field specifies which authentication method the gateway
 * uses.
 */
export const CredentialProviderType = {
  GatewayIamRole: "GATEWAY_IAM_ROLE",
  Oauth: "OAUTH",
  ApiKey: "API_KEY",
  CallerIamCredentials: "CALLER_IAM_CREDENTIALS",
  JwtPassthrough: "JWT_PASSTHROUGH",
} as const;
export type CredentialProviderType =
  | (typeof CredentialProviderType)[keyof typeof CredentialProviderType]
  | (string & {});

export const credentialProviderTypeSchema: EnumSchema<CredentialProviderType> =
  s.enumOf<CredentialProviderType>(CredentialProviderType);
