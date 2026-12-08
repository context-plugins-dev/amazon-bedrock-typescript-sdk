import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyUpdateRuleAnnotation = {
  /** The unique identifier of the rule to update. */
  ruleId: string;
  /** The new formal logical expression for the rule, replacing the previous expression. */
  expression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyUpdateRuleAnnotationSchema: Schema<AutomatedReasoningPolicyUpdateRuleAnnotation> =
  s.object<AutomatedReasoningPolicyUpdateRuleAnnotation>(
    {
      ruleId: s.string(),
      expression: s.string(),
    },
    { additionalProperties: s.json() },
  );
