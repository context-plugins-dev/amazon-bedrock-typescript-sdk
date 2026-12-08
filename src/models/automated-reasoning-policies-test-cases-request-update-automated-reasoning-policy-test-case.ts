import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  expectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcwSchema,
  type ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcw,
} from "./expected-aggregated-findings-result-automated-reasoning-policies-test-cases-request-variant-vxtkcw.js";

export type AutomatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCase = {
  /** The updated content to be validated by the Automated Reasoning policy. */
  guardContent: string;
  /** The updated input query or prompt that generated the content. */
  queryContent?: string;
  /**
   * The timestamp when the test was last updated. This is used as a concurrency token to prevent
   * conflicting modifications.
   */
  lastUpdatedAt: Date;
  /** The updated expected result of the Automated Reasoning check. */
  expectedAggregatedFindingsResult: ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcw;
  /**
   * The updated minimum confidence level for logic validation. If null is provided, the threshold
   * will be removed.
   */
  confidenceThreshold?: number;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCaseSchema: Schema<AutomatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCase> =
  s.object<AutomatedReasoningPoliciesTestCasesRequestUpdateAutomatedReasoningPolicyTestCase>(
    {
      guardContent: s.string(),
      queryContent: s.optional(s.string()),
      lastUpdatedAt: s.dateTime(),
      expectedAggregatedFindingsResult:
        expectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcwSchema,
      confidenceThreshold: s.optional(s.float64()),
      clientRequestToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
