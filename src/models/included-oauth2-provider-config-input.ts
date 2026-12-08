import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSecretSourceVariantNfmcouSchema,
  type ClientSecretSourceVariantNfmcou,
} from "./client-secret-source-variant-nfmcou.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";

export type IncludedOauth2ProviderConfigInput = {
  /**
   * The client ID for the supported OAuth2 provider. This identifier is assigned by the OAuth2
   * provider when you register your application.
   */
  clientId: string;
  /**
   * The client secret for the supported OAuth2 provider. This secret is assigned by the OAuth2
   * provider and used along with the client ID to authenticate your application.
   */
  clientSecret?: string;
  clientSecretConfig?: SecretReference;
  /**
   * The source type of the client secret. Use MANAGED if the secret is managed by the service, or
   * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
   */
  clientSecretSource?: ClientSecretSourceVariantNfmcou;
  /**
   * Token issuer of your isolated OAuth2 application tenant. This URL identifies the authorization
   * server that issues tokens for this provider.
   */
  issuer?: string;
  /**
   * OAuth2 authorization endpoint for your isolated OAuth2 application tenant. This is where users
   * are redirected to authenticate and authorize access to their resources.
   */
  authorizationEndpoint?: string;
  /**
   * OAuth2 token endpoint for your isolated OAuth2 application tenant. This is where authorization
   * codes are exchanged for access tokens.
   */
  tokenEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includedOauth2ProviderConfigInputSchema: Schema<IncludedOauth2ProviderConfigInput> =
  s.object<IncludedOauth2ProviderConfigInput>(
    {
      clientId: s.string(),
      clientSecret: s.optional(s.string()),
      clientSecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      clientSecretSource: s.optional(s.lazy(() => clientSecretSourceVariantNfmcouSchema)),
      issuer: s.optional(s.string()),
      authorizationEndpoint: s.optional(s.string()),
      tokenEndpoint: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
