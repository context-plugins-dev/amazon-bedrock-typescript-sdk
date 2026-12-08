import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentRuntimeArtifactSchema, type AgentRuntimeArtifact } from "./agent-runtime-artifact.js";
import { allowedPortSchema, type AllowedPort } from "./allowed-port.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";
import {
  capacityProviderConfigurationSchema,
  type CapacityProviderConfiguration,
} from "./capacity-provider-configuration.js";
import { filesystemConfigurationSchema, type FilesystemConfiguration } from "./filesystem-configuration.js";
import { lifecycleConfigurationSchema, type LifecycleConfiguration } from "./lifecycle-configuration.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { protocolConfigurationSchema, type ProtocolConfiguration } from "./protocol-configuration.js";
import {
  requestHeaderConfigurationSchema,
  type RequestHeaderConfiguration,
} from "./request-header-configuration.js";
import { resourceConfigurationSchema, type ResourceConfiguration } from "./resource-configuration.js";
import {
  runtimeHooksConfigurationSchema,
  type RuntimeHooksConfiguration,
} from "./runtime-hooks-configuration.js";
import {
  runtimeMetadataConfigurationSchema,
  type RuntimeMetadataConfiguration,
} from "./runtime-metadata-configuration.js";
import { statusVariantRybwgcSchema, type StatusVariantRybwgc } from "./status-variant-rybwgc.js";
import { workloadIdentityDetailsSchema, type WorkloadIdentityDetails } from "./workload-identity-details.js";

export type GetAgentRuntimeResponse = {
  /** The Amazon Resource Name (ARN) of the AgentCore Runtime. */
  agentRuntimeArn: string;
  /** The name of the AgentCore Runtime. */
  agentRuntimeName: string;
  /** The unique identifier of the AgentCore Runtime. */
  agentRuntimeId: string;
  /** The version of the AgentCore Runtime. */
  agentRuntimeVersion: string;
  /** The timestamp when the AgentCore Runtime was created. */
  createdAt: Date;
  /** The timestamp when the AgentCore Runtime was last updated. */
  lastUpdatedAt: Date;
  /** The IAM role ARN that provides permissions for the AgentCore Runtime. */
  roleArn: string;
  networkConfiguration?: NetworkConfiguration;
  /** The current status of the AgentCore Runtime. */
  status: StatusVariantRybwgc;
  lifecycleConfiguration: LifecycleConfiguration;
  hooksConfiguration?: RuntimeHooksConfiguration;
  /** The reason for failure if the AgentCore Runtime is in a failed state. */
  failureReason?: string;
  /** The description of the AgentCore Runtime. */
  description?: string;
  workloadIdentityDetails?: WorkloadIdentityDetails;
  /** Exactly one member is set. */
  agentRuntimeArtifact?: AgentRuntimeArtifact;
  protocolConfiguration?: ProtocolConfiguration;
  /** Environment variables set in the AgentCore Runtime environment. */
  environmentVariables?: Record<string, string>;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /** Exactly one member is set. */
  requestHeaderConfiguration?: RequestHeaderConfiguration;
  metadataConfiguration?: RuntimeMetadataConfiguration;
  /** The filesystem configurations mounted into the AgentCore Runtime. */
  filesystemConfigurations?: FilesystemConfiguration[];
  capacityProviderConfiguration?: CapacityProviderConfiguration;
  /** The version of the runtime platform used by the AgentCore Runtime. */
  platformVersion?: string;
  /**
   * The additional ports on the AgentCore Runtime that are reachable through the runtime's session
   * URL.
   */
  allowedPorts?: AllowedPort[];
  /** The resource configurations for the AgentCore Runtime. */
  resourceConfigurations?: ResourceConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAgentRuntimeResponseSchema: Schema<GetAgentRuntimeResponse> =
  s.object<GetAgentRuntimeResponse>(
    {
      agentRuntimeArn: s.string(),
      agentRuntimeName: s.string(),
      agentRuntimeId: s.string(),
      agentRuntimeVersion: s.string(),
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
      roleArn: s.string(),
      networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
      status: statusVariantRybwgcSchema,
      lifecycleConfiguration: lifecycleConfigurationSchema,
      hooksConfiguration: s.optional(s.lazy(() => runtimeHooksConfigurationSchema)),
      failureReason: s.optional(s.string()),
      description: s.optional(s.string()),
      workloadIdentityDetails: s.optional(s.lazy(() => workloadIdentityDetailsSchema)),
      agentRuntimeArtifact: s.optional(s.lazy(() => agentRuntimeArtifactSchema)),
      protocolConfiguration: s.optional(s.lazy(() => protocolConfigurationSchema)),
      environmentVariables: s.optional(s.record(s.string(), s.string())),
      authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
      requestHeaderConfiguration: s.optional(s.lazy(() => requestHeaderConfigurationSchema)),
      metadataConfiguration: s.optional(s.lazy(() => runtimeMetadataConfigurationSchema)),
      filesystemConfigurations: s.optional(s.array(s.lazy(() => filesystemConfigurationSchema))),
      capacityProviderConfiguration: s.optional(s.lazy(() => capacityProviderConfigurationSchema)),
      platformVersion: s.optional(s.string()),
      allowedPorts: s.optional(s.array(s.lazy(() => allowedPortSchema))),
      resourceConfigurations: s.optional(s.array(s.lazy(() => resourceConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
