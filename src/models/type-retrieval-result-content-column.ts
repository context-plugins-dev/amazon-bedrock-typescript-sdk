import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the value. */
export const TypeRetrievalResultContentColumn = {
  Blob: "BLOB",
  Boolean: "BOOLEAN",
  Double: "DOUBLE",
  Null: "NULL",
  Long: "LONG",
  String: "STRING",
} as const;
export type TypeRetrievalResultContentColumn =
  | (typeof TypeRetrievalResultContentColumn)[keyof typeof TypeRetrievalResultContentColumn]
  | (string & {});

export const typeRetrievalResultContentColumnSchema: EnumSchema<TypeRetrievalResultContentColumn> =
  s.enumOf<TypeRetrievalResultContentColumn>(TypeRetrievalResultContentColumn);
