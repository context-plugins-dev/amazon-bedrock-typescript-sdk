import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeRetrievalResultContentColumnSchema,
  type TypeRetrievalResultContentColumn,
} from "./type-retrieval-result-content-column.js";

export type RetrievalResultContentColumn = {
  /** The name of the column. */
  columnName?: string;
  /** The value in the column. */
  columnValue?: string;
  /** The data type of the value. */
  type?: TypeRetrievalResultContentColumn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalResultContentColumnSchema: Schema<RetrievalResultContentColumn> =
  s.object<RetrievalResultContentColumn>(
    {
      columnName: s.optional(s.string()),
      columnValue: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeRetrievalResultContentColumnSchema)),
    },
    { additionalProperties: s.json() },
  );
