import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the customization job. */
export const StatusModelCustomizationJobSummary = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
  Stopping: "Stopping",
  Stopped: "Stopped",
} as const;
export type StatusModelCustomizationJobSummary =
  | (typeof StatusModelCustomizationJobSummary)[keyof typeof StatusModelCustomizationJobSummary]
  | (string & {});

export const statusModelCustomizationJobSummarySchema: EnumSchema<StatusModelCustomizationJobSummary> =
  s.enumOf<StatusModelCustomizationJobSummary>(StatusModelCustomizationJobSummary);
