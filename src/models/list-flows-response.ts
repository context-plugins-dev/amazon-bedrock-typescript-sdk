import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowSummarySchema, type FlowSummary } from "./flow-summary.js";

export type ListFlowsResponse = {
  /** A list, each member of which contains information about a flow. */
  flowSummaries: FlowSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowsResponseSchema: Schema<ListFlowsResponse> = s.object<ListFlowsResponse>(
  {
    flowSummaries: s.array(s.lazy(() => flowSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
