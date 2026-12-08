import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeKnowledgeBaseRetrievalConfigurationSchema,
  type BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration,
} from "./bedrock-agent-runtime-knowledge-base-retrieval-configuration.js";

export type BedrockAgentRuntimeKnowledgeBase = {
  /** The unique identifier for a knowledge base associated with the inline agent. */
  knowledgeBaseId: string;
  /** The description of the knowledge base associated with the inline agent. */
  description: string;
  retrievalConfiguration?: BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeKnowledgeBaseSchema: Schema<BedrockAgentRuntimeKnowledgeBase> =
  s.object<BedrockAgentRuntimeKnowledgeBase>(
    {
      knowledgeBaseId: s.string(),
      description: s.string(),
      retrievalConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeKnowledgeBaseRetrievalConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
