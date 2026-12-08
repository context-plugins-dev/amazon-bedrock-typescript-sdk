import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequestSchema,
  type CredentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequest,
} from "./credential-provider-vendor-identities-create-oauth2-credential-provider-request.js";
import {
  oauth2ProviderConfigInputSchema,
  type Oauth2ProviderConfigInput,
} from "./oauth2-provider-config-input.js";

export type IdentitiesCreateOauth2CredentialProviderRequest = {
  /** The name of the OAuth2 credential provider. The name must be unique within your account. */
  name: string;
  /**
   * The vendor of the OAuth2 credential provider. This specifies which OAuth2 implementation to
   * use.
   */
  credentialProviderVendor: CredentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequest;
  /** Exactly one member is set. */
  oauth2ProviderConfigInput: Oauth2ProviderConfigInput;
  /**
   * A map of tag keys and values to assign to the OAuth2 credential provider. Tags enable you to
   * categorize your resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesCreateOauth2CredentialProviderRequestSchema: Schema<IdentitiesCreateOauth2CredentialProviderRequest> =
  s.object<IdentitiesCreateOauth2CredentialProviderRequest>(
    {
      name: s.string(),
      credentialProviderVendor: credentialProviderVendorIdentitiesCreateOauth2CredentialProviderRequestSchema,
      oauth2ProviderConfigInput: oauth2ProviderConfigInputSchema,
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
