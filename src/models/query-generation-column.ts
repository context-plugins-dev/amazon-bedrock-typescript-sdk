import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inclusionQueryGenerationColumnSchema,
  type InclusionQueryGenerationColumn,
} from "./inclusion-query-generation-column.js";

export type QueryGenerationColumn = {
  /** The name of the column for which the other fields in this object apply. */
  name?: string;
  /**
   * A description of the column that helps the query engine understand the contents of the column.
   */
  description?: string;
  /**
   * Specifies whether to include or exclude the column during query generation. If you specify
   * EXCLUDE, the column will be ignored. If you specify INCLUDE, all other columns in the table
   * will be ignored.
   */
  inclusion?: InclusionQueryGenerationColumn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryGenerationColumnSchema: Schema<QueryGenerationColumn> = s.object<QueryGenerationColumn>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    inclusion: s.optional(s.lazy(() => inclusionQueryGenerationColumnSchema)),
  },
  { additionalProperties: s.json() },
);
