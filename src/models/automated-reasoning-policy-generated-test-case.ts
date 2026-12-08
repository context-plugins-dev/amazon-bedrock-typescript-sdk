import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  expectedAggregatedFindingsResultSchema,
  type ExpectedAggregatedFindingsResult,
} from "./expected-aggregated-findings-result.js";

export type AutomatedReasoningPolicyGeneratedTestCase = {
  /**
   * The input query or prompt that generated the content. This provides context for the validation.
   */
  queryContent: string;
  /**
   * The output content that's validated by the Automated Reasoning policy. This represents the
   * foundation model response that will be checked for accuracy.
   */
  guardContent: string;
  /**
   * The expected results of the generated test case. Possible values include: VALID - The claims
   * are true. The claims are implied by the premises and the Automated Reasoning policy. Given the
   * Automated Reasoning policy and premises, it is not possible for these claims to be false. In
   * other words, there are no alternative answers that are true that contradict the claims. INVALID
   * - The claims are false. The claims are not implied by the premises and Automated Reasoning
   * policy. Furthermore, there exists different claims that are consistent with the premises and
   * Automated Reasoning policy. SATISFIABLE
   */
  expectedAggregatedFindingsResult: ExpectedAggregatedFindingsResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyGeneratedTestCaseSchema: Schema<AutomatedReasoningPolicyGeneratedTestCase> =
  s.object<AutomatedReasoningPolicyGeneratedTestCase>(
    {
      queryContent: s.string(),
      guardContent: s.string(),
      expectedAggregatedFindingsResult: expectedAggregatedFindingsResultSchema,
    },
    { additionalProperties: s.json() },
  );
