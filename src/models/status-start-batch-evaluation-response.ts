import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the batch evaluation. */
export const StatusStartBatchEvaluationResponse = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  CompletedWithErrors: "COMPLETED_WITH_ERRORS",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  Deleting: "DELETING",
} as const;
export type StatusStartBatchEvaluationResponse =
  | (typeof StatusStartBatchEvaluationResponse)[keyof typeof StatusStartBatchEvaluationResponse]
  | (string & {});

export const statusStartBatchEvaluationResponseSchema: EnumSchema<StatusStartBatchEvaluationResponse> =
  s.enumOf<StatusStartBatchEvaluationResponse>(StatusStartBatchEvaluationResponse);
