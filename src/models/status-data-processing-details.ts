import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data processing sub-task of the job. */
export const StatusDataProcessingDetails = {
  InProgress: "InProgress",
  Completed: "Completed",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Failed: "Failed",
  NotStarted: "NotStarted",
} as const;
export type StatusDataProcessingDetails =
  | (typeof StatusDataProcessingDetails)[keyof typeof StatusDataProcessingDetails]
  | (string & {});

export const statusDataProcessingDetailsSchema: EnumSchema<StatusDataProcessingDetails> =
  s.enumOf<StatusDataProcessingDetails>(StatusDataProcessingDetails);
