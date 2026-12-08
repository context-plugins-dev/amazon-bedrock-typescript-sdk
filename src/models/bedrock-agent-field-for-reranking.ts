import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentFieldForReranking = {
  /** The name of the metadata field to include or exclude during reranking. */
  fieldName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentFieldForRerankingSchema: Schema<BedrockAgentFieldForReranking> =
  s.object<BedrockAgentFieldForReranking>(
    {
      fieldName: s.string(),
    },
    { additionalProperties: s.json() },
  );
