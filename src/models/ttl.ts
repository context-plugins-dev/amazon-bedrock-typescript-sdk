import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** TTL duration for these cached tokens */
export const Ttl = {
  _5M: "5m",
  _1H: "1h",
} as const;
export type Ttl = (typeof Ttl)[keyof typeof Ttl] | (string & {});

export const ttlSchema: EnumSchema<Ttl> = s.enumOf<Ttl>(Ttl);
