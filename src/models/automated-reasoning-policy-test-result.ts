import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregatedTestFindingsResultSchema,
  type AggregatedTestFindingsResult,
} from "./aggregated-test-findings-result.js";
import {
  automatedReasoningCheckFindingSchema,
  type AutomatedReasoningCheckFinding,
} from "./automated-reasoning-check-finding.js";
import {
  automatedReasoningPolicyTestCaseSchema,
  type AutomatedReasoningPolicyTestCase,
} from "./automated-reasoning-policy-test-case.js";
import { testRunResultSchema, type TestRunResult } from "./test-run-result.js";
import { testRunStatusSchema, type TestRunStatus } from "./test-run-status.js";

export type AutomatedReasoningPolicyTestResult = {
  testCase: AutomatedReasoningPolicyTestCase;
  /** The Amazon Resource Name (ARN) of the Automated Reasoning policy that was tested. */
  policyArn: string;
  /** The overall status of the test run (e.g., COMPLETED, FAILED, IN_PROGRESS). */
  testRunStatus: TestRunStatus;
  /**
   * Detailed findings from the test run, including any issues, violations, or unexpected behaviors
   * discovered.
   */
  testFindings?: AutomatedReasoningCheckFinding[];
  /**
   * The overall result of the test run, indicating whether the policy passed or failed validation.
   */
  testRunResult?: TestRunResult;
  /**
   * A summary of all test findings, aggregated to provide an overall assessment of policy quality
   * and correctness.
   */
  aggregatedTestFindingsResult?: AggregatedTestFindingsResult;
  /** The timestamp when the test results were last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyTestResultSchema: Schema<AutomatedReasoningPolicyTestResult> =
  s.object<AutomatedReasoningPolicyTestResult>(
    {
      testCase: automatedReasoningPolicyTestCaseSchema,
      policyArn: s.string(),
      testRunStatus: testRunStatusSchema,
      testFindings: s.optional(s.array(s.lazy(() => automatedReasoningCheckFindingSchema))),
      testRunResult: s.optional(s.lazy(() => testRunResultSchema)),
      aggregatedTestFindingsResult: s.optional(s.lazy(() => aggregatedTestFindingsResultSchema)),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
