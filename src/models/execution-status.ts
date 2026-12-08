import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The execution status of the A/B test. */
export const ExecutionStatus = {
  Paused: "PAUSED",
  Running: "RUNNING",
  Stopped: "STOPPED",
  NotStarted: "NOT_STARTED",
} as const;
export type ExecutionStatus = (typeof ExecutionStatus)[keyof typeof ExecutionStatus] | (string & {});

export const executionStatusSchema: EnumSchema<ExecutionStatus> = s.enumOf<ExecutionStatus>(ExecutionStatus);
