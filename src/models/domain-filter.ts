import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainFilter = {
  /** The domains to return results from. Results from other domains are not returned. */
  include?: string[];
  /** The domains to never return results from. */
  exclude?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainFilterSchema: Schema<DomainFilter> = s.object<DomainFilter>(
  {
    include: s.optional(s.array(s.string())),
    exclude: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
