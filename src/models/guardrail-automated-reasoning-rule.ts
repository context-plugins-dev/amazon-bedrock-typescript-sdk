import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailAutomatedReasoningRule = {
  /** The unique identifier of the automated reasoning rule. */
  identifier?: string;
  /** The ARN of the automated reasoning policy version that contains this rule. */
  policyVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailAutomatedReasoningRuleSchema: Schema<GuardrailAutomatedReasoningRule> =
  s.object<GuardrailAutomatedReasoningRule>(
    {
      identifier: s.optional(s.string()),
      policyVersionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
