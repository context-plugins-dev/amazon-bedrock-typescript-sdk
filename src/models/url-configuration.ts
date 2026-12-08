import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { seedUrlSchema, type SeedUrl } from "./seed-url.js";

export type UrlConfiguration = {
  /** One or more seed or starting point URLs. */
  seedUrls?: SeedUrl[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const urlConfigurationSchema: Schema<UrlConfiguration> = s.object<UrlConfiguration>(
  {
    seedUrls: s.optional(s.array(s.lazy(() => seedUrlSchema))),
  },
  { additionalProperties: s.json() },
);
