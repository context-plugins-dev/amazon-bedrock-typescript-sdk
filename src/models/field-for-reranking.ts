import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldForReranking = {
  /** The name of the metadata field to be used during the reranking process. */
  fieldName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldForRerankingSchema: Schema<FieldForReranking> = s.object<FieldForReranking>(
  {
    fieldName: s.string(),
  },
  { additionalProperties: s.json() },
);
