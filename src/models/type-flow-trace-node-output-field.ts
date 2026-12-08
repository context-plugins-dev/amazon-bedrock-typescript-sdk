import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the output field for compatibility validation. */
export const TypeFlowTraceNodeOutputField = {
  String: "String",
  Number: "Number",
  Boolean: "Boolean",
  Object: "Object",
  Array: "Array",
} as const;
export type TypeFlowTraceNodeOutputField =
  | (typeof TypeFlowTraceNodeOutputField)[keyof typeof TypeFlowTraceNodeOutputField]
  | (string & {});

export const typeFlowTraceNodeOutputFieldSchema: EnumSchema<TypeFlowTraceNodeOutputField> =
  s.enumOf<TypeFlowTraceNodeOutputField>(TypeFlowTraceNodeOutputField);
