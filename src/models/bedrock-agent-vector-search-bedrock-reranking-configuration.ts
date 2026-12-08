import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentMetadataConfigurationForRerankingSchema,
  type BedrockAgentMetadataConfigurationForReranking,
} from "./bedrock-agent-metadata-configuration-for-reranking.js";
import {
  bedrockAgentVectorSearchBedrockRerankingModelConfigurationSchema,
  type BedrockAgentVectorSearchBedrockRerankingModelConfiguration,
} from "./bedrock-agent-vector-search-bedrock-reranking-model-configuration.js";

export type BedrockAgentVectorSearchBedrockRerankingConfiguration = {
  modelConfiguration: BedrockAgentVectorSearchBedrockRerankingModelConfiguration;
  /** Specifies the number of results to return after reranking. */
  numberOfRerankedResults?: number;
  metadataConfiguration?: BedrockAgentMetadataConfigurationForReranking;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentVectorSearchBedrockRerankingConfigurationSchema: Schema<BedrockAgentVectorSearchBedrockRerankingConfiguration> =
  s.object<BedrockAgentVectorSearchBedrockRerankingConfiguration>(
    {
      modelConfiguration: bedrockAgentVectorSearchBedrockRerankingModelConfigurationSchema,
      numberOfRerankedResults: s.optional(s.int()),
      metadataConfiguration: s.optional(s.lazy(() => bedrockAgentMetadataConfigurationForRerankingSchema)),
    },
    { additionalProperties: s.json() },
  );
