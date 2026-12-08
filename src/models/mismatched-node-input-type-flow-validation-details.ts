import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expectedTypeSchema, type ExpectedType } from "./expected-type.js";

export type MismatchedNodeInputTypeFlowValidationDetails = {
  /** The name of the node containing the input with the mismatched data type. */
  node: string;
  /** The name of the input with the mismatched data type. */
  input: string;
  /** The expected data type for the node input. */
  expectedType: ExpectedType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mismatchedNodeInputTypeFlowValidationDetailsSchema: Schema<MismatchedNodeInputTypeFlowValidationDetails> =
  s.object<MismatchedNodeInputTypeFlowValidationDetails>(
    {
      node: s.string(),
      input: s.string(),
      expectedType: expectedTypeSchema,
    },
    { additionalProperties: s.json() },
  );
