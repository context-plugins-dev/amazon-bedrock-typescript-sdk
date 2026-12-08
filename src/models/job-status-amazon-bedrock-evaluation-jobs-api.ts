import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the evaluation job for deletion. */
export const JobStatusAmazonBedrockEvaluationJobsApi = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Deleting: "Deleting",
} as const;
export type JobStatusAmazonBedrockEvaluationJobsApi =
  | (typeof JobStatusAmazonBedrockEvaluationJobsApi)[keyof typeof JobStatusAmazonBedrockEvaluationJobsApi]
  | (string & {});

export const jobStatusAmazonBedrockEvaluationJobsApiSchema: EnumSchema<JobStatusAmazonBedrockEvaluationJobsApi> =
  s.enumOf<JobStatusAmazonBedrockEvaluationJobsApi>(JobStatusAmazonBedrockEvaluationJobsApi);
