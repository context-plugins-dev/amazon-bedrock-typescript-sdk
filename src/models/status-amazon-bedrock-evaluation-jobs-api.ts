import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the evaluation job. */
export const StatusAmazonBedrockEvaluationJobsApi = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Deleting: "Deleting",
} as const;
export type StatusAmazonBedrockEvaluationJobsApi =
  | (typeof StatusAmazonBedrockEvaluationJobsApi)[keyof typeof StatusAmazonBedrockEvaluationJobsApi]
  | (string & {});

export const statusAmazonBedrockEvaluationJobsApiSchema: EnumSchema<StatusAmazonBedrockEvaluationJobsApi> =
  s.enumOf<StatusAmazonBedrockEvaluationJobsApi>(StatusAmazonBedrockEvaluationJobsApi);
