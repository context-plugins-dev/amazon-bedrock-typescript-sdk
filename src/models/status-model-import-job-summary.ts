import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the imported job. */
export const StatusModelImportJobSummary = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type StatusModelImportJobSummary =
  | (typeof StatusModelImportJobSummary)[keyof typeof StatusModelImportJobSummary]
  | (string & {});

export const statusModelImportJobSummarySchema: EnumSchema<StatusModelImportJobSummary> =
  s.enumOf<StatusModelImportJobSummary>(StatusModelImportJobSummary);
