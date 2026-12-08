import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the batch evaluation. */
export const StatusAmazonBedrockEvaluationsApi = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  Deleting: "DELETING",
} as const;
export type StatusAmazonBedrockEvaluationsApi =
  | (typeof StatusAmazonBedrockEvaluationsApi)[keyof typeof StatusAmazonBedrockEvaluationsApi]
  | (string & {});

export const statusAmazonBedrockEvaluationsApiSchema: EnumSchema<StatusAmazonBedrockEvaluationsApi> =
  s.enumOf<StatusAmazonBedrockEvaluationsApi>(StatusAmazonBedrockEvaluationsApi);
