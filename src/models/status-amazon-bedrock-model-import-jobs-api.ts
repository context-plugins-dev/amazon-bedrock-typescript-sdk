import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the job. A successful job transitions from in-progress to completed when the
 * imported model is ready to use. If the job failed, the failure message contains information about
 * why the job failed.
 */
export const StatusAmazonBedrockModelImportJobsApi = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type StatusAmazonBedrockModelImportJobsApi =
  | (typeof StatusAmazonBedrockModelImportJobsApi)[keyof typeof StatusAmazonBedrockModelImportJobsApi]
  | (string & {});

export const statusAmazonBedrockModelImportJobsApiSchema: EnumSchema<StatusAmazonBedrockModelImportJobsApi> =
  s.enumOf<StatusAmazonBedrockModelImportJobsApi>(StatusAmazonBedrockModelImportJobsApi);
