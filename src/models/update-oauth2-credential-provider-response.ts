import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSecretSourceVariantEfvoxqSchema,
  type ClientSecretSourceVariantEfvoxq,
} from "./client-secret-source-variant-efvoxq.js";
import {
  credentialProviderVendorGoogleOauth2Schema,
  type CredentialProviderVendorGoogleOauth2,
} from "./credential-provider-vendor-google-oauth2.js";
import {
  oauth2ProviderConfigOutputSchema,
  type Oauth2ProviderConfigOutput,
} from "./oauth2-provider-config-output.js";
import { secretSchema, type Secret } from "./secret.js";
import {
  statusUpdateOauth2CredentialProviderResponseSchema,
  type StatusUpdateOauth2CredentialProviderResponse,
} from "./status-update-oauth2-credential-provider-response.js";

export type UpdateOauth2CredentialProviderResponse = {
  clientSecretArn: Secret;
  /**
   * The JSON key used to extract the client secret value from the Amazon Web Services Secrets
   * Manager secret.
   */
  clientSecretJsonKey?: string;
  /**
   * The source type of the client secret. Either MANAGED if the secret is managed by the service,
   * or EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
   */
  clientSecretSource?: ClientSecretSourceVariantEfvoxq;
  /** The name of the OAuth2 credential provider. */
  name: string;
  /** The vendor of the OAuth2 credential provider. */
  credentialProviderVendor: CredentialProviderVendorGoogleOauth2;
  /** The Amazon Resource Name (ARN) of the OAuth2 credential provider. */
  credentialProviderArn: string;
  /**
   * Callback URL to register on the OAuth2 credential provider as an allowed callback URL. This URL
   * is where the OAuth2 authorization server redirects users after they complete the authorization
   * flow.
   */
  callbackUrl?: string;
  /** Exactly one member is set. */
  oauth2ProviderConfigOutput: Oauth2ProviderConfigOutput;
  /** The timestamp when the OAuth2 credential provider was created. */
  createdTime: string;
  /** The timestamp when the OAuth2 credential provider was last updated. */
  lastUpdatedTime: string;
  /** The current status of the updated OAuth2 credential provider. */
  status?: StatusUpdateOauth2CredentialProviderResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateOauth2CredentialProviderResponseSchema: Schema<UpdateOauth2CredentialProviderResponse> =
  s.object<UpdateOauth2CredentialProviderResponse>(
    {
      clientSecretArn: secretSchema,
      clientSecretJsonKey: s.optional(s.string()),
      clientSecretSource: s.optional(s.lazy(() => clientSecretSourceVariantEfvoxqSchema)),
      name: s.string(),
      credentialProviderVendor: credentialProviderVendorGoogleOauth2Schema,
      credentialProviderArn: s.string(),
      callbackUrl: s.optional(s.string()),
      oauth2ProviderConfigOutput: oauth2ProviderConfigOutputSchema,
      createdTime: s.string(),
      lastUpdatedTime: s.string(),
      status: s.optional(s.lazy(() => statusUpdateOauth2CredentialProviderResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
