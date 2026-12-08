import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayRateLimitDetailSchema, type GatewayRateLimitDetail } from "./gateway-rate-limit-detail.js";

export type ListGatewayRateLimitsResponse = {
  /** The list of rate limits for the gateway. */
  rateLimits: GatewayRateLimitDetail[];
  /**
   * The token for the next page of results. If this value is absent, there are no more results to
   * retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGatewayRateLimitsResponseSchema: Schema<ListGatewayRateLimitsResponse> =
  s.object<ListGatewayRateLimitsResponse>(
    {
      rateLimits: s.array(s.lazy(() => gatewayRateLimitDetailSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
