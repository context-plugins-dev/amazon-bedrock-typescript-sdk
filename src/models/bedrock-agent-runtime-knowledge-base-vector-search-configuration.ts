import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeImplicitFilterConfigurationSchema,
  type BedrockAgentRuntimeImplicitFilterConfiguration,
} from "./bedrock-agent-runtime-implicit-filter-configuration.js";
import {
  bedrockAgentRuntimeVectorSearchRerankingConfigurationSchema,
  type BedrockAgentRuntimeVectorSearchRerankingConfiguration,
} from "./bedrock-agent-runtime-vector-search-reranking-configuration.js";
import { overrideSearchTypeSchema, type OverrideSearchType } from "./override-search-type.js";
import { retrievalFilterSchema, type RetrievalFilter } from "./retrieval-filter.js";

export type BedrockAgentRuntimeKnowledgeBaseVectorSearchConfiguration = {
  /** The number of source chunks to retrieve. */
  numberOfResults?: number;
  /**
   * By default, Amazon Bedrock decides a search strategy for you. If you're using an Amazon
   * OpenSearch Serverless vector store that contains a filterable text field, you can specify
   * whether to query the knowledge base with a HYBRID search using both vector embeddings and raw
   * text, or SEMANTIC search using only vector embeddings. For other vector store configurations,
   * only SEMANTIC search is available. For more information, see Test a knowledge base.
   */
  overrideSearchType?: OverrideSearchType;
  /** Exactly one member is set. */
  filter?: RetrievalFilter;
  rerankingConfiguration?: BedrockAgentRuntimeVectorSearchRerankingConfiguration;
  implicitFilterConfiguration?: BedrockAgentRuntimeImplicitFilterConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeKnowledgeBaseVectorSearchConfigurationSchema: Schema<BedrockAgentRuntimeKnowledgeBaseVectorSearchConfiguration> =
  s.object<BedrockAgentRuntimeKnowledgeBaseVectorSearchConfiguration>(
    {
      numberOfResults: s.optional(s.int()),
      overrideSearchType: s.optional(s.lazy(() => overrideSearchTypeSchema)),
      filter: s.optional(s.lazy(() => retrievalFilterSchema)),
      rerankingConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeVectorSearchRerankingConfigurationSchema),
      ),
      implicitFilterConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeImplicitFilterConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
