import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  expectedTypeMismatchedNodeOutputTypeFlowValidationDetailsSchema,
  type ExpectedTypeMismatchedNodeOutputTypeFlowValidationDetails,
} from "./expected-type-mismatched-node-output-type-flow-validation-details.js";

export type MismatchedNodeOutputTypeFlowValidationDetails = {
  /** The name of the node containing the output with the mismatched data type. */
  node: string;
  /** The name of the output with the mismatched data type. */
  output: string;
  /** The expected data type for the node output. */
  expectedType: ExpectedTypeMismatchedNodeOutputTypeFlowValidationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mismatchedNodeOutputTypeFlowValidationDetailsSchema: Schema<MismatchedNodeOutputTypeFlowValidationDetails> =
  s.object<MismatchedNodeOutputTypeFlowValidationDetails>(
    {
      node: s.string(),
      output: s.string(),
      expectedType: expectedTypeMismatchedNodeOutputTypeFlowValidationDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
