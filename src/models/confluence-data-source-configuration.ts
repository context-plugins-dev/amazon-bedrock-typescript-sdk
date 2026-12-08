import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confluenceCrawlerConfigurationSchema,
  type ConfluenceCrawlerConfiguration,
} from "./confluence-crawler-configuration.js";
import {
  confluenceSourceConfigurationSchema,
  type ConfluenceSourceConfiguration,
} from "./confluence-source-configuration.js";

export type ConfluenceDataSourceConfiguration = {
  sourceConfiguration: ConfluenceSourceConfiguration;
  crawlerConfiguration?: ConfluenceCrawlerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confluenceDataSourceConfigurationSchema: Schema<ConfluenceDataSourceConfiguration> =
  s.object<ConfluenceDataSourceConfiguration>(
    {
      sourceConfiguration: confluenceSourceConfigurationSchema,
      crawlerConfiguration: s.optional(s.lazy(() => confluenceCrawlerConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
