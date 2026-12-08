import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentRuntimeFieldForReranking = {
  /** The name of a metadata field to include in or exclude from consideration when reranking. */
  fieldName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeFieldForRerankingSchema: Schema<BedrockAgentRuntimeFieldForReranking> =
  s.object<BedrockAgentRuntimeFieldForReranking>(
    {
      fieldName: s.string(),
    },
    { additionalProperties: s.json() },
  );
