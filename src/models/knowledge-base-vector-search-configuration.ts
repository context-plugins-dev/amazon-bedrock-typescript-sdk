import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  implicitFilterConfigurationSchema,
  type ImplicitFilterConfiguration,
} from "./implicit-filter-configuration.js";
import {
  overrideSearchTypeAmazonBedrockEvaluationJobsApiSchema,
  type OverrideSearchTypeAmazonBedrockEvaluationJobsApi,
} from "./override-search-type-amazon-bedrock-evaluation-jobs-api.js";
import { retrievalFilterSchema, type RetrievalFilter } from "./retrieval-filter.js";
import {
  vectorSearchRerankingConfigurationSchema,
  type VectorSearchRerankingConfiguration,
} from "./vector-search-reranking-configuration.js";

export type KnowledgeBaseVectorSearchConfiguration = {
  /** The number of text chunks to retrieve; the number of results to return. */
  numberOfResults?: number;
  /**
   * By default, Amazon Bedrock decides a search strategy for you. If you're using an Amazon
   * OpenSearch Serverless vector store that contains a filterable text field, you can specify
   * whether to query the knowledge base with a HYBRID search using both vector embeddings and raw
   * text, or SEMANTIC search using only vector embeddings. For other vector store configurations,
   * only SEMANTIC search is available.
   */
  overrideSearchType?: OverrideSearchTypeAmazonBedrockEvaluationJobsApi;
  /** Exactly one member is set. */
  filter?: RetrievalFilter;
  implicitFilterConfiguration?: ImplicitFilterConfiguration;
  rerankingConfiguration?: VectorSearchRerankingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgeBaseVectorSearchConfigurationSchema: Schema<KnowledgeBaseVectorSearchConfiguration> =
  s.object<KnowledgeBaseVectorSearchConfiguration>(
    {
      numberOfResults: s.optional(s.int()),
      overrideSearchType: s.optional(s.lazy(() => overrideSearchTypeAmazonBedrockEvaluationJobsApiSchema)),
      filter: s.optional(s.lazy(() => retrievalFilterSchema)),
      implicitFilterConfiguration: s.optional(s.lazy(() => implicitFilterConfigurationSchema)),
      rerankingConfiguration: s.optional(s.lazy(() => vectorSearchRerankingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
