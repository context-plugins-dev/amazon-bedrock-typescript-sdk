import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningCheckRule = {
  /** The unique identifier of the automated reasoning rule. */
  id?: string;
  /** The ARN of the automated reasoning policy version that contains this rule. */
  policyVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningCheckRuleSchema: Schema<AutomatedReasoningCheckRule> =
  s.object<AutomatedReasoningCheckRule>(
    {
      id: s.optional(s.string()),
      policyVersionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
