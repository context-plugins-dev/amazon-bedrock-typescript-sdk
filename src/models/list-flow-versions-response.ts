import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowVersionSummarySchema, type FlowVersionSummary } from "./flow-version-summary.js";

export type ListFlowVersionsResponse = {
  /** A list, each member of which contains information about a flow. */
  flowVersionSummaries: FlowVersionSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowVersionsResponseSchema: Schema<ListFlowVersionsResponse> =
  s.object<ListFlowVersionsResponse>(
    {
      flowVersionSummaries: s.array(s.lazy(() => flowVersionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
