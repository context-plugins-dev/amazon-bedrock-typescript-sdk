import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filesystemConfigurationSchema, type FilesystemConfiguration } from "./filesystem-configuration.js";
import { lifecycleConfigurationSchema, type LifecycleConfiguration } from "./lifecycle-configuration.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";

export type HarnessAgentCoreRuntimeEnvironment = {
  /** The ARN of the underlying AgentCore Runtime. */
  agentRuntimeArn: string;
  /** The name of the underlying AgentCore Runtime. */
  agentRuntimeName: string;
  /** The ID of the underlying AgentCore Runtime. */
  agentRuntimeId: string;
  lifecycleConfiguration: LifecycleConfiguration;
  networkConfiguration: NetworkConfiguration;
  /** The filesystem configurations for the runtime environment. */
  filesystemConfigurations?: FilesystemConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessAgentCoreRuntimeEnvironmentSchema: Schema<HarnessAgentCoreRuntimeEnvironment> =
  s.object<HarnessAgentCoreRuntimeEnvironment>(
    {
      agentRuntimeArn: s.string(),
      agentRuntimeName: s.string(),
      agentRuntimeId: s.string(),
      lifecycleConfiguration: lifecycleConfigurationSchema,
      networkConfiguration: networkConfigurationSchema,
      filesystemConfigurations: s.optional(s.array(s.lazy(() => filesystemConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
