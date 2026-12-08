import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated execution status to enable or disable the online evaluation. */
export const ExecutionStatusOnlineEvaluationConfigsRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ExecutionStatusOnlineEvaluationConfigsRequest =
  | (typeof ExecutionStatusOnlineEvaluationConfigsRequest)[keyof typeof ExecutionStatusOnlineEvaluationConfigsRequest]
  | (string & {});

export const executionStatusOnlineEvaluationConfigsRequestSchema: EnumSchema<ExecutionStatusOnlineEvaluationConfigsRequest> =
  s.enumOf<ExecutionStatusOnlineEvaluationConfigsRequest>(ExecutionStatusOnlineEvaluationConfigsRequest);
