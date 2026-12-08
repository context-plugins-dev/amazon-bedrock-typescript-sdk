import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSecretSourceVariantNfmcouSchema,
  type ClientSecretSourceVariantNfmcou,
} from "./client-secret-source-variant-nfmcou.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";

export type SalesforceOauth2ProviderConfigInput = {
  /** The client ID for the Salesforce OAuth2 provider. */
  clientId: string;
  /** The client secret for the Salesforce OAuth2 provider. */
  clientSecret?: string;
  clientSecretConfig?: SecretReference;
  /**
   * The source type of the client secret. Use MANAGED if the secret is managed by the service, or
   * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
   */
  clientSecretSource?: ClientSecretSourceVariantNfmcou;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceOauth2ProviderConfigInputSchema: Schema<SalesforceOauth2ProviderConfigInput> =
  s.object<SalesforceOauth2ProviderConfigInput>(
    {
      clientId: s.string(),
      clientSecret: s.optional(s.string()),
      clientSecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      clientSecretSource: s.optional(s.lazy(() => clientSecretSourceVariantNfmcouSchema)),
    },
    { additionalProperties: s.json() },
  );
