import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchPutLimitEntrySchema, type BatchPutLimitEntry } from "./batch-put-limit-entry.js";

export type GatewaysRateLimitsBatchRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * The complete set of rate limits for this gateway. This operation replaces all existing rate
   * limits in a single request. If the operation fails, no rate limits are changed.
   */
  rateLimits: BatchPutLimitEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysRateLimitsBatchRequestSchema: Schema<GatewaysRateLimitsBatchRequest> =
  s.object<GatewaysRateLimitsBatchRequest>(
    {
      clientToken: s.optional(s.string()),
      rateLimits: s.array(s.lazy(() => batchPutLimitEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
