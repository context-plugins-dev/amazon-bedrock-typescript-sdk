import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewaySummarySchema, type GatewaySummary } from "./gateway-summary.js";

export type ListGatewaysResponse = {
  /** The list of gateway summaries. */
  items: GatewaySummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewaysResponseSchema: Schema<ListGatewaysResponse> = s.object<ListGatewaysResponse>(
  {
    items: s.array(s.lazy(() => gatewaySummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
