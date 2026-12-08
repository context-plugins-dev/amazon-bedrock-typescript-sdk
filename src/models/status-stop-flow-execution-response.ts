import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated status of the flow execution after the stop request. This will typically be ABORTED
 * if the execution was successfully stopped.
 */
export const StatusStopFlowExecutionResponse = {
  Running: "Running",
  Succeeded: "Succeeded",
  Failed: "Failed",
  TimedOut: "TimedOut",
  Aborted: "Aborted",
} as const;
export type StatusStopFlowExecutionResponse =
  | (typeof StatusStopFlowExecutionResponse)[keyof typeof StatusStopFlowExecutionResponse]
  | (string & {});

export const statusStopFlowExecutionResponseSchema: EnumSchema<StatusStopFlowExecutionResponse> =
  s.enumOf<StatusStopFlowExecutionResponse>(StatusStopFlowExecutionResponse);
