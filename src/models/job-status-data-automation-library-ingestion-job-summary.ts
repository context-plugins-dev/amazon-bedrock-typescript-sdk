import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const JobStatusDataAutomationLibraryIngestionJobSummary = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Failed: "FAILED",
} as const;
export type JobStatusDataAutomationLibraryIngestionJobSummary =
  | (typeof JobStatusDataAutomationLibraryIngestionJobSummary)[keyof typeof JobStatusDataAutomationLibraryIngestionJobSummary]
  | (string & {});

export const jobStatusDataAutomationLibraryIngestionJobSummarySchema: EnumSchema<JobStatusDataAutomationLibraryIngestionJobSummary> =
  s.enumOf<JobStatusDataAutomationLibraryIngestionJobSummary>(
    JobStatusDataAutomationLibraryIngestionJobSummary,
  );
