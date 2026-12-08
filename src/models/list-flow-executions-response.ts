import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowExecutionSummarySchema, type FlowExecutionSummary } from "./flow-execution-summary.js";

export type ListFlowExecutionsResponse = {
  /**
   * A list of flow execution summaries. Each summary includes the execution ARN, flow identifier,
   * flow alias identifier, flow version, status, and timestamps.
   */
  flowExecutionSummaries: FlowExecutionSummary[];
  /**
   * A token to retrieve the next set of results. This value is returned if more results are
   * available.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowExecutionsResponseSchema: Schema<ListFlowExecutionsResponse> =
  s.object<ListFlowExecutionsResponse>(
    {
      flowExecutionSummaries: s.array(s.lazy(() => flowExecutionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
