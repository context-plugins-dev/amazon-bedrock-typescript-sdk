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

export type RuntimesRequest = {
  /** The name of the AgentCore Runtime. */
  agentRuntimeName: string;
  /** Exactly one member is set. */
  agentRuntimeArtifact: AgentRuntimeArtifact;
  /** The IAM role ARN that provides permissions for the AgentCore Runtime. */
  roleArn: string;
  networkConfiguration?: NetworkConfiguration;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** The description of the AgentCore Runtime. */
  description?: string;
  /** Exactly one member is set. */
  authorizerConfiguration?: AuthorizerConfiguration;
  /** Exactly one member is set. */
  requestHeaderConfiguration?: RequestHeaderConfiguration;
  protocolConfiguration?: ProtocolConfiguration;
  lifecycleConfiguration?: LifecycleConfiguration;
  hooksConfiguration?: RuntimeHooksConfiguration;
  /** Environment variables to set in the AgentCore Runtime environment. */
  environmentVariables?: Record<string, string>;
  /**
   * The filesystem configurations to mount into the AgentCore Runtime. Use filesystem
   * configurations to provide persistent storage to your AgentCore Runtime sessions.
   */
  filesystemConfigurations?: FilesystemConfiguration[];
  capacityProviderConfiguration?: CapacityProviderConfiguration;
  /**
   * A map of tag keys and values to assign to the agent runtime. Tags enable you to categorize your
   * resources in different ways, for example, by purpose, owner, or environment.
   */
  tags?: Record<string, string>;
  /** The version of the runtime platform to use for the AgentCore Runtime. */
  platformVersion?: string;
  /**
   * The additional ports on the AgentCore Runtime that are reachable through the runtime's session
   * URL. Specify one to five non-overlapping entries, each containing either a single port or an
   * inclusive port range. Ports must be between 8000 and 12000, excluding the reserved port 8443.
   */
  allowedPorts?: AllowedPort[];
  /**
   * The resource configurations for the AgentCore Runtime, such as the minimum amount of memory to
   * allocate to the runtime. You can specify at most one resource configuration.
   */
  resourceConfigurations?: ResourceConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimesRequestSchema: Schema<RuntimesRequest> = s.object<RuntimesRequest>(
  {
    agentRuntimeName: s.string(),
    agentRuntimeArtifact: agentRuntimeArtifactSchema,
    roleArn: s.string(),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    clientToken: s.optional(s.string()),
    description: s.optional(s.string()),
    authorizerConfiguration: s.optional(s.lazy(() => authorizerConfigurationSchema)),
    requestHeaderConfiguration: s.optional(s.lazy(() => requestHeaderConfigurationSchema)),
    protocolConfiguration: s.optional(s.lazy(() => protocolConfigurationSchema)),
    lifecycleConfiguration: s.optional(s.lazy(() => lifecycleConfigurationSchema)),
    hooksConfiguration: s.optional(s.lazy(() => runtimeHooksConfigurationSchema)),
    environmentVariables: s.optional(s.record(s.string(), s.string())),
    filesystemConfigurations: s.optional(s.array(s.lazy(() => filesystemConfigurationSchema))),
    capacityProviderConfiguration: s.optional(s.lazy(() => capacityProviderConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    platformVersion: s.optional(s.string()),
    allowedPorts: s.optional(s.array(s.lazy(() => allowedPortSchema))),
    resourceConfigurations: s.optional(s.array(s.lazy(() => resourceConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
