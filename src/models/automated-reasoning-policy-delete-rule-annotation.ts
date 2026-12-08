import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDeleteRuleAnnotation = {
  /** The unique identifier of the rule to delete from the policy. */
  ruleId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDeleteRuleAnnotationSchema: Schema<AutomatedReasoningPolicyDeleteRuleAnnotation> =
  s.object<AutomatedReasoningPolicyDeleteRuleAnnotation>(
    {
      ruleId: s.string(),
    },
    { additionalProperties: s.json() },
  );
