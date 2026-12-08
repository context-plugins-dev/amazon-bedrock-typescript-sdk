import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMemoryExtractionJobOutput = {
  /** Extraction Job ID that was attempted to start. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMemoryExtractionJobOutputSchema: Schema<StartMemoryExtractionJobOutput> =
  s.object<StartMemoryExtractionJobOutput>(
    {
      jobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
