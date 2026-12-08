import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalResultSqlLocation = {
  /** The SQL query used to retrieve the result. */
  query?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultSqlLocationSchema: Schema<RetrievalResultSqlLocation> =
  s.object<RetrievalResultSqlLocation>(
    {
      query: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
