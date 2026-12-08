import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rateConfigSchema, type RateConfig } from "./rate-config.js";

export type LimitEntry = {
  /**
   * A map of dimension names to dimension values for this rule entry. Keys must match the parent
   * rate limit's dimension keys. Values may use * as a wildcard, but only in trailing positions
   * based on the dimension keys ordering.
   */
  dimensions: Record<string, string>;
  /**
   * The request rate limit configuration. Specifies the maximum number of requests allowed per time
   * period.
   */
  requests?: RateConfig[];
  /**
   * The token rate limit configuration. Specifies the maximum number of tokens allowed per time
   * period.
   */
  tokens?: RateConfig[];
  /**
   * The connection rate limit configuration. Specifies the maximum number of concurrent connections
   * allowed.
   */
  connections?: RateConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const limitEntrySchema: Schema<LimitEntry> = s.object<LimitEntry>(
  {
    dimensions: s.record(s.string(), s.string()),
    requests: s.optional(s.array(s.lazy(() => rateConfigSchema))),
    tokens: s.optional(s.array(s.lazy(() => rateConfigSchema))),
    connections: s.optional(s.array(s.lazy(() => rateConfigSchema))),
  },
  { additionalProperties: s.json() },
);
