import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSecretSourceVariantNfmcouSchema,
  type ClientSecretSourceVariantNfmcou,
} from "./client-secret-source-variant-nfmcou.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";

export type MicrosoftOauth2ProviderConfigInput = {
  /** The client ID for the Microsoft OAuth2 provider. */
  clientId: string;
  /** The client secret for the Microsoft OAuth2 provider. */
  clientSecret?: string;
  clientSecretConfig?: SecretReference;
  /**
   * The source type of the client secret. Use MANAGED if the secret is managed by the service, or
   * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
   */
  clientSecretSource?: ClientSecretSourceVariantNfmcou;
  /**
   * The Microsoft Entra ID (formerly Azure AD) tenant ID for your organization. This identifies the
   * specific tenant within Microsoft's identity platform where your application is registered.
   */
  tenantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const microsoftOauth2ProviderConfigInputSchema: Schema<MicrosoftOauth2ProviderConfigInput> =
  s.object<MicrosoftOauth2ProviderConfigInput>(
    {
      clientId: s.string(),
      clientSecret: s.optional(s.string()),
      clientSecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      clientSecretSource: s.optional(s.lazy(() => clientSecretSourceVariantNfmcouSchema)),
      tenantId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
