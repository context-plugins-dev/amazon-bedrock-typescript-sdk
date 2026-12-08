import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  expectedAggregatedFindingsResultAutomatedReasoningPolicyTestCaseSchema,
  type ExpectedAggregatedFindingsResultAutomatedReasoningPolicyTestCase,
} from "./expected-aggregated-findings-result-automated-reasoning-policy-test-case.js";

export type AutomatedReasoningPolicyTestCase = {
  /** The unique identifier of the test. */
  testCaseId: string;
  /**
   * The output content to be validated by the policy, typically representing a foundation model
   * response.
   */
  guardContent: string;
  /**
   * The input query or prompt that generated the content. This provides context for the validation.
   */
  queryContent?: string;
  /** The expected result of the Automated Reasoning check for this test. */
  expectedAggregatedFindingsResult?: ExpectedAggregatedFindingsResultAutomatedReasoningPolicyTestCase;
  /** The timestamp when the test was created. */
  createdAt: Date;
  /** The timestamp when the test was last updated. */
  updatedAt: Date;
  /**
   * The minimum confidence level for logic validation. Content meeting this threshold is considered
   * high-confidence and can be validated.
   */
  confidenceThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyTestCaseSchema: Schema<AutomatedReasoningPolicyTestCase> =
  s.object<AutomatedReasoningPolicyTestCase>(
    {
      testCaseId: s.string(),
      guardContent: s.string(),
      queryContent: s.optional(s.string()),
      expectedAggregatedFindingsResult: s.optional(
        s.lazy(() => expectedAggregatedFindingsResultAutomatedReasoningPolicyTestCaseSchema),
      ),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      confidenceThreshold: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
