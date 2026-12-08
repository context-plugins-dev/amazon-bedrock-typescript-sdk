import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobs = {
  maxResults?: number;
  /** Pagination token for retrieving the next set of results */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobsSchema: Schema<DataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobs> =
  s.object<DataAutomationLibrariesLibraryIngestionJobsRequestListDataAutomationLibraryIngestionJobs>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
