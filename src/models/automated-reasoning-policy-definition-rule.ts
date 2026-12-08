import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDefinitionRule = {
  /** The unique identifier of the rule within the policy. */
  id: string;
  /** The formal logic expression of the rule. */
  expression: string;
  /**
   * The human-readable form of the rule expression, often in natural language or simplified
   * notation.
   */
  alternateExpression?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDefinitionRuleSchema: Schema<AutomatedReasoningPolicyDefinitionRule> =
  s.object<AutomatedReasoningPolicyDefinitionRule>(
    {
      id: s.string(),
      expression: s.string(),
      alternateExpression: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
