import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelCopyJobSummarySchema, type ModelCopyJobSummary } from "./model-copy-job-summary.js";

export type ListModelCopyJobsResponse = {
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** A list of information about each model copy job. */
  modelCopyJobSummaries?: ModelCopyJobSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listModelCopyJobsResponseSchema: Schema<ListModelCopyJobsResponse> =
  s.object<ListModelCopyJobsResponse>(
    {
      nextToken: s.optional(s.string()),
      modelCopyJobSummaries: s.optional(s.array(s.lazy(() => modelCopyJobSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
