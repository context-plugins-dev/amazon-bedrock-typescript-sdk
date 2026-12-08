import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the build workflow (e.g., RUNNING, COMPLETED, FAILED, CANCELLED). */
export const StatusAmazonBedrockBuildWorkflowsApi = {
  Scheduled: "SCHEDULED",
  CancelRequested: "CANCEL_REQUESTED",
  Preprocessing: "PREPROCESSING",
  Building: "BUILDING",
  Testing: "TESTING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
} as const;
export type StatusAmazonBedrockBuildWorkflowsApi =
  | (typeof StatusAmazonBedrockBuildWorkflowsApi)[keyof typeof StatusAmazonBedrockBuildWorkflowsApi]
  | (string & {});

export const statusAmazonBedrockBuildWorkflowsApiSchema: EnumSchema<StatusAmazonBedrockBuildWorkflowsApi> =
  s.enumOf<StatusAmazonBedrockBuildWorkflowsApi>(StatusAmazonBedrockBuildWorkflowsApi);
