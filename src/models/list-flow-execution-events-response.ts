import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowExecutionEventSchema, type FlowExecutionEvent } from "./flow-execution-event.js";

export type ListFlowExecutionEventsResponse = {
  /**
   * A list of events that occurred during the flow execution. Events can include node inputs and
   * outputs, flow inputs and outputs, condition results, and failure events.
   */
  flowExecutionEvents: FlowExecutionEvent[];
  /**
   * A token to retrieve the next set of results. This value is returned if more results are
   * available.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowExecutionEventsResponseSchema: Schema<ListFlowExecutionEventsResponse> =
  s.object<ListFlowExecutionEventsResponse>(
    {
      flowExecutionEvents: s.array(s.lazy(() => flowExecutionEventSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
