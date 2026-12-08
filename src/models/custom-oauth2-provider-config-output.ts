import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateConfigurationSchema,
  type CertificateConfiguration,
} from "./certificate-configuration.js";
import {
  clientAuthenticationMethodSchema,
  type ClientAuthenticationMethod,
} from "./client-authentication-method.js";
import { oauth2DiscoverySchema, type Oauth2Discovery } from "./oauth2-discovery.js";
import {
  onBehalfOfTokenExchangeConfigTypeSchema,
  type OnBehalfOfTokenExchangeConfigType,
} from "./on-behalf-of-token-exchange-config-type.js";
import { privateEndpointOverrideSchema, type PrivateEndpointOverride } from "./private-endpoint-override.js";
import { privateEndpointSchema, type PrivateEndpoint } from "./private-endpoint.js";
import { privateKeyJwtConfigSchema, type PrivateKeyJwtConfig } from "./private-key-jwt-config.js";

export type CustomOauth2ProviderConfigOutput = {
  /** Exactly one member is set. */
  oauthDiscovery: Oauth2Discovery;
  /** The client ID for the custom OAuth2 provider. */
  clientId?: string;
  onBehalfOfTokenExchangeConfig?: OnBehalfOfTokenExchangeConfigType;
  /** The client authentication method used when authenticating with the token endpoint. */
  clientAuthenticationMethod?: ClientAuthenticationMethod;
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
  privateKeyJwtConfig?: PrivateKeyJwtConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customOauth2ProviderConfigOutputSchema: Schema<CustomOauth2ProviderConfigOutput> =
  s.object<CustomOauth2ProviderConfigOutput>(
    {
      oauthDiscovery: oauth2DiscoverySchema,
      clientId: s.optional(s.string()),
      onBehalfOfTokenExchangeConfig: s.optional(s.lazy(() => onBehalfOfTokenExchangeConfigTypeSchema)),
      clientAuthenticationMethod: s.optional(s.lazy(() => clientAuthenticationMethodSchema)),
      privateEndpoint: s.optional(s.lazy(() => privateEndpointSchema)),
      privateEndpointOverrides: s.optional(s.array(s.lazy(() => privateEndpointOverrideSchema))),
      certificateConfigurations: s.optional(s.array(s.lazy(() => certificateConfigurationSchema))),
      privateKeyJwtConfig: s.optional(s.lazy(() => privateKeyJwtConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
