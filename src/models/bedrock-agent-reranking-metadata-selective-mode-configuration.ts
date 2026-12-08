import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentFieldForRerankingSchema,
  type BedrockAgentFieldForReranking,
} from "./bedrock-agent-field-for-reranking.js";

/** Exactly one member is set. */
export type BedrockAgentRerankingMetadataSelectiveModeConfiguration = {
  /** Specifies the metadata fields to include in the reranking process. */
  fieldsToInclude?: BedrockAgentFieldForReranking[];
  /** Specifies the metadata fields to exclude from the reranking process. */
  fieldsToExclude?: BedrockAgentFieldForReranking[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRerankingMetadataSelectiveModeConfigurationSchema: Schema<BedrockAgentRerankingMetadataSelectiveModeConfiguration> =
  s.object<BedrockAgentRerankingMetadataSelectiveModeConfiguration>(
    {
      fieldsToInclude: s.optional(s.array(s.lazy(() => bedrockAgentFieldForRerankingSchema))),
      fieldsToExclude: s.optional(s.array(s.lazy(() => bedrockAgentFieldForRerankingSchema))),
    },
    { additionalProperties: s.json() },
  );
