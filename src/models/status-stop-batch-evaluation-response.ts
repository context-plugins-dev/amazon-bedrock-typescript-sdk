import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the batch evaluation after the stop request. */
export const StatusStopBatchEvaluationResponse = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  Deleting: "DELETING",
} as const;
export type StatusStopBatchEvaluationResponse =
  | (typeof StatusStopBatchEvaluationResponse)[keyof typeof StatusStopBatchEvaluationResponse]
  | (string & {});

export const statusStopBatchEvaluationResponseSchema: EnumSchema<StatusStopBatchEvaluationResponse> =
  s.enumOf<StatusStopBatchEvaluationResponse>(StatusStopBatchEvaluationResponse);
