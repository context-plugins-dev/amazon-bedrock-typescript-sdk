import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DuplicateConditionExpressionFlowValidationDetails = {
  /** The name of the node containing the duplicate condition expressions. */
  node: string;
  /** The duplicated condition expression. */
  expression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const duplicateConditionExpressionFlowValidationDetailsSchema: Schema<DuplicateConditionExpressionFlowValidationDetails> =
  s.object<DuplicateConditionExpressionFlowValidationDetails>(
    {
      node: s.string(),
      expression: s.string(),
    },
    { additionalProperties: s.json() },
  );
