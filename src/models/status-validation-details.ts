import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the validation sub-task of the job. */
export const StatusValidationDetails = {
  InProgress: "InProgress",
  Completed: "Completed",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Failed: "Failed",
  NotStarted: "NotStarted",
} as const;
export type StatusValidationDetails =
  | (typeof StatusValidationDetails)[keyof typeof StatusValidationDetails]
  | (string & {});

export const statusValidationDetailsSchema: EnumSchema<StatusValidationDetails> =
  s.enumOf<StatusValidationDetails>(StatusValidationDetails);
