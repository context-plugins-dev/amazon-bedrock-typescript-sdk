import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentVectorSearchBedrockRerankingConfigurationSchema,
  type BedrockAgentVectorSearchBedrockRerankingConfiguration,
} from "./bedrock-agent-vector-search-bedrock-reranking-configuration.js";

export type BedrockAgentVectorSearchRerankingConfiguration = {
  /**
   * Specifies the type of reranking model to use. Currently, the only supported value is
   * BEDROCK_RERANKING_MODEL.
   *
   * @default "BEDROCK_RERANKING_MODEL"
   */
  type?: "BEDROCK_RERANKING_MODEL";
  bedrockRerankingConfiguration?: BedrockAgentVectorSearchBedrockRerankingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentVectorSearchRerankingConfigurationSchema: Schema<BedrockAgentVectorSearchRerankingConfiguration> =
  s.object<BedrockAgentVectorSearchRerankingConfiguration>(
    {
      type: s.defaulted(s.literal("BEDROCK_RERANKING_MODEL"), "BEDROCK_RERANKING_MODEL"),
      bedrockRerankingConfiguration: s.optional(
        s.lazy(() => bedrockAgentVectorSearchBedrockRerankingConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
