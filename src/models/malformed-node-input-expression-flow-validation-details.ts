import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MalformedNodeInputExpressionFlowValidationDetails = {
  /** The name of the node containing the malformed input expression. */
  node: string;
  /** The name of the input with the malformed expression. */
  input: string;
  /** The error message describing why the input expression is malformed. */
  cause: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const malformedNodeInputExpressionFlowValidationDetailsSchema: Schema<MalformedNodeInputExpressionFlowValidationDetails> =
  s.object<MalformedNodeInputExpressionFlowValidationDetails>(
    {
      node: s.string(),
      input: s.string(),
      cause: s.string(),
    },
    { additionalProperties: s.json() },
  );
