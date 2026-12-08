import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebCrawlerLimits = {
  /** The max rate at which pages are crawled, up to 300 per minute per host. */
  rateLimit?: number;
  /**
   * The max number of web pages crawled from your source URLs, up to 25,000 pages. If the web pages
   * exceed this limit, the data source sync will fail and no web pages will be ingested.
   */
  maxPages?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webCrawlerLimitsSchema: Schema<WebCrawlerLimits> = s.object<WebCrawlerLimits>(
  {
    rateLimit: s.optional(s.int()),
    maxPages: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
