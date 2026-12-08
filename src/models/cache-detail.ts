import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ttlSchema, type Ttl } from "./ttl.js";

export type CacheDetail = {
  /** TTL duration for these cached tokens */
  ttl: Ttl;
  /** Number of tokens written to cache with this TTL (cache creation tokens) */
  inputTokens: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cacheDetailSchema: Schema<CacheDetail> = s.object<CacheDetail>(
  {
    ttl: ttlSchema,
    inputTokens: s.int(),
  },
  { additionalProperties: s.json() },
);
