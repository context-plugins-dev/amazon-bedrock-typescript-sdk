import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metadataConfigurationForRerankingSchema,
  type MetadataConfigurationForReranking,
} from "./metadata-configuration-for-reranking.js";
import {
  vectorSearchBedrockRerankingModelConfigurationSchema,
  type VectorSearchBedrockRerankingModelConfiguration,
} from "./vector-search-bedrock-reranking-model-configuration.js";

export type VectorSearchBedrockRerankingConfiguration = {
  modelConfiguration: VectorSearchBedrockRerankingModelConfiguration;
  /**
   * The maximum number of results to rerank. This limits how many of the initial vector search
   * results will be processed by the reranking model. A smaller number improves performance but may
   * exclude potentially relevant results.
   */
  numberOfRerankedResults?: number;
  metadataConfiguration?: MetadataConfigurationForReranking;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorSearchBedrockRerankingConfigurationSchema: Schema<VectorSearchBedrockRerankingConfiguration> =
  s.object<VectorSearchBedrockRerankingConfiguration>(
    {
      modelConfiguration: vectorSearchBedrockRerankingModelConfigurationSchema,
      numberOfRerankedResults: s.optional(s.int()),
      metadataConfiguration: s.optional(s.lazy(() => metadataConfigurationForRerankingSchema)),
    },
    { additionalProperties: s.json() },
  );
