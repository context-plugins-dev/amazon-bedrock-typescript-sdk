import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobStatusDataAutomationLibraryIngestionJobSummarySchema,
  type JobStatusDataAutomationLibraryIngestionJobSummary,
} from "./job-status-data-automation-library-ingestion-job-summary.js";
import {
  operationTypeDataAutomationLibraryIngestionJobSummarySchema,
  type OperationTypeDataAutomationLibraryIngestionJobSummary,
} from "./operation-type-data-automation-library-ingestion-job-summary.js";

export type DataAutomationLibraryIngestionJobSummary = {
  jobArn: string;
  jobStatus: JobStatusDataAutomationLibraryIngestionJobSummary;
  /** @default "VOCABULARY" */
  entityType?: "VOCABULARY";
  operationType: OperationTypeDataAutomationLibraryIngestionJobSummary;
  creationTime: Date;
  completionTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibraryIngestionJobSummarySchema: Schema<DataAutomationLibraryIngestionJobSummary> =
  s.object<DataAutomationLibraryIngestionJobSummary>(
    {
      jobArn: s.string(),
      jobStatus: jobStatusDataAutomationLibraryIngestionJobSummarySchema,
      entityType: s.defaulted(s.literal("VOCABULARY"), "VOCABULARY"),
      operationType: operationTypeDataAutomationLibraryIngestionJobSummarySchema,
      creationTime: s.dateTime(),
      completionTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
