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
import { guardrailConfigurationSchema, type GuardrailConfiguration } from "./guardrail-configuration.js";
import { inferenceConfigSchema, type InferenceConfig } from "./inference-config.js";

export type BedrockAgentRuntimeExternalSourcesGenerationConfiguration = {
  promptTemplate?: BedrockAgentRuntimePromptTemplate;
  guardrailConfiguration?: GuardrailConfiguration;
  inferenceConfig?: InferenceConfig;
  /**
   * Additional model parameters and their corresponding values not included in the
   * textInferenceConfig structure for an external source. Takes in custom model parameters specific
   * to the language model being used.
   */
  additionalModelRequestFields?: Record<string, Record<string, unknown>>;
  performanceConfig?: BedrockAgentRuntimePerformanceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeExternalSourcesGenerationConfigurationSchema: Schema<BedrockAgentRuntimeExternalSourcesGenerationConfiguration> =
  s.object<BedrockAgentRuntimeExternalSourcesGenerationConfiguration>(
    {
      promptTemplate: s.optional(s.lazy(() => bedrockAgentRuntimePromptTemplateSchema)),
      guardrailConfiguration: s.optional(s.lazy(() => guardrailConfigurationSchema)),
      inferenceConfig: s.optional(s.lazy(() => inferenceConfigSchema)),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      performanceConfig: s.optional(s.lazy(() => bedrockAgentRuntimePerformanceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
