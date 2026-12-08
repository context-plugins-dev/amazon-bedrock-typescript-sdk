import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusEqualsAmazonBedrockOperationsApi = {
  Submitted: "Submitted",
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
  PartiallyCompleted: "PartiallyCompleted",
  Expired: "Expired",
  Validating: "Validating",
  Scheduled: "Scheduled",
} as const;
export type StatusEqualsAmazonBedrockOperationsApi =
  | (typeof StatusEqualsAmazonBedrockOperationsApi)[keyof typeof StatusEqualsAmazonBedrockOperationsApi]
  | (string & {});

export const statusEqualsAmazonBedrockOperationsApiSchema: EnumSchema<StatusEqualsAmazonBedrockOperationsApi> =
  s.enumOf<StatusEqualsAmazonBedrockOperationsApi>(StatusEqualsAmazonBedrockOperationsApi);
