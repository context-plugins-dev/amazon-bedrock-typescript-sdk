import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeRerankingMetadataSelectiveModeConfigurationSchema,
  type BedrockAgentRuntimeRerankingMetadataSelectiveModeConfiguration,
} from "./bedrock-agent-runtime-reranking-metadata-selective-mode-configuration.js";
import { selectionModeSchema, type SelectionMode } from "./selection-mode.js";

export type BedrockAgentRuntimeMetadataConfigurationForReranking = {
  /**
   * Specifies whether to consider all metadata when reranking, or only the metadata that you
   * select. If you specify SELECTIVE, include the selectiveModeConfiguration field.
   */
  selectionMode: SelectionMode;
  /** Exactly one member is set. */
  selectiveModeConfiguration?: BedrockAgentRuntimeRerankingMetadataSelectiveModeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeMetadataConfigurationForRerankingSchema: Schema<BedrockAgentRuntimeMetadataConfigurationForReranking> =
  s.object<BedrockAgentRuntimeMetadataConfigurationForReranking>(
    {
      selectionMode: selectionModeSchema,
      selectiveModeConfiguration: s.optional(
        s.lazy(() => bedrockAgentRuntimeRerankingMetadataSelectiveModeConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
