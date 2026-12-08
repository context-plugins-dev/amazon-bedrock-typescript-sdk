import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expectedResultSchema, type ExpectedResult } from "./expected-result.js";

export type AutomatedReasoningPolicyScenario = {
  /** The logical expression or condition that defines this test scenario. */
  expression: string;
  /**
   * An alternative way to express the same test scenario, used for validation and comparison
   * purposes.
   */
  alternateExpression: string;
  /**
   * The expected outcome when this scenario is evaluated against the policy (e.g., PASS, FAIL,
   * VIOLATION).
   */
  expectedResult: ExpectedResult;
  /**
   * The list of rule identifiers that are expected to be triggered or evaluated by this test
   * scenario.
   */
  ruleIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyScenarioSchema: Schema<AutomatedReasoningPolicyScenario> =
  s.object<AutomatedReasoningPolicyScenario>(
    {
      expression: s.string(),
      alternateExpression: s.string(),
      expectedResult: expectedResultSchema,
      ruleIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
