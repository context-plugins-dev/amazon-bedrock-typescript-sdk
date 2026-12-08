import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  extractionJobFilterInputSchema,
  type ExtractionJobFilterInput,
} from "./extraction-job-filter-input.js";

export type MemoriesExtractionJobsRequest = {
  /** The maximum number of results to return in a single call. The default value is 20. */
  maxResults?: number;
  filter?: ExtractionJobFilterInput;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesExtractionJobsRequestSchema: Schema<MemoriesExtractionJobsRequest> =
  s.object<MemoriesExtractionJobsRequest>(
    {
      maxResults: s.optional(s.int()),
      filter: s.optional(s.lazy(() => extractionJobFilterInputSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
