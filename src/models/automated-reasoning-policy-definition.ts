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

export type AutomatedReasoningPolicyDefinition = {
  /** The version of the policy definition format. */
  version?: string;
  /**
   * The custom user-defined vairable types used in the policy. Types are enum-based variable types
   * that provide additional context beyond the predefined variable types.
   */
  types?: AutomatedReasoningPolicyDefinitionType[];
  /**
   * The formal logic rules extracted from the source document. Rules define the logical constraints
   * that determine whether model responses are valid, invalid, or satisfiable.
   */
  rules?: AutomatedReasoningPolicyDefinitionRule[];
  /**
   * The variables that represent concepts in the policy. Variables can have values assigned when
   * translating natural language into formal logic. Their descriptions are crucial for accurate
   * translation.
   */
  variables?: AutomatedReasoningPolicyDefinitionVariable[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDefinitionSchema: Schema<AutomatedReasoningPolicyDefinition> =
  s.object<AutomatedReasoningPolicyDefinition>(
    {
      version: s.optional(s.string()),
      types: s.optional(s.array(s.lazy(() => automatedReasoningPolicyDefinitionTypeSchema))),
      rules: s.optional(s.array(s.lazy(() => automatedReasoningPolicyDefinitionRuleSchema))),
      variables: s.optional(s.array(s.lazy(() => automatedReasoningPolicyDefinitionVariableSchema))),
    },
    { additionalProperties: s.json() },
  );
