import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vectorSearchBedrockRerankingConfigurationSchema,
  type VectorSearchBedrockRerankingConfiguration,
} from "./vector-search-bedrock-reranking-configuration.js";

export type VectorSearchRerankingConfiguration = {
  /**
   * The type of reranking to apply to vector search results. Currently, the only supported value is
   * BEDROCK, which uses Amazon Bedrock foundation models for reranking.
   *
   * @default "BEDROCK_RERANKING_MODEL"
   */
  type?: "BEDROCK_RERANKING_MODEL";
  bedrockRerankingConfiguration?: VectorSearchBedrockRerankingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorSearchRerankingConfigurationSchema: Schema<VectorSearchRerankingConfiguration> =
  s.object<VectorSearchRerankingConfiguration>(
    {
      type: s.defaulted(s.literal("BEDROCK_RERANKING_MODEL"), "BEDROCK_RERANKING_MODEL"),
      bedrockRerankingConfiguration: s.optional(
        s.lazy(() => vectorSearchBedrockRerankingConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
