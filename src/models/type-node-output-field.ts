import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the output field for compatibility validation. */
export const TypeNodeOutputField = {
  String: "String",
  Number: "Number",
  Boolean: "Boolean",
  Object: "Object",
  Array: "Array",
} as const;
export type TypeNodeOutputField =
  | (typeof TypeNodeOutputField)[keyof typeof TypeNodeOutputField]
  | (string & {});

export const typeNodeOutputFieldSchema: EnumSchema<TypeNodeOutputField> =
  s.enumOf<TypeNodeOutputField>(TypeNodeOutputField);
