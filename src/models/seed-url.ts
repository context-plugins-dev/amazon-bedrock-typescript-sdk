import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SeedUrl = {
  /** A seed or starting point URL. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const seedUrlSchema: Schema<SeedUrl> = s.object<SeedUrl>(
  {
    url: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
