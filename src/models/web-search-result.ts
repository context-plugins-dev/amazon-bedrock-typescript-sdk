import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebSearchResult = {
  /** The title of the page. */
  title?: string;
  /** The URL of the page. */
  url?: string;
  /** A text extract from the page. */
  text: string;
  /**
   * The time the page was published. This field is absent when the publication time is not known.
   */
  publishedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webSearchResultSchema: Schema<WebSearchResult> = s.object<WebSearchResult>(
  {
    title: s.optional(s.string()),
    url: s.optional(s.string()),
    text: s.string(),
    publishedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
