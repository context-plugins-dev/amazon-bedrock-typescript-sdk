import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentPerformanceConfigurationSchema,
  type BedrockAgentPerformanceConfiguration,
} from "./bedrock-agent-performance-configuration.js";
import {
  knowledgeBasePromptTemplateSchema,
  type KnowledgeBasePromptTemplate,
} from "./knowledge-base-prompt-template.js";
import {
  promptInferenceConfigurationSchema,
  type PromptInferenceConfiguration,
} from "./prompt-inference-configuration.js";

export type KnowledgeBaseOrchestrationConfiguration = {
  promptTemplate?: KnowledgeBasePromptTemplate;
  /** Exactly one member is set. */
  inferenceConfig?: PromptInferenceConfiguration;
  /**
   * The additional model-specific request parameters as key-value pairs to be included in the
   * request to the foundation model.
   */
  additionalModelRequestFields?: Record<string, Record<string, unknown>>;
  performanceConfig?: BedrockAgentPerformanceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseOrchestrationConfigurationSchema: Schema<KnowledgeBaseOrchestrationConfiguration> =
  s.object<KnowledgeBaseOrchestrationConfiguration>(
    {
      promptTemplate: s.optional(s.lazy(() => knowledgeBasePromptTemplateSchema)),
      inferenceConfig: s.optional(s.lazy(() => promptInferenceConfigurationSchema)),
      additionalModelRequestFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      performanceConfig: s.optional(s.lazy(() => bedrockAgentPerformanceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
