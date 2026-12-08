import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The execution status indicating whether the A/B test is currently running. */
export const ExecutionStatusVariantGhrmej = {
  Paused: "PAUSED",
  Running: "RUNNING",
  Stopped: "STOPPED",
  NotStarted: "NOT_STARTED",
} as const;
export type ExecutionStatusVariantGhrmej =
  | (typeof ExecutionStatusVariantGhrmej)[keyof typeof ExecutionStatusVariantGhrmej]
  | (string & {});

export const executionStatusVariantGhrmejSchema: EnumSchema<ExecutionStatusVariantGhrmej> =
  s.enumOf<ExecutionStatusVariantGhrmej>(ExecutionStatusVariantGhrmej);
