import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeFieldForRerankingSchema,
  type BedrockAgentRuntimeFieldForReranking,
} from "./bedrock-agent-runtime-field-for-reranking.js";

/** Exactly one member is set. */
export type BedrockAgentRuntimeRerankingMetadataSelectiveModeConfiguration = {
  /**
   * An array of objects, each of which specifies a metadata field to include in consideration when
   * reranking. The remaining metadata fields are ignored.
   */
  fieldsToInclude?: BedrockAgentRuntimeFieldForReranking[];
  /**
   * An array of objects, each of which specifies a metadata field to exclude from consideration
   * when reranking.
   */
  fieldsToExclude?: BedrockAgentRuntimeFieldForReranking[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeRerankingMetadataSelectiveModeConfigurationSchema: Schema<BedrockAgentRuntimeRerankingMetadataSelectiveModeConfiguration> =
  s.object<BedrockAgentRuntimeRerankingMetadataSelectiveModeConfiguration>(
    {
      fieldsToInclude: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeFieldForRerankingSchema))),
      fieldsToExclude: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeFieldForRerankingSchema))),
    },
    { additionalProperties: s.json() },
  );
