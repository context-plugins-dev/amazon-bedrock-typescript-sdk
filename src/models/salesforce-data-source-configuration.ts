import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  salesforceCrawlerConfigurationSchema,
  type SalesforceCrawlerConfiguration,
} from "./salesforce-crawler-configuration.js";
import {
  salesforceSourceConfigurationSchema,
  type SalesforceSourceConfiguration,
} from "./salesforce-source-configuration.js";

export type SalesforceDataSourceConfiguration = {
  sourceConfiguration: SalesforceSourceConfiguration;
  crawlerConfiguration?: SalesforceCrawlerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceDataSourceConfigurationSchema: Schema<SalesforceDataSourceConfiguration> =
  s.object<SalesforceDataSourceConfiguration>(
    {
      sourceConfiguration: salesforceSourceConfigurationSchema,
      crawlerConfiguration: s.optional(s.lazy(() => salesforceCrawlerConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
