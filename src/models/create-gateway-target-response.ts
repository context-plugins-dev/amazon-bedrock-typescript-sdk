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
  protocolTypeCreateGatewayTargetResponseSchema,
  type ProtocolTypeCreateGatewayTargetResponse,
} from "./protocol-type-create-gateway-target-response.js";
import {
  statusAmazonBedrockTargetsApiSchema,
  type StatusAmazonBedrockTargetsApi,
} from "./status-amazon-bedrock-targets-api.js";
import { targetConfigurationSchema, type TargetConfiguration } from "./target-configuration.js";

export type CreateGatewayTargetResponse = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn: string;
  /** The unique identifier of the created target. */
  targetId: string;
  /** The timestamp when the target was created. */
  createdAt: Date;
  /** The timestamp when the target was last updated. */
  updatedAt: Date;
  /** The current status of the target. */
  status: StatusAmazonBedrockTargetsApi;
  /** The reasons for the current status of the target. */
  statusReasons?: string[];
  /** The name of the target. */
  name: string;
  /** The description of the target. */
  description?: string;
  /** Exactly one member is set. */
  targetConfiguration: TargetConfiguration;
  /** The credential provider configurations for the target. */
  credentialProviderConfigurations: CredentialProviderConfiguration[];
  /** The last synchronization of the target. */
  lastSynchronizedAt?: Date;
  metadataConfiguration?: BedrockAgentcoreControlMetadataConfiguration;
  /** Exactly one member is set. */
  privateEndpoint?: PrivateEndpoint;
  /** The managed resources created by the gateway for private endpoint connectivity. */
  privateEndpointManagedResources?: ManagedResourceDetails[];
  /** Exactly one member is set. */
  authorizationData?: AuthorizationData;
  /** The protocol type of the created gateway target. */
  protocolType?: ProtocolTypeCreateGatewayTargetResponse;
  /** The private certificate authority (CA) configurations for the gateway target. */
  certificateConfigurations?: CertificateConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGatewayTargetResponseSchema: Schema<CreateGatewayTargetResponse> =
  s.object<CreateGatewayTargetResponse>(
    {
      gatewayArn: s.string(),
      targetId: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      status: statusAmazonBedrockTargetsApiSchema,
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
      protocolType: s.optional(s.lazy(() => protocolTypeCreateGatewayTargetResponseSchema)),
      certificateConfigurations: s.optional(s.array(s.lazy(() => certificateConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
