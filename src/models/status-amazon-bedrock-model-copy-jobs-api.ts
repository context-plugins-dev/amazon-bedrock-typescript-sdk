import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the model copy job. */
export const StatusAmazonBedrockModelCopyJobsApi = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type StatusAmazonBedrockModelCopyJobsApi =
  | (typeof StatusAmazonBedrockModelCopyJobsApi)[keyof typeof StatusAmazonBedrockModelCopyJobsApi]
  | (string & {});

export const statusAmazonBedrockModelCopyJobsApiSchema: EnumSchema<StatusAmazonBedrockModelCopyJobsApi> =
  s.enumOf<StatusAmazonBedrockModelCopyJobsApi>(StatusAmazonBedrockModelCopyJobsApi);
