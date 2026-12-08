import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusEqualsListModelCustomizationJobs = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
} as const;
export type StatusEqualsListModelCustomizationJobs =
  | (typeof StatusEqualsListModelCustomizationJobs)[keyof typeof StatusEqualsListModelCustomizationJobs]
  | (string & {});

export const statusEqualsListModelCustomizationJobsSchema: EnumSchema<StatusEqualsListModelCustomizationJobs> =
  s.enumOf<StatusEqualsListModelCustomizationJobs>(StatusEqualsListModelCustomizationJobs);
