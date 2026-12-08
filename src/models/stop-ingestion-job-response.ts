import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ingestionJobSchema, type IngestionJob } from "./ingestion-job.js";

export type StopIngestionJobResponse = {
  ingestionJob: IngestionJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopIngestionJobResponseSchema: Schema<StopIngestionJobResponse> =
  s.object<StopIngestionJobResponse>(
    {
      ingestionJob: ingestionJobSchema,
    },
    { additionalProperties: s.json() },
  );
