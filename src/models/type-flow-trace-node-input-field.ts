import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the input field for compatibility validation. */
export const TypeFlowTraceNodeInputField = {
  String: "String",
  Number: "Number",
  Boolean: "Boolean",
  Object: "Object",
  Array: "Array",
} as const;
export type TypeFlowTraceNodeInputField =
  | (typeof TypeFlowTraceNodeInputField)[keyof typeof TypeFlowTraceNodeInputField]
  | (string & {});

export const typeFlowTraceNodeInputFieldSchema: EnumSchema<TypeFlowTraceNodeInputField> =
  s.enumOf<TypeFlowTraceNodeInputField>(TypeFlowTraceNodeInputField);
