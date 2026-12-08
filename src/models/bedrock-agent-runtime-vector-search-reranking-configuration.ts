import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeVectorSearchBedrockRerankingConfigurationSchema,
  type BedrockAgentRuntimeVectorSearchBedrockRerankingConfiguration,
} from "./bedrock-agent-runtime-vector-search-bedrock-reranking-configuration.js";

export type BedrockAgentRuntimeVectorSearchRerankingConfiguration = {
  /** The type of reranker model. @default "BEDROCK_RERANKING_MODEL" */
  type?: "BEDROCK_RERANKING_MODEL";
  bedrockRerankingConfiguration?: BedrockAgentRuntimeVectorSearchBedrockRerankingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeVectorSearchRerankingConfigurationSchema: Schema<BedrockAgentRuntimeVectorSearchRerankingConfiguration> =
  s.object<BedrockAgentRuntimeVectorSearchRerankingConfiguration>(
    {
      type: s.defaulted(s.literal("BEDROCK_RERANKING_MODEL"), "BEDROCK_RERANKING_MODEL"),
      bedrockRerankingConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeVectorSearchBedrockRerankingConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
