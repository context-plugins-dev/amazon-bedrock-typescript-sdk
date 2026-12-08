import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the output. If the output doesn't match this type at runtime, a validation error
 * will be thrown.
 */
export const TypeFlowNodeOutput = {
  String: "String",
  Number: "Number",
  Boolean: "Boolean",
  Object: "Object",
  Array: "Array",
} as const;
export type TypeFlowNodeOutput = (typeof TypeFlowNodeOutput)[keyof typeof TypeFlowNodeOutput] | (string & {});

export const typeFlowNodeOutputSchema: EnumSchema<TypeFlowNodeOutput> =
  s.enumOf<TypeFlowNodeOutput>(TypeFlowNodeOutput);
