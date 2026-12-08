import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialProviderVendorGoogleOauth2Schema,
  type CredentialProviderVendorGoogleOauth2,
} from "./credential-provider-vendor-google-oauth2.js";
import {
  oauth2ProviderConfigInputSchema,
  type Oauth2ProviderConfigInput,
} from "./oauth2-provider-config-input.js";

export type IdentitiesUpdateOauth2CredentialProviderRequest = {
  /** The name of the OAuth2 credential provider to update. */
  name: string;
  /** The vendor of the OAuth2 credential provider. */
  credentialProviderVendor: CredentialProviderVendorGoogleOauth2;
  /** Exactly one member is set. */
  oauth2ProviderConfigInput: Oauth2ProviderConfigInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesUpdateOauth2CredentialProviderRequestSchema: Schema<IdentitiesUpdateOauth2CredentialProviderRequest> =
  s.object<IdentitiesUpdateOauth2CredentialProviderRequest>(
    {
      name: s.string(),
      credentialProviderVendor: credentialProviderVendorGoogleOauth2Schema,
      oauth2ProviderConfigInput: oauth2ProviderConfigInputSchema,
    },
    { additionalProperties: s.json() },
  );
