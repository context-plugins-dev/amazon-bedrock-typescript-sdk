import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionJobFilterSchema, type IngestionJobFilter } from "./ingestion-job-filter.js";
import { ingestionJobSortBySchema, type IngestionJobSortBy } from "./ingestion-job-sort-by.js";

export type KnowledgebasesDatasourcesIngestionjobsRequest = {
  /** Contains information about the filters for filtering the data. */
  filters?: IngestionJobFilter[];
  sortBy?: IngestionJobSortBy;
  /**
   * The maximum number of results to return in the response. If the total number of results is
   * greater than this value, use the token returned in the response in the nextToken field when
   * making another request to return the next batch of results.
   */
  maxResults?: number;
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * enter the token returned in the nextToken field in the response in this field to return the
   * next batch of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesIngestionjobsRequestSchema: Schema<KnowledgebasesDatasourcesIngestionjobsRequest> =
  s.object<KnowledgebasesDatasourcesIngestionjobsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => ingestionJobFilterSchema))),
      sortBy: s.optional(s.lazy(() => ingestionJobSortBySchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
