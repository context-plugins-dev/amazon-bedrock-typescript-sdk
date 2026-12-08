import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyBuildWorkflowSummarySchema,
  type AutomatedReasoningPolicyBuildWorkflowSummary,
} from "./automated-reasoning-policy-build-workflow-summary.js";

export type ListAutomatedReasoningPolicyBuildWorkflowsResponse = {
  /**
   * A list of build workflow summaries, each containing key information about a build workflow
   * including its status and timestamps.
   */
  automatedReasoningPolicyBuildWorkflowSummaries: AutomatedReasoningPolicyBuildWorkflowSummary[];
  /** A pagination token to use in subsequent requests to retrieve additional build workflows. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomatedReasoningPolicyBuildWorkflowsResponseSchema: Schema<ListAutomatedReasoningPolicyBuildWorkflowsResponse> =
  s.object<ListAutomatedReasoningPolicyBuildWorkflowsResponse>(
    {
      automatedReasoningPolicyBuildWorkflowSummaries: s.array(
        s.lazy(() => automatedReasoningPolicyBuildWorkflowSummarySchema),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
