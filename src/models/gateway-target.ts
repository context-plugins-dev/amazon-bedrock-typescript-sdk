import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationDataSchema, type AuthorizationData } from "./authorization-data.js";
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
import { managedResourceDetailsSchema, type ManagedResourceDetails } from "./managed-resource-details.js";
import { privateEndpointSchema, type PrivateEndpoint } from "./private-endpoint.js";
import {
  protocolTypeGatewayTargetSchema,
  type ProtocolTypeGatewayTarget,
} from "./protocol-type-gateway-target.js";
import { statusGatewayTargetSchema, type StatusGatewayTarget } from "./status-gateway-target.js";
import { targetConfigurationSchema, type TargetConfiguration } from "./target-configuration.js";

export type GatewayTarget = {
  /** The Amazon Resource Name (ARN) of the gateway target. */
  gatewayArn: string;
  /** The target ID. */
  targetId: string;
  /** The date and time at which the target was created. */
  createdAt: Date;
  /** The date and time at which the target was updated. */
  updatedAt: Date;
  /** The status of the gateway target. */
  status: StatusGatewayTarget;
  /** The status reasons for the target status. */
  statusReasons?: string[];
  /** The name of the gateway target. */
  name: string;
  /** The description for the gateway target. */
  description?: string;
  /** Exactly one member is set. */
  targetConfiguration: TargetConfiguration;
  /** The provider configurations. */
  credentialProviderConfigurations: CredentialProviderConfiguration[];
  /** The last synchronization time. */
  lastSynchronizedAt?: Date;
  metadataConfiguration?: BedrockAgentcoreControlMetadataConfiguration;
  /** Exactly one member is set. */
  privateEndpoint?: PrivateEndpoint;
  /**
   * A list of managed resources created by the gateway for private endpoint connectivity. These
   * resources are created in your account when you use a managed VPC Lattice resource
   * configuration.
   */
  privateEndpointManagedResources?: ManagedResourceDetails[];
  /** Exactly one member is set. */
  authorizationData?: AuthorizationData;
  /** The protocol type of the gateway target. */
  protocolType?: ProtocolTypeGatewayTarget;
  /** The private certificate authority (CA) configurations for the gateway target. */
  certificateConfigurations?: CertificateConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayTargetSchema: Schema<GatewayTarget> = s.object<GatewayTarget>(
  {
    gatewayArn: s.string(),
    targetId: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    status: statusGatewayTargetSchema,
    statusReasons: s.optional(s.array(s.string())),
    name: s.string(),
    description: s.optional(s.string()),
    targetConfiguration: targetConfigurationSchema,
    credentialProviderConfigurations: s.array(s.lazy(() => credentialProviderConfigurationSchema)),
    lastSynchronizedAt: s.optional(s.dateTime()),
    metadataConfiguration: s.optional(s.lazy(() => bedrockAgentcoreControlMetadataConfigurationSchema)),
    privateEndpoint: s.optional(s.lazy(() => privateEndpointSchema)),
    privateEndpointManagedResources: s.optional(s.array(s.lazy(() => managedResourceDetailsSchema))),
    authorizationData: s.optional(s.lazy(() => authorizationDataSchema)),
    protocolType: s.optional(s.lazy(() => protocolTypeGatewayTargetSchema)),
    certificateConfigurations: s.optional(s.array(s.lazy(() => certificateConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
