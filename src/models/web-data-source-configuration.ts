import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webCrawlerConfigurationSchema, type WebCrawlerConfiguration } from "./web-crawler-configuration.js";
import { webSourceConfigurationSchema, type WebSourceConfiguration } from "./web-source-configuration.js";

export type WebDataSourceConfiguration = {
  sourceConfiguration: WebSourceConfiguration;
  crawlerConfiguration?: WebCrawlerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webDataSourceConfigurationSchema: Schema<WebDataSourceConfiguration> =
  s.object<WebDataSourceConfiguration>(
    {
      sourceConfiguration: webSourceConfigurationSchema,
      crawlerConfiguration: s.optional(s.lazy(() => webCrawlerConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
