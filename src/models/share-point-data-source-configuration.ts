import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sharePointCrawlerConfigurationSchema,
  type SharePointCrawlerConfiguration,
} from "./share-point-crawler-configuration.js";
import {
  sharePointSourceConfigurationSchema,
  type SharePointSourceConfiguration,
} from "./share-point-source-configuration.js";

export type SharePointDataSourceConfiguration = {
  sourceConfiguration: SharePointSourceConfiguration;
  crawlerConfiguration?: SharePointCrawlerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharePointDataSourceConfigurationSchema: Schema<SharePointDataSourceConfiguration> =
  s.object<SharePointDataSourceConfiguration>(
    {
      sourceConfiguration: sharePointSourceConfigurationSchema,
      crawlerConfiguration: s.optional(s.lazy(() => sharePointCrawlerConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
