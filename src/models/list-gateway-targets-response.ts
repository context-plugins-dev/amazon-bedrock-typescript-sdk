import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetSummarySchema, type TargetSummary } from "./target-summary.js";

export type ListGatewayTargetsResponse = {
  /** The list of gateway target summaries. */
  items: TargetSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewayTargetsResponseSchema: Schema<ListGatewayTargetsResponse> =
  s.object<ListGatewayTargetsResponse>(
    {
      items: s.array(s.lazy(() => targetSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
