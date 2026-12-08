import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CuratedQuery = {
  /** An example natural language query. */
  naturalLanguage: string;
  /** The SQL equivalent of the natural language query. */
  sql: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const curatedQuerySchema: Schema<CuratedQuery> = s.object<CuratedQuery>(
  {
    naturalLanguage: s.string(),
    sql: s.string(),
  },
  { additionalProperties: s.json() },
);
