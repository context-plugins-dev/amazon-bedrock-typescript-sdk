import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeMetadataConfigurationForRerankingSchema,
  type BedrockAgentRuntimeMetadataConfigurationForReranking,
} from "./bedrock-agent-runtime-metadata-configuration-for-reranking.js";
import {
  managedSearchBedrockRerankingModelConfigurationSchema,
  type ManagedSearchBedrockRerankingModelConfiguration,
} from "./managed-search-bedrock-reranking-model-configuration.js";

export type ManagedSearchBedrockRerankingConfiguration = {
  modelConfiguration: ManagedSearchBedrockRerankingModelConfiguration;
  /** The number of results to return after reranking. */
  numberOfRerankedResults?: number;
  metadataConfiguration?: BedrockAgentRuntimeMetadataConfigurationForReranking;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedSearchBedrockRerankingConfigurationSchema: Schema<ManagedSearchBedrockRerankingConfiguration> =
  s.object<ManagedSearchBedrockRerankingConfiguration>(
    {
      modelConfiguration: managedSearchBedrockRerankingModelConfigurationSchema,
      numberOfRerankedResults: s.optional(s.int()),
      metadataConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeMetadataConfigurationForRerankingSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
