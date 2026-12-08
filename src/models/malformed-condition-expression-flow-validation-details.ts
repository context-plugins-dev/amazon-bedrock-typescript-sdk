import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MalformedConditionExpressionFlowValidationDetails = {
  /** The name of the node containing the malformed condition expression. */
  node: string;
  /** The name of the malformed condition. */
  condition: string;
  /** The error message describing why the condition expression is malformed. */
  cause: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const malformedConditionExpressionFlowValidationDetailsSchema: Schema<MalformedConditionExpressionFlowValidationDetails> =
  s.object<MalformedConditionExpressionFlowValidationDetails>(
    {
      node: s.string(),
      condition: s.string(),
      cause: s.string(),
    },
    { additionalProperties: s.json() },
  );
