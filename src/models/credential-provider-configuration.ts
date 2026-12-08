import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialProviderTypeSchema, type CredentialProviderType } from "./credential-provider-type.js";
import { credentialProviderSchema, type CredentialProvider } from "./credential-provider.js";

export type CredentialProviderConfiguration = {
  /**
   * The type of credential provider. This field specifies which authentication method the gateway
   * uses.
   */
  credentialProviderType: CredentialProviderType;
  /** Exactly one member is set. */
  credentialProvider?: CredentialProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialProviderConfigurationSchema: Schema<CredentialProviderConfiguration> =
  s.object<CredentialProviderConfiguration>(
    {
      credentialProviderType: credentialProviderTypeSchema,
      credentialProvider: s.optional(s.lazy(() => credentialProviderSchema)),
    },
    { additionalProperties: s.json() },
  );
