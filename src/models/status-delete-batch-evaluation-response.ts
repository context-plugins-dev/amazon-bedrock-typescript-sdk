import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the batch evaluation deletion operation. */
export const StatusDeleteBatchEvaluationResponse = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  Deleting: "DELETING",
} as const;
export type StatusDeleteBatchEvaluationResponse =
  | (typeof StatusDeleteBatchEvaluationResponse)[keyof typeof StatusDeleteBatchEvaluationResponse]
  | (string & {});

export const statusDeleteBatchEvaluationResponseSchema: EnumSchema<StatusDeleteBatchEvaluationResponse> =
  s.enumOf<StatusDeleteBatchEvaluationResponse>(StatusDeleteBatchEvaluationResponse);
