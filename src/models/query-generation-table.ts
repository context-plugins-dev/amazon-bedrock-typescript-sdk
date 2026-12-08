import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inclusionSchema, type Inclusion } from "./inclusion.js";
import { queryGenerationColumnSchema, type QueryGenerationColumn } from "./query-generation-column.js";

export type QueryGenerationTable = {
  /** The name of the table for which the other fields in this object apply. */
  name: string;
  /**
   * A description of the table that helps the query engine understand the contents of the table.
   */
  description?: string;
  /**
   * Specifies whether to include or exclude the table during query generation. If you specify
   * EXCLUDE, the table will be ignored. If you specify INCLUDE, all other tables will be ignored.
   */
  inclusion?: Inclusion;
  /** An array of objects, each of which defines information about a column in the table. */
  columns?: QueryGenerationColumn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryGenerationTableSchema: Schema<QueryGenerationTable> = s.object<QueryGenerationTable>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    inclusion: s.optional(s.lazy(() => inclusionSchema)),
    columns: s.optional(s.array(s.lazy(() => queryGenerationColumnSchema))),
  },
  { additionalProperties: s.json() },
);
