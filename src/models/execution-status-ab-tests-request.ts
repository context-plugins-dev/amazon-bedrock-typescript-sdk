import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated execution status to enable or disable the A/B test. */
export const ExecutionStatusAbTestsRequest = {
  Paused: "PAUSED",
  Running: "RUNNING",
  Stopped: "STOPPED",
  NotStarted: "NOT_STARTED",
} as const;
export type ExecutionStatusAbTestsRequest =
  | (typeof ExecutionStatusAbTestsRequest)[keyof typeof ExecutionStatusAbTestsRequest]
  | (string & {});

export const executionStatusAbTestsRequestSchema: EnumSchema<ExecutionStatusAbTestsRequest> =
  s.enumOf<ExecutionStatusAbTestsRequest>(ExecutionStatusAbTestsRequest);
