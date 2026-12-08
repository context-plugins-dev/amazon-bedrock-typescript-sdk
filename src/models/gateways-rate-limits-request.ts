import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitEntrySchema, type LimitEntry } from "./limit-entry.js";

export type GatewaysRateLimitsRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * An optional customer-defined identifier for the rate limit. If not provided, the system
   * generates one.
   */
  rateLimitId?: string;
  /**
   * An optional human-readable description for this rate limit. If not provided, the rate limit is
   * created without a description.
   */
  description?: string;
  /**
   * The ordered list of dimension key names that define the scope of this rate limit. Must be
   * unique per gateway—no two rate limits can share the same dimension keys.
   */
  dimensionKeys: string[];
  /** The rule entries that map dimension values to rate configurations. */
  entries: LimitEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysRateLimitsRequestSchema: Schema<GatewaysRateLimitsRequest> =
  s.object<GatewaysRateLimitsRequest>(
    {
      clientToken: s.optional(s.string()),
      rateLimitId: s.optional(s.string()),
      description: s.optional(s.string()),
      dimensionKeys: s.array(s.string()),
      entries: s.array(s.lazy(() => limitEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
