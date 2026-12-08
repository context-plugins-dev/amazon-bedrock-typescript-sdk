import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  crawlFilterConfigurationSchema,
  type CrawlFilterConfiguration,
} from "./crawl-filter-configuration.js";

export type SharePointCrawlerConfiguration = {
  filterConfiguration?: CrawlFilterConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharePointCrawlerConfigurationSchema: Schema<SharePointCrawlerConfiguration> =
  s.object<SharePointCrawlerConfiguration>(
    {
      filterConfiguration: s.optional(s.lazy(() => crawlFilterConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
