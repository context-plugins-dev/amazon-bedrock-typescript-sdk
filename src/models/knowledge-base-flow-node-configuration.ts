import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentGuardrailConfigurationSchema,
  type BedrockAgentGuardrailConfiguration,
} from "./bedrock-agent-guardrail-configuration.js";
import {
  bedrockAgentVectorSearchRerankingConfigurationSchema,
  type BedrockAgentVectorSearchRerankingConfiguration,
} from "./bedrock-agent-vector-search-reranking-configuration.js";
import {
  knowledgeBaseOrchestrationConfigurationSchema,
  type KnowledgeBaseOrchestrationConfiguration,
} from "./knowledge-base-orchestration-configuration.js";
import {
  knowledgeBasePromptTemplateSchema,
  type KnowledgeBasePromptTemplate,
} from "./knowledge-base-prompt-template.js";
import {
  promptInferenceConfigurationSchema,
  type PromptInferenceConfiguration,
} from "./prompt-inference-configuration.js";

export type KnowledgeBaseFlowNodeConfiguration = {
  /** The unique identifier of the knowledge base to query. */
  knowledgeBaseId: string;
  /**
   * The unique identifier of the model or inference profile to use to generate a response from the
   * query results. Omit this field if you want to return the retrieved results as an array.
   */
  modelId?: string;
  guardrailConfiguration?: BedrockAgentGuardrailConfiguration;
  /** The number of results to retrieve from the knowledge base. */
  numberOfResults?: number;
  promptTemplate?: KnowledgeBasePromptTemplate;
  /** Exactly one member is set. */
  inferenceConfiguration?: PromptInferenceConfiguration;
  rerankingConfiguration?: BedrockAgentVectorSearchRerankingConfiguration;
  orchestrationConfiguration?: KnowledgeBaseOrchestrationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseFlowNodeConfigurationSchema: Schema<KnowledgeBaseFlowNodeConfiguration> =
  s.object<KnowledgeBaseFlowNodeConfiguration>(
    {
      knowledgeBaseId: s.string(),
      modelId: s.optional(s.string()),
      guardrailConfiguration: s.optional(s.lazy(() => bedrockAgentGuardrailConfigurationSchema)),
      numberOfResults: s.optional(s.int()),
      promptTemplate: s.optional(s.lazy(() => knowledgeBasePromptTemplateSchema)),
      inferenceConfiguration: s.optional(s.lazy(() => promptInferenceConfigurationSchema)),
      rerankingConfiguration: s.optional(s.lazy(() => bedrockAgentVectorSearchRerankingConfigurationSchema)),
      orchestrationConfiguration: s.optional(s.lazy(() => knowledgeBaseOrchestrationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
