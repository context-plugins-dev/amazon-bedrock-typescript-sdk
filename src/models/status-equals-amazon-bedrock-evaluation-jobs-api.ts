import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusEqualsAmazonBedrockEvaluationJobsApi = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Deleting: "Deleting",
} as const;
export type StatusEqualsAmazonBedrockEvaluationJobsApi =
  | (typeof StatusEqualsAmazonBedrockEvaluationJobsApi)[keyof typeof StatusEqualsAmazonBedrockEvaluationJobsApi]
  | (string & {});

export const statusEqualsAmazonBedrockEvaluationJobsApiSchema: EnumSchema<StatusEqualsAmazonBedrockEvaluationJobsApi> =
  s.enumOf<StatusEqualsAmazonBedrockEvaluationJobsApi>(StatusEqualsAmazonBedrockEvaluationJobsApi);
