import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRerankingMetadataSelectiveModeConfigurationSchema,
  type BedrockAgentRerankingMetadataSelectiveModeConfiguration,
} from "./bedrock-agent-reranking-metadata-selective-mode-configuration.js";
import {
  selectionModeAmazonBedrockFlowsApiSchema,
  type SelectionModeAmazonBedrockFlowsApi,
} from "./selection-mode-amazon-bedrock-flows-api.js";

export type BedrockAgentMetadataConfigurationForReranking = {
  /** The mode for selecting metadata fields for reranking. */
  selectionMode: SelectionModeAmazonBedrockFlowsApi;
  /** Exactly one member is set. */
  selectiveModeConfiguration?: BedrockAgentRerankingMetadataSelectiveModeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentMetadataConfigurationForRerankingSchema: Schema<BedrockAgentMetadataConfigurationForReranking> =
  s.object<BedrockAgentMetadataConfigurationForReranking>(
    {
      selectionMode: selectionModeAmazonBedrockFlowsApiSchema,
      selectiveModeConfiguration: s.optional(
        s.lazy(() => bedrockAgentRerankingMetadataSelectiveModeConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
