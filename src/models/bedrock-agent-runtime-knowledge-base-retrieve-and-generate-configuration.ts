import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeGenerationConfigurationSchema,
  type BedrockAgentRuntimeGenerationConfiguration,
} from "./bedrock-agent-runtime-generation-configuration.js";
import {
  bedrockAgentRuntimeKnowledgeBaseRetrievalConfigurationSchema,
  type BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration,
} from "./bedrock-agent-runtime-knowledge-base-retrieval-configuration.js";
import {
  bedrockAgentRuntimeOrchestrationConfigurationSchema,
  type BedrockAgentRuntimeOrchestrationConfiguration,
} from "./bedrock-agent-runtime-orchestration-configuration.js";

export type BedrockAgentRuntimeKnowledgeBaseRetrieveAndGenerateConfiguration = {
  /** The unique identifier of the knowledge base that is queried. */
  knowledgeBaseId: string;
  /** The ARN of the foundation model or inference profile used to generate a response. */
  modelArn: string;
  retrievalConfiguration?: BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration;
  generationConfiguration?: BedrockAgentRuntimeGenerationConfiguration;
  orchestrationConfiguration?: BedrockAgentRuntimeOrchestrationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeKnowledgeBaseRetrieveAndGenerateConfigurationSchema: Schema<BedrockAgentRuntimeKnowledgeBaseRetrieveAndGenerateConfiguration> =
  s.object<BedrockAgentRuntimeKnowledgeBaseRetrieveAndGenerateConfiguration>(
    {
      knowledgeBaseId: s.string(),
      modelArn: s.string(),
      retrievalConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeKnowledgeBaseRetrievalConfigurationSchema),
      ),
      generationConfiguration: s.optional(s.lazy(() => bedrockAgentRuntimeGenerationConfigurationSchema)),
      orchestrationConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeOrchestrationConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
