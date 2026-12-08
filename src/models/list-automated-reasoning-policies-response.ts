import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicySummarySchema,
  type AutomatedReasoningPolicySummary,
} from "./automated-reasoning-policy-summary.js";

export type ListAutomatedReasoningPoliciesResponse = {
  /** A list of Automated Reasoning policy summaries. */
  automatedReasoningPolicySummaries: AutomatedReasoningPolicySummary[];
  /** The pagination token to use in a subsequent request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAutomatedReasoningPoliciesResponseSchema: Schema<ListAutomatedReasoningPoliciesResponse> =
  s.object<ListAutomatedReasoningPoliciesResponse>(
    {
      automatedReasoningPolicySummaries: s.array(s.lazy(() => automatedReasoningPolicySummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
