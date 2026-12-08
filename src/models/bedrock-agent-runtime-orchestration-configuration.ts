import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimePerformanceConfigurationSchema,
  type BedrockAgentRuntimePerformanceConfiguration,
} from "./bedrock-agent-runtime-performance-configuration.js";
import {
  bedrockAgentRuntimePromptTemplateSchema,
  type BedrockAgentRuntimePromptTemplate,
} from "./bedrock-agent-runtime-prompt-template.js";
import { inferenceConfigSchema, type InferenceConfig } from "./inference-config.js";
import {
  queryTransformationConfigurationSchema,
  type QueryTransformationConfiguration,
} from "./query-transformation-configuration.js";

export type BedrockAgentRuntimeOrchestrationConfiguration = {
  promptTemplate?: BedrockAgentRuntimePromptTemplate;
  inferenceConfig?: InferenceConfig;
  /**
   * Additional model parameters and corresponding values not included in the textInferenceConfig
   * structure for a knowledge base. This allows users to provide custom model parameters specific
   * to the language model being used.
   */
  additionalModelRequestFields?: Record<string, Record<string, unknown>>;
  queryTransformationConfiguration?: QueryTransformationConfiguration;
  performanceConfig?: BedrockAgentRuntimePerformanceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeOrchestrationConfigurationSchema: Schema<BedrockAgentRuntimeOrchestrationConfiguration> =
  s.object<BedrockAgentRuntimeOrchestrationConfiguration>(
    {
      promptTemplate: s.optional(s.lazy(() => bedrockAgentRuntimePromptTemplateSchema)),
      inferenceConfig: s.optional(s.lazy(() => inferenceConfigSchema)),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      queryTransformationConfiguration: s.optional(s.lazy(() => queryTransformationConfigurationSchema)),
      performanceConfig: s.optional(s.lazy(() => bedrockAgentRuntimePerformanceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
