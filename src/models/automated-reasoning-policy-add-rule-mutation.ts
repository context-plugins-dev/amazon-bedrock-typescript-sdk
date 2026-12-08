import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionRuleSchema,
  type AutomatedReasoningPolicyDefinitionRule,
} from "./automated-reasoning-policy-definition-rule.js";

export type AutomatedReasoningPolicyAddRuleMutation = {
  rule: AutomatedReasoningPolicyDefinitionRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAddRuleMutationSchema: Schema<AutomatedReasoningPolicyAddRuleMutation> =
  s.object<AutomatedReasoningPolicyAddRuleMutation>(
    {
      rule: automatedReasoningPolicyDefinitionRuleSchema,
    },
    { additionalProperties: s.json() },
  );
