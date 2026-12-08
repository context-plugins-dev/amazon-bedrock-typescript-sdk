import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  advancedPromptOptimizationJobSummarySchema,
  type AdvancedPromptOptimizationJobSummary,
} from "./advanced-prompt-optimization-job-summary.js";

export type ListAdvancedPromptOptimizationJobsResponse = {
  /** A list of advanced prompt optimization job summaries. */
  jobSummaries?: AdvancedPromptOptimizationJobSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token in a subsequent request to get the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAdvancedPromptOptimizationJobsResponseSchema: Schema<ListAdvancedPromptOptimizationJobsResponse> =
  s.object<ListAdvancedPromptOptimizationJobsResponse>(
    {
      jobSummaries: s.optional(s.array(s.lazy(() => advancedPromptOptimizationJobSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
