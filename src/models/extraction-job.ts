import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExtractionJob = {
  /** The unique identifier of the extraction job. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionJobSchema: Schema<ExtractionJob> = s.object<ExtractionJob>(
  {
    jobId: s.string(),
  },
  { additionalProperties: s.json() },
);
