import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateConfigurationSchema,
  type CertificateConfiguration,
} from "./certificate-configuration.js";
import {
  clientAuthenticationMethodCustomOauth2ProviderConfigInputSchema,
  type ClientAuthenticationMethodCustomOauth2ProviderConfigInput,
} from "./client-authentication-method-custom-oauth2-provider-config-input.js";
import {
  clientSecretSourceVariantNfmcouSchema,
  type ClientSecretSourceVariantNfmcou,
} from "./client-secret-source-variant-nfmcou.js";
import { oauth2DiscoverySchema, type Oauth2Discovery } from "./oauth2-discovery.js";
import {
  onBehalfOfTokenExchangeConfigTypeSchema,
  type OnBehalfOfTokenExchangeConfigType,
} from "./on-behalf-of-token-exchange-config-type.js";
import { privateEndpointOverrideSchema, type PrivateEndpointOverride } from "./private-endpoint-override.js";
import { privateEndpointSchema, type PrivateEndpoint } from "./private-endpoint.js";
import { privateKeyJwtConfigSchema, type PrivateKeyJwtConfig } from "./private-key-jwt-config.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";

export type CustomOauth2ProviderConfigInput = {
  /** Exactly one member is set. */
  oauthDiscovery: Oauth2Discovery;
  /** The client ID for the custom OAuth2 provider. */
  clientId?: string;
  /** The client secret for the custom OAuth2 provider. */
  clientSecret?: string;
  clientSecretConfig?: SecretReference;
  /**
   * The source type of the client secret. Use MANAGED if the secret is managed by the service, or
   * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
   */
  clientSecretSource?: ClientSecretSourceVariantNfmcou;
  onBehalfOfTokenExchangeConfig?: OnBehalfOfTokenExchangeConfigType;
  /** The client authentication method to use when authenticating with the token endpoint. */
  clientAuthenticationMethod?: ClientAuthenticationMethodCustomOauth2ProviderConfigInput;
  privateKeyJwtConfig?: PrivateKeyJwtConfig;
  /** Exactly one member is set. */
  privateEndpoint?: PrivateEndpoint;
  /** The private endpoint overrides for the custom OAuth2 provider configuration. */
  privateEndpointOverrides?: PrivateEndpointOverride[];
  /**
   * The private certificate authority (CA) configurations for the identity provider. Use this to
   * have AgentCore Identity trust a private CA when establishing TLS connections to identity
   * provider endpoints. You can specify only one certificate authority configuration in this list.
   * Provide the certificate by reference to an Amazon S3 object or an Amazon Web Services Secrets
   * Manager secret. You can use this only together with privateEndpoint.
   */
  certificateConfigurations?: CertificateConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customOauth2ProviderConfigInputSchema: Schema<CustomOauth2ProviderConfigInput> =
  s.object<CustomOauth2ProviderConfigInput>(
    {
      oauthDiscovery: oauth2DiscoverySchema,
      clientId: s.optional(s.string()),
      clientSecret: s.optional(s.string()),
      clientSecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      clientSecretSource: s.optional(s.lazy(() => clientSecretSourceVariantNfmcouSchema)),
      onBehalfOfTokenExchangeConfig: s.optional(s.lazy(() => onBehalfOfTokenExchangeConfigTypeSchema)),
      clientAuthenticationMethod: s.optional(
        s.lazy(() => clientAuthenticationMethodCustomOauth2ProviderConfigInputSchema),
      ),
      privateKeyJwtConfig: s.optional(s.lazy(() => privateKeyJwtConfigSchema)),
      privateEndpoint: s.optional(s.lazy(() => privateEndpointSchema)),
      privateEndpointOverrides: s.optional(s.array(s.lazy(() => privateEndpointOverrideSchema))),
      certificateConfigurations: s.optional(s.array(s.lazy(() => certificateConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
