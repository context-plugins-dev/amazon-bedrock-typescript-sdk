import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPolicyDisjointRuleSet = {
  /** The set of variables that are used by the rules in this disjoint set. */
  variables: string[];
  /** The list of rules that form this disjoint set, all operating on the same set of variables. */
  rules: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDisjointRuleSetSchema: Schema<AutomatedReasoningPolicyDisjointRuleSet> =
  s.object<AutomatedReasoningPolicyDisjointRuleSet>(
    {
      variables: s.array(s.string()),
      rules: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
