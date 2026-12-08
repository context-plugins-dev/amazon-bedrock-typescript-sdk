import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the training sub-task of the job. */
export const StatusTrainingDetails = {
  InProgress: "InProgress",
  Completed: "Completed",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Failed: "Failed",
  NotStarted: "NotStarted",
} as const;
export type StatusTrainingDetails =
  | (typeof StatusTrainingDetails)[keyof typeof StatusTrainingDetails]
  | (string & {});

export const statusTrainingDetailsSchema: EnumSchema<StatusTrainingDetails> =
  s.enumOf<StatusTrainingDetails>(StatusTrainingDetails);
