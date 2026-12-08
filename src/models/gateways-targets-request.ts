import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreControlMetadataConfigurationSchema,
  type BedrockAgentcoreControlMetadataConfiguration,
} from "./bedrock-agentcore-control-metadata-configuration.js";
import {
  certificateConfigurationSchema,
  type CertificateConfiguration,
} from "./certificate-configuration.js";
import {
  credentialProviderConfigurationSchema,
  type CredentialProviderConfiguration,
} from "./credential-provider-configuration.js";
import { privateEndpointSchema, type PrivateEndpoint } from "./private-endpoint.js";
import { targetConfigurationSchema, type TargetConfiguration } from "./target-configuration.js";

export type GatewaysTargetsRequest = {
  /** The name of the gateway target. The name must be unique within the gateway. */
  name?: string;
  /** The description of the gateway target. */
  description?: string;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Exactly one member is set. */
  targetConfiguration: TargetConfiguration;
  /**
   * The credential provider configurations for the target. These configurations specify how the
   * gateway authenticates with the target endpoint.
   */
  credentialProviderConfigurations?: CredentialProviderConfiguration[];
  metadataConfiguration?: BedrockAgentcoreControlMetadataConfiguration;
  /** Exactly one member is set. */
  privateEndpoint?: PrivateEndpoint;
  /**
   * The private certificate authority (CA) configurations for the gateway target. Use this to have
   * the gateway trust a private CA when it establishes TLS connections to the target endpoint.
   * Provide each certificate by reference to an Amazon S3 object or an Amazon Web Services Secrets
   * Manager secret. You can specify only one certificate authority configuration in this list.
   */
  certificateConfigurations?: CertificateConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysTargetsRequestSchema: Schema<GatewaysTargetsRequest> = s.object<GatewaysTargetsRequest>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    targetConfiguration: targetConfigurationSchema,
    credentialProviderConfigurations: s.optional(
      s.array(s.lazy(() => credentialProviderConfigurationSchema)),
    ),
    metadataConfiguration: s.optional(s.lazy(() => bedrockAgentcoreControlMetadataConfigurationSchema)),
    privateEndpoint: s.optional(s.lazy(() => privateEndpointSchema)),
    certificateConfigurations: s.optional(s.array(s.lazy(() => certificateConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
