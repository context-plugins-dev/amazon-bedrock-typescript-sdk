import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the DataAutomationLibraryIngestionJob */
export const JobStatusAmazonBedrockLibraryIngestionJobsApi = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Failed: "FAILED",
} as const;
export type JobStatusAmazonBedrockLibraryIngestionJobsApi =
  | (typeof JobStatusAmazonBedrockLibraryIngestionJobsApi)[keyof typeof JobStatusAmazonBedrockLibraryIngestionJobsApi]
  | (string & {});

export const jobStatusAmazonBedrockLibraryIngestionJobsApiSchema: EnumSchema<JobStatusAmazonBedrockLibraryIngestionJobsApi> =
  s.enumOf<JobStatusAmazonBedrockLibraryIngestionJobsApi>(JobStatusAmazonBedrockLibraryIngestionJobsApi);
