import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAmazonBedrockDataAutomationProjectsApi = {
  Completed: "COMPLETED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type StatusAmazonBedrockDataAutomationProjectsApi =
  | (typeof StatusAmazonBedrockDataAutomationProjectsApi)[keyof typeof StatusAmazonBedrockDataAutomationProjectsApi]
  | (string & {});

export const statusAmazonBedrockDataAutomationProjectsApiSchema: EnumSchema<StatusAmazonBedrockDataAutomationProjectsApi> =
  s.enumOf<StatusAmazonBedrockDataAutomationProjectsApi>(StatusAmazonBedrockDataAutomationProjectsApi);
