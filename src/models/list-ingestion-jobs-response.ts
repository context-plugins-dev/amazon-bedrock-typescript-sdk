import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionJobSummarySchema, type IngestionJobSummary } from "./ingestion-job-summary.js";

export type ListIngestionJobsResponse = {
  /** A list of data ingestion jobs with information about each job. */
  ingestionJobSummaries: IngestionJobSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIngestionJobsResponseSchema: Schema<ListIngestionJobsResponse> =
  s.object<ListIngestionJobsResponse>(
    {
      ingestionJobSummaries: s.array(s.lazy(() => ingestionJobSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
