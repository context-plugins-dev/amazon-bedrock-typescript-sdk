import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional TTL duration for cache entries. When specified, enables extended TTL caching with the
 * specified duration. When omitted, uses type value for caching behavior.
 */
export const TtlCachePointBlock = {
  _5M: "5m",
  _1H: "1h",
} as const;
export type TtlCachePointBlock = (typeof TtlCachePointBlock)[keyof typeof TtlCachePointBlock] | (string & {});

export const ttlCachePointBlockSchema: EnumSchema<TtlCachePointBlock> =
  s.enumOf<TtlCachePointBlock>(TtlCachePointBlock);
