import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimePerformanceConfigurationSchema,
  type BedrockAgentRuntimePerformanceConfiguration,
} from "./bedrock-agent-runtime-performance-configuration.js";

export type InlineBedrockModelConfigurations = {
  performanceConfig?: BedrockAgentRuntimePerformanceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineBedrockModelConfigurationsSchema: Schema<InlineBedrockModelConfigurations> =
  s.object<InlineBedrockModelConfigurations>(
    {
      performanceConfig: s.optional(s.lazy(() => bedrockAgentRuntimePerformanceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
