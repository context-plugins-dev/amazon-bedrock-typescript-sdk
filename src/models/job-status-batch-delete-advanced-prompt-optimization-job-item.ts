import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the deleted job. */
export const JobStatusBatchDeleteAdvancedPromptOptimizationJobItem = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  PartiallyCompleted: "PartiallyCompleted",
  Stopping: "Stopping",
  Stopped: "Stopped",
  Deleting: "Deleting",
} as const;
export type JobStatusBatchDeleteAdvancedPromptOptimizationJobItem =
  | (typeof JobStatusBatchDeleteAdvancedPromptOptimizationJobItem)[keyof typeof JobStatusBatchDeleteAdvancedPromptOptimizationJobItem]
  | (string & {});

export const jobStatusBatchDeleteAdvancedPromptOptimizationJobItemSchema: EnumSchema<JobStatusBatchDeleteAdvancedPromptOptimizationJobItem> =
  s.enumOf<JobStatusBatchDeleteAdvancedPromptOptimizationJobItem>(
    JobStatusBatchDeleteAdvancedPromptOptimizationJobItem,
  );
