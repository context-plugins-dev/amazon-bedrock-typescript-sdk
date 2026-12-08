import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyTestCaseSchema,
  type AutomatedReasoningPolicyTestCase,
} from "./automated-reasoning-policy-test-case.js";

export type ListAutomatedReasoningPolicyTestCasesResponse = {
  /** A list of tests for the specified policy. */
  testCases: AutomatedReasoningPolicyTestCase[];
  /** The pagination token to use in a subsequent request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomatedReasoningPolicyTestCasesResponseSchema: Schema<ListAutomatedReasoningPolicyTestCasesResponse> =
  s.object<ListAutomatedReasoningPolicyTestCasesResponse>(
    {
      testCases: s.array(s.lazy(() => automatedReasoningPolicyTestCaseSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
