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
  protocolTypeUpdateGatewayTargetResponseSchema,
  type ProtocolTypeUpdateGatewayTargetResponse,
} from "./protocol-type-update-gateway-target-response.js";
import {
  statusUpdateGatewayTargetResponseSchema,
  type StatusUpdateGatewayTargetResponse,
} from "./status-update-gateway-target-response.js";
import { targetConfigurationSchema, type TargetConfiguration } from "./target-configuration.js";

export type UpdateGatewayTargetResponse = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn: string;
  /** The unique identifier of the updated gateway target. */
  targetId: string;
  /** The timestamp when the gateway target was created. */
  createdAt: Date;
  /** The timestamp when the gateway target was last updated. */
  updatedAt: Date;
  /** The current status of the updated gateway target. */
  status: StatusUpdateGatewayTargetResponse;
  /** The reasons for the current status of the updated gateway target. */
  statusReasons?: string[];
  /** The updated name of the gateway target. */
  name: string;
  /** The updated description of the gateway target. */
  description?: string;
  /** Exactly one member is set. */
  targetConfiguration: TargetConfiguration;
  /** The updated credential provider configurations for the gateway target. */
  credentialProviderConfigurations: CredentialProviderConfiguration[];
  /** The date and time at which the targets were last synchronized. */
  lastSynchronizedAt?: Date;
  metadataConfiguration?: BedrockAgentcoreControlMetadataConfiguration;
  /** Exactly one member is set. */
  privateEndpoint?: PrivateEndpoint;
  /** The managed resources created by the gateway for private endpoint connectivity. */
  privateEndpointManagedResources?: ManagedResourceDetails[];
  /** Exactly one member is set. */
  authorizationData?: AuthorizationData;
  /** The protocol type of the updated gateway target. */
  protocolType?: ProtocolTypeUpdateGatewayTargetResponse;
  /** The private certificate authority (CA) configurations for the gateway target. */
  certificateConfigurations?: CertificateConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGatewayTargetResponseSchema: Schema<UpdateGatewayTargetResponse> =
  s.object<UpdateGatewayTargetResponse>(
    {
      gatewayArn: s.string(),
      targetId: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      status: statusUpdateGatewayTargetResponseSchema,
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
      protocolType: s.optional(s.lazy(() => protocolTypeUpdateGatewayTargetResponseSchema)),
      certificateConfigurations: s.optional(s.array(s.lazy(() => certificateConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
