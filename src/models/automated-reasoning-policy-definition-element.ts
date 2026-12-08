import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionRuleSchema,
  type AutomatedReasoningPolicyDefinitionRule,
} from "./automated-reasoning-policy-definition-rule.js";
import {
  automatedReasoningPolicyDefinitionTypeSchema,
  type AutomatedReasoningPolicyDefinitionType,
} from "./automated-reasoning-policy-definition-type.js";
import {
  automatedReasoningPolicyDefinitionVariableSchema,
  type AutomatedReasoningPolicyDefinitionVariable,
} from "./automated-reasoning-policy-definition-variable.js";

/** Exactly one member is set. */
export type AutomatedReasoningPolicyDefinitionElement = {
  policyDefinitionVariable?: AutomatedReasoningPolicyDefinitionVariable;
  policyDefinitionType?: AutomatedReasoningPolicyDefinitionType;
  policyDefinitionRule?: AutomatedReasoningPolicyDefinitionRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDefinitionElementSchema: Schema<AutomatedReasoningPolicyDefinitionElement> =
  s.object<AutomatedReasoningPolicyDefinitionElement>(
    {
      policyDefinitionVariable: s.optional(s.lazy(() => automatedReasoningPolicyDefinitionVariableSchema)),
      policyDefinitionType: s.optional(s.lazy(() => automatedReasoningPolicyDefinitionTypeSchema)),
      policyDefinitionRule: s.optional(s.lazy(() => automatedReasoningPolicyDefinitionRuleSchema)),
    },
    { additionalProperties: s.json() },
  );
