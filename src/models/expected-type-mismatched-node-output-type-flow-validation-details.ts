import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The expected data type for the node output. */
export const ExpectedTypeMismatchedNodeOutputTypeFlowValidationDetails = {
  String: "String",
  Number: "Number",
  Boolean: "Boolean",
  Object: "Object",
  Array: "Array",
} as const;
export type ExpectedTypeMismatchedNodeOutputTypeFlowValidationDetails =
  | (typeof ExpectedTypeMismatchedNodeOutputTypeFlowValidationDetails)[keyof typeof ExpectedTypeMismatchedNodeOutputTypeFlowValidationDetails]
  | (string & {});

export const expectedTypeMismatchedNodeOutputTypeFlowValidationDetailsSchema: EnumSchema<ExpectedTypeMismatchedNodeOutputTypeFlowValidationDetails> =
  s.enumOf<ExpectedTypeMismatchedNodeOutputTypeFlowValidationDetails>(
    ExpectedTypeMismatchedNodeOutputTypeFlowValidationDetails,
  );
