import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { extractionJobMetadataSchema, type ExtractionJobMetadata } from "./extraction-job-metadata.js";

export type ListMemoryExtractionJobsOutput = {
  /** List of extraction job metadata matching the specified criteria. */
  jobs: ExtractionJobMetadata[];
  /** Token to retrieve the next page of results, if available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMemoryExtractionJobsOutputSchema: Schema<ListMemoryExtractionJobsOutput> =
  s.object<ListMemoryExtractionJobsOutput>(
    {
      jobs: s.array(s.lazy(() => extractionJobMetadataSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
