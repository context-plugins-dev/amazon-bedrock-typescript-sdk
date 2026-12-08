import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeGeneratedQuerySchema, type TypeGeneratedQuery } from "./type-generated-query.js";

export type GeneratedQuery = {
  /** The type of transformed query. */
  type?: TypeGeneratedQuery;
  /** An SQL query that corresponds to the natural language query. */
  sql?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generatedQuerySchema: Schema<GeneratedQuery> = s.object<GeneratedQuery>(
  {
    type: s.optional(s.lazy(() => typeGeneratedQuerySchema)),
    sql: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
