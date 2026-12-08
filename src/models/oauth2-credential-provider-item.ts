import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialProviderVendorGoogleOauth2Schema,
  type CredentialProviderVendorGoogleOauth2,
} from "./credential-provider-vendor-google-oauth2.js";

export type Oauth2CredentialProviderItem = {
  /** The name of the OAuth2 credential provider. */
  name: string;
  /** The vendor of the OAuth2 credential provider. */
  credentialProviderVendor: CredentialProviderVendorGoogleOauth2;
  /** The Amazon Resource Name (ARN) of the OAuth2 credential provider. */
  credentialProviderArn: string;
  /** The timestamp when the OAuth2 credential provider was created. */
  createdTime: string;
  /** The timestamp when the OAuth2 credential provider was last updated. */
  lastUpdatedTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oauth2CredentialProviderItemSchema: Schema<Oauth2CredentialProviderItem> =
  s.object<Oauth2CredentialProviderItem>(
    {
      name: s.string(),
      credentialProviderVendor: credentialProviderVendorGoogleOauth2Schema,
      credentialProviderArn: s.string(),
      createdTime: s.string(),
      lastUpdatedTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
