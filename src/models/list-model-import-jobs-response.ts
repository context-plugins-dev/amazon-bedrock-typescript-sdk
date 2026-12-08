import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelImportJobSummarySchema, type ModelImportJobSummary } from "./model-import-job-summary.js";

export type ListModelImportJobsResponse = {
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * enter the token returned in the nextToken field in the response in this field to return the
   * next batch of results.
   */
  nextToken?: string;
  /** Import job summaries. */
  modelImportJobSummaries?: ModelImportJobSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listModelImportJobsResponseSchema: Schema<ListModelImportJobsResponse> =
  s.object<ListModelImportJobsResponse>(
    {
      nextToken: s.optional(s.string()),
      modelImportJobSummaries: s.optional(s.array(s.lazy(() => modelImportJobSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
