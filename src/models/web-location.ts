import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebLocation = {
  /** The URL that was cited when performing a web search. */
  url?: string;
  /** The domain that was cited when performing a web search. */
  domain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webLocationSchema: Schema<WebLocation> = s.object<WebLocation>(
  {
    url: s.optional(s.string()),
    domain: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
