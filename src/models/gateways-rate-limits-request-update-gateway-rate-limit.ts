import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitEntrySchema, type LimitEntry } from "./limit-entry.js";

export type GatewaysRateLimitsRequestUpdateGatewayRateLimit = {
  /** The updated human-readable description for this rate limit. */
  description?: string;
  /**
   * The updated rule entries. The dimension keys are immutable after creation and cannot be
   * changed.
   */
  entries: LimitEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysRateLimitsRequestUpdateGatewayRateLimitSchema: Schema<GatewaysRateLimitsRequestUpdateGatewayRateLimit> =
  s.object<GatewaysRateLimitsRequestUpdateGatewayRateLimit>(
    {
      description: s.optional(s.string()),
      entries: s.array(s.lazy(() => limitEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
