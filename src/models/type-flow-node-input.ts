import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the data type of the input. If the input doesn't match this type at runtime, a
 * validation error will be thrown.
 */
export const TypeFlowNodeInput = {
  String: "String",
  Number: "Number",
  Boolean: "Boolean",
  Object: "Object",
  Array: "Array",
} as const;
export type TypeFlowNodeInput = (typeof TypeFlowNodeInput)[keyof typeof TypeFlowNodeInput] | (string & {});

export const typeFlowNodeInputSchema: EnumSchema<TypeFlowNodeInput> =
  s.enumOf<TypeFlowNodeInput>(TypeFlowNodeInput);
