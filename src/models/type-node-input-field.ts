import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the input field for compatibility validation. */
export const TypeNodeInputField = {
  String: "String",
  Number: "Number",
  Boolean: "Boolean",
  Object: "Object",
  Array: "Array",
} as const;
export type TypeNodeInputField = (typeof TypeNodeInputField)[keyof typeof TypeNodeInputField] | (string & {});

export const typeNodeInputFieldSchema: EnumSchema<TypeNodeInputField> =
  s.enumOf<TypeNodeInputField>(TypeNodeInputField);
