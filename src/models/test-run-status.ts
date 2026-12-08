import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall status of the test run (e.g., COMPLETED, FAILED, IN_PROGRESS). */
export const TestRunStatus = {
  NotStarted: "NOT_STARTED",
  Scheduled: "SCHEDULED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type TestRunStatus = (typeof TestRunStatus)[keyof typeof TestRunStatus] | (string & {});

export const testRunStatusSchema: EnumSchema<TestRunStatus> = s.enumOf<TestRunStatus>(TestRunStatus);
