import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationSummarySchema, type EvaluationSummary } from "./evaluation-summary.js";

export type ListEvaluationJobsResponse = {
  /**
   * Continuation token from the previous response, for Amazon Bedrock to list the next set of
   * results.
   */
  nextToken?: string;
  /** A list of summaries of the evaluation jobs. */
  jobSummaries?: EvaluationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEvaluationJobsResponseSchema: Schema<ListEvaluationJobsResponse> =
  s.object<ListEvaluationJobsResponse>(
    {
      nextToken: s.optional(s.string()),
      jobSummaries: s.optional(s.array(s.lazy(() => evaluationSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
