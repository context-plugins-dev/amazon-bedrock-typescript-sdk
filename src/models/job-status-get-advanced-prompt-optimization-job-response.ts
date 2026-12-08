import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the advanced prompt optimization job. */
export const JobStatusGetAdvancedPromptOptimizationJobResponse = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  PartiallyCompleted: "PartiallyCompleted",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Deleting: "Deleting",
} as const;
export type JobStatusGetAdvancedPromptOptimizationJobResponse =
  | (typeof JobStatusGetAdvancedPromptOptimizationJobResponse)[keyof typeof JobStatusGetAdvancedPromptOptimizationJobResponse]
  | (string & {});

export const jobStatusGetAdvancedPromptOptimizationJobResponseSchema: EnumSchema<JobStatusGetAdvancedPromptOptimizationJobResponse> =
  s.enumOf<JobStatusGetAdvancedPromptOptimizationJobResponse>(
    JobStatusGetAdvancedPromptOptimizationJobResponse,
  );
