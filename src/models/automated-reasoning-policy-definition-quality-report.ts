import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionTypeValuePairSchema,
  type AutomatedReasoningPolicyDefinitionTypeValuePair,
} from "./automated-reasoning-policy-definition-type-value-pair.js";
import {
  automatedReasoningPolicyDisjointRuleSetSchema,
  type AutomatedReasoningPolicyDisjointRuleSet,
} from "./automated-reasoning-policy-disjoint-rule-set.js";

export type AutomatedReasoningPolicyDefinitionQualityReport = {
  /** The total number of custom types defined in the policy. */
  typeCount: number;
  /** The total number of variables defined in the policy. */
  variableCount: number;
  /** The total number of rules defined in the policy. */
  ruleCount: number;
  /**
   * A list of custom types that are defined but not referenced by any variables or rules,
   * suggesting they may be unnecessary.
   */
  unusedTypes: string[];
  /**
   * A list of type values that are defined but never used in any rules, indicating potential
   * cleanup opportunities.
   */
  unusedTypeValues: AutomatedReasoningPolicyDefinitionTypeValuePair[];
  /**
   * A list of variables that are defined but not referenced by any rules, suggesting they may be
   * unnecessary.
   */
  unusedVariables: string[];
  /**
   * A list of rules that may conflict with each other, potentially leading to inconsistent policy
   * behavior.
   */
  conflictingRules: string[];
  /**
   * Groups of rules that operate on completely separate sets of variables, indicating the policy
   * may be addressing multiple unrelated concerns.
   */
  disjointRuleSets: AutomatedReasoningPolicyDisjointRuleSet[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyDefinitionQualityReportSchema: Schema<AutomatedReasoningPolicyDefinitionQualityReport> =
  s.object<AutomatedReasoningPolicyDefinitionQualityReport>(
    {
      typeCount: s.int(),
      variableCount: s.int(),
      ruleCount: s.int(),
      unusedTypes: s.array(s.string()),
      unusedTypeValues: s.array(s.lazy(() => automatedReasoningPolicyDefinitionTypeValuePairSchema)),
      unusedVariables: s.array(s.string()),
      conflictingRules: s.array(s.string()),
      disjointRuleSets: s.array(s.lazy(() => automatedReasoningPolicyDisjointRuleSetSchema)),
    },
    { additionalProperties: s.json() },
  );
