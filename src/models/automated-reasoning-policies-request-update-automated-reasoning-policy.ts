import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionSchema,
  type AutomatedReasoningPolicyDefinition,
} from "./automated-reasoning-policy-definition.js";

export type AutomatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicy = {
  policyDefinition: AutomatedReasoningPolicyDefinition;
  /** The updated name for the Automated Reasoning policy. */
  name?: string;
  /** The updated description for the Automated Reasoning policy. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicySchema: Schema<AutomatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicy> =
  s.object<AutomatedReasoningPoliciesRequestUpdateAutomatedReasoningPolicy>(
    {
      policyDefinition: automatedReasoningPolicyDefinitionSchema,
      name: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
