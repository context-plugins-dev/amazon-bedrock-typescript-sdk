import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { extractionJobSchema, type ExtractionJob } from "./extraction-job.js";

export type MemoriesExtractionJobsStartRequest = {
  extractionJob: ExtractionJob;
  /** A unique, case-sensitive identifier to ensure idempotent processing of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoriesExtractionJobsStartRequestSchema: Schema<MemoriesExtractionJobsStartRequest> =
  s.object<MemoriesExtractionJobsStartRequest>(
    {
      extractionJob: extractionJobSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
