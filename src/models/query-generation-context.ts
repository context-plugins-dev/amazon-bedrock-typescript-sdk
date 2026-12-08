import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { curatedQuerySchema, type CuratedQuery } from "./curated-query.js";
import { queryGenerationTableSchema, type QueryGenerationTable } from "./query-generation-table.js";

export type QueryGenerationContext = {
  /** An array of objects, each of which defines information about a table in the database. */
  tables?: QueryGenerationTable[];
  /**
   * An array of objects, each of which defines information about example queries to help the query
   * engine generate appropriate SQL queries.
   */
  curatedQueries?: CuratedQuery[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryGenerationContextSchema: Schema<QueryGenerationContext> = s.object<QueryGenerationContext>(
  {
    tables: s.optional(s.array(s.lazy(() => queryGenerationTableSchema))),
    curatedQueries: s.optional(s.array(s.lazy(() => curatedQuerySchema))),
  },
  { additionalProperties: s.json() },
);
