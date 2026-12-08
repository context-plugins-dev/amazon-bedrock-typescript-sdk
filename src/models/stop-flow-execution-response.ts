import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusStopFlowExecutionResponseSchema,
  type StatusStopFlowExecutionResponse,
} from "./status-stop-flow-execution-response.js";

export type StopFlowExecutionResponse = {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the flow execution that was stopped.
   */
  executionArn?: string;
  /**
   * The updated status of the flow execution after the stop request. This will typically be ABORTED
   * if the execution was successfully stopped.
   */
  status: StatusStopFlowExecutionResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopFlowExecutionResponseSchema: Schema<StopFlowExecutionResponse> =
  s.object<StopFlowExecutionResponse>(
    {
      executionArn: s.optional(s.string()),
      status: statusStopFlowExecutionResponseSchema,
    },
    { additionalProperties: s.json() },
  );
