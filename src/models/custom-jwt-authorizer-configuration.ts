import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allowedWorkloadConfigurationSchema,
  type AllowedWorkloadConfiguration,
} from "./allowed-workload-configuration.js";
import {
  certificateConfigurationSchema,
  type CertificateConfiguration,
} from "./certificate-configuration.js";
import {
  customClaimValidationTypeSchema,
  type CustomClaimValidationType,
} from "./custom-claim-validation-type.js";
import { privateEndpointOverrideSchema, type PrivateEndpointOverride } from "./private-endpoint-override.js";
import { privateEndpointSchema, type PrivateEndpoint } from "./private-endpoint.js";

export type CustomJwtAuthorizerConfiguration = {
  /**
   * This URL is used to fetch OpenID Connect configuration or authorization server metadata for
   * validating incoming tokens.
   */
  discoveryUrl: string;
  /**
   * Represents individual audience values that are validated in the incoming JWT token validation
   * process.
   */
  allowedAudience?: string[];
  /**
   * Represents individual client IDs that are validated in the incoming JWT token validation
   * process.
   */
  allowedClients?: string[];
  /** An array of scopes that are allowed to access the token. */
  allowedScopes?: string[];
  /**
   * A map that associates each scope in allowedScopes with a corresponding advertised scope value.
   * The advertised scope appears in OAuth protected resource metadata and WWW-Authenticate response
   * headers. Use this parameter when the scope that clients request from your identity provider
   * differs from the scope in the validated token. Each key is a scope from allowedScopes that the
   * service uses for token validation. Each value is the corresponding scope that the service
   * advertises to clients. Scopes without a mapping entry appear unchanged to clients.
   */
  advertisedScopeMapping?: Record<string, string>;
  /** An array of objects that define a custom claim validation name, value, and operation */
  customClaims?: CustomClaimValidationType[];
  /** Exactly one member is set. */
  privateEndpoint?: PrivateEndpoint;
  /** The private endpoint overrides for the custom JWT authorizer configuration. */
  privateEndpointOverrides?: PrivateEndpointOverride[];
  /**
   * The private certificate authority (CA) configurations for the identity provider. Use this to
   * have AgentCore Identity trust a private CA when establishing TLS connections to identity
   * provider endpoints. You can specify only one certificate authority configuration in this list.
   * Provide the certificate by reference to an Amazon S3 object or an Amazon Web Services Secrets
   * Manager secret. You can use this only together with privateEndpoint.
   */
  certificateConfigurations?: CertificateConfiguration[];
  allowedWorkloadConfiguration?: AllowedWorkloadConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customJwtAuthorizerConfigurationSchema: Schema<CustomJwtAuthorizerConfiguration> =
  s.object<CustomJwtAuthorizerConfiguration>(
    {
      discoveryUrl: s.string(),
      allowedAudience: s.optional(s.array(s.string())),
      allowedClients: s.optional(s.array(s.string())),
      allowedScopes: s.optional(s.array(s.string())),
      advertisedScopeMapping: s.optional(s.record(s.string(), s.string())),
      customClaims: s.optional(s.array(s.lazy(() => customClaimValidationTypeSchema))),
      privateEndpoint: s.optional(s.lazy(() => privateEndpointSchema)),
      privateEndpointOverrides: s.optional(s.array(s.lazy(() => privateEndpointOverrideSchema))),
      certificateConfigurations: s.optional(s.array(s.lazy(() => certificateConfigurationSchema))),
      allowedWorkloadConfiguration: s.optional(s.lazy(() => allowedWorkloadConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
