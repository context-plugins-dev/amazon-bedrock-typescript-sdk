import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyTestResultSchema,
  type AutomatedReasoningPolicyTestResult,
} from "./automated-reasoning-policy-test-result.js";

export type ListAutomatedReasoningPolicyTestResultsResponse = {
  /**
   * A list of test results, each containing information about how the policy performed on specific
   * test scenarios.
   */
  testResults: AutomatedReasoningPolicyTestResult[];
  /** A pagination token to use in subsequent requests to retrieve additional test results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomatedReasoningPolicyTestResultsResponseSchema: Schema<ListAutomatedReasoningPolicyTestResultsResponse> =
  s.object<ListAutomatedReasoningPolicyTestResultsResponse>(
    {
      testResults: s.array(s.lazy(() => automatedReasoningPolicyTestResultSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
