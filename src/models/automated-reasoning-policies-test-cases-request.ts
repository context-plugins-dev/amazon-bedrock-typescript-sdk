import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  expectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestSchema,
  type ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequest,
} from "./expected-aggregated-findings-result-automated-reasoning-policies-test-cases-request.js";

export type AutomatedReasoningPoliciesTestCasesRequest = {
  /**
   * The output content that's validated by the Automated Reasoning policy. This represents the
   * foundation model response that will be checked for accuracy.
   */
  guardContent: string;
  /**
   * The input query or prompt that generated the content. This provides context for the validation.
   */
  queryContent?: string;
  /**
   * The expected result of the Automated Reasoning check. Valid values include: , TOO_COMPLEX, and
   * NO_TRANSLATIONS. VALID - The claims are true. The claims are implied by the premises and the
   * Automated Reasoning policy. Given the Automated Reasoning policy and premises, it is not
   * possible for these claims to be false. In other words, there are no alternative answers that
   * are true that contradict the claims. INVALID - The claims are false. The claims are not implied
   * by the premises and Automated Reasoning policy. Furthermore, there exists different claims that
   * are consistent with the premises and A
   */
  expectedAggregatedFindingsResult: ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequest;
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error.
   */
  clientRequestToken?: string;
  /**
   * The minimum confidence level for logic validation. Content that meets the threshold is
   * considered a high-confidence finding that can be validated.
   */
  confidenceThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPoliciesTestCasesRequestSchema: Schema<AutomatedReasoningPoliciesTestCasesRequest> =
  s.object<AutomatedReasoningPoliciesTestCasesRequest>(
    {
      guardContent: s.string(),
      queryContent: s.optional(s.string()),
      expectedAggregatedFindingsResult:
        expectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestSchema,
      clientRequestToken: s.optional(s.string()),
      confidenceThreshold: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
