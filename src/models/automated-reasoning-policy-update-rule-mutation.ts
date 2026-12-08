import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionRuleSchema,
  type AutomatedReasoningPolicyDefinitionRule,
} from "./automated-reasoning-policy-definition-rule.js";

export type AutomatedReasoningPolicyUpdateRuleMutation = {
  rule: AutomatedReasoningPolicyDefinitionRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyUpdateRuleMutationSchema: Schema<AutomatedReasoningPolicyUpdateRuleMutation> =
  s.object<AutomatedReasoningPolicyUpdateRuleMutation>(
    {
      rule: automatedReasoningPolicyDefinitionRuleSchema,
    },
    { additionalProperties: s.json() },
  );
