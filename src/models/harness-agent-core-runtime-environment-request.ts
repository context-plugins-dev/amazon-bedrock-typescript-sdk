import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filesystemConfigurationSchema, type FilesystemConfiguration } from "./filesystem-configuration.js";
import { lifecycleConfigurationSchema, type LifecycleConfiguration } from "./lifecycle-configuration.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";

export type HarnessAgentCoreRuntimeEnvironmentRequest = {
  lifecycleConfiguration?: LifecycleConfiguration;
  networkConfiguration?: NetworkConfiguration;
  /** The filesystem configurations for the runtime environment. */
  filesystemConfigurations?: FilesystemConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessAgentCoreRuntimeEnvironmentRequestSchema: Schema<HarnessAgentCoreRuntimeEnvironmentRequest> =
  s.object<HarnessAgentCoreRuntimeEnvironmentRequest>(
    {
      lifecycleConfiguration: s.optional(s.lazy(() => lifecycleConfigurationSchema)),
      networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
      filesystemConfigurations: s.optional(s.array(s.lazy(() => filesystemConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
