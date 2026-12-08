import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeKnowledgeBaseVectorSearchConfigurationSchema,
  type BedrockAgentRuntimeKnowledgeBaseVectorSearchConfiguration,
} from "./bedrock-agent-runtime-knowledge-base-vector-search-configuration.js";
import {
  managedSearchConfigurationSchema,
  type ManagedSearchConfiguration,
} from "./managed-search-configuration.js";

export type BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration = {
  vectorSearchConfiguration?: BedrockAgentRuntimeKnowledgeBaseVectorSearchConfiguration;
  managedSearchConfiguration?: ManagedSearchConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeKnowledgeBaseRetrievalConfigurationSchema: Schema<BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration> =
  s.object<BedrockAgentRuntimeKnowledgeBaseRetrievalConfiguration>(
    {
      vectorSearchConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeKnowledgeBaseVectorSearchConfigurationSchema),
      ),
      managedSearchConfiguration: s.optional(s.lazy(() => managedSearchConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
