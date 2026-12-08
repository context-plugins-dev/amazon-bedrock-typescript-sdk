import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequest = {
  /** The list of test identifiers to run. If not provided, all tests for the policy are run. */
  testCaseIds?: string[];
  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request but doesn't
   * return an error.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequestSchema: Schema<AutomatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequest> =
  s.object<AutomatedReasoningPoliciesBuildWorkflowsTestWorkflowsRequest>(
    {
      testCaseIds: s.optional(s.array(s.string())),
      clientRequestToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
