import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataAutomationLibraryIngestionJobSchema,
  type DataAutomationLibraryIngestionJob,
} from "./data-automation-library-ingestion-job.js";

export type GetDataAutomationLibraryIngestionJobResponse = {
  job?: DataAutomationLibraryIngestionJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataAutomationLibraryIngestionJobResponseSchema: Schema<GetDataAutomationLibraryIngestionJobResponse> =
  s.object<GetDataAutomationLibraryIngestionJobResponse>(
    {
      job: s.optional(s.lazy(() => dataAutomationLibraryIngestionJobSchema)),
    },
    { additionalProperties: s.json() },
  );
