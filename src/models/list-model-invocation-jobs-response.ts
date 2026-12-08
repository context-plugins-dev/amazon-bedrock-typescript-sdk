import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelInvocationJobSummarySchema,
  type ModelInvocationJobSummary,
} from "./model-invocation-job-summary.js";

export type ListModelInvocationJobsResponse = {
  /**
   * If there are more results than can fit in the response, a nextToken is returned. Use the
   * nextToken in a request to return the next batch of results.
   */
  nextToken?: string;
  /** A list of items, each of which contains a summary about a batch inference job. */
  invocationJobSummaries?: ModelInvocationJobSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listModelInvocationJobsResponseSchema: Schema<ListModelInvocationJobsResponse> =
  s.object<ListModelInvocationJobsResponse>(
    {
      nextToken: s.optional(s.string()),
      invocationJobSummaries: s.optional(s.array(s.lazy(() => modelInvocationJobSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
