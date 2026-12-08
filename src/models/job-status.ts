import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the job. */
export const JobStatus = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  PartiallyCompleted: "PartiallyCompleted",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Deleting: "Deleting",
} as const;
export type JobStatus = (typeof JobStatus)[keyof typeof JobStatus] | (string & {});

export const jobStatusSchema: EnumSchema<JobStatus> = s.enumOf<JobStatus>(JobStatus);
