import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ttlCachePointBlockSchema, type TtlCachePointBlock } from "./ttl-cache-point-block.js";

export type CachePointBlock = {
  /** Specifies the type of cache point within the CachePointBlock. @default "default" */
  type?: "default";
  /**
   * Optional TTL duration for cache entries. When specified, enables extended TTL caching with the
   * specified duration. When omitted, uses type value for caching behavior.
   */
  ttl?: TtlCachePointBlock;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cachePointBlockSchema: Schema<CachePointBlock> = s.object<CachePointBlock>(
  {
    type: s.defaulted(s.literal("default"), "default"),
    ttl: s.optional(s.lazy(() => ttlCachePointBlockSchema)),
  },
  { additionalProperties: s.json() },
);
