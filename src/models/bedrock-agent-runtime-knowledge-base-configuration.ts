import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeKnowledgeBaseRetrievalConfigurationSchema,
  type BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration,
} from "./bedrock-agent-runtime-knowledge-base-retrieval-configuration.js";

export type BedrockAgentRuntimeKnowledgeBaseConfiguration = {
  /** The unique identifier for a knowledge base attached to the agent. */
  knowledgeBaseId: string;
  retrievalConfiguration: BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeKnowledgeBaseConfigurationSchema: Schema<BedrockAgentRuntimeKnowledgeBaseConfiguration> =
  s.object<BedrockAgentRuntimeKnowledgeBaseConfiguration>(
    {
      knowledgeBaseId: s.string(),
      retrievalConfiguration: bedrockAgentRuntimeKnowledgeBaseRetrievalConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
