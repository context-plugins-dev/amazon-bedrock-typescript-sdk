import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  confluenceDataSourceConfigurationSchema,
  type ConfluenceDataSourceConfiguration,
} from "./confluence-data-source-configuration.js";
import {
  managedKnowledgeBaseConnectorConfigurationSchema,
  type ManagedKnowledgeBaseConnectorConfiguration,
} from "./managed-knowledge-base-connector-configuration.js";
import {
  s3DataSourceConfigurationSchema,
  type S3DataSourceConfiguration,
} from "./s3-data-source-configuration.js";
import {
  salesforceDataSourceConfigurationSchema,
  type SalesforceDataSourceConfiguration,
} from "./salesforce-data-source-configuration.js";
import {
  sharePointDataSourceConfigurationSchema,
  type SharePointDataSourceConfiguration,
} from "./share-point-data-source-configuration.js";
import {
  typeAmazonBedrockDataSourcesApiSchema,
  type TypeAmazonBedrockDataSourcesApi,
} from "./type-amazon-bedrock-data-sources-api.js";
import {
  webDataSourceConfigurationSchema,
  type WebDataSourceConfiguration,
} from "./web-data-source-configuration.js";

export type DataSourceConfiguration = {
  /** The type of data source. */
  type: TypeAmazonBedrockDataSourcesApi;
  managedKnowledgeBaseConnectorConfiguration?: ManagedKnowledgeBaseConnectorConfiguration;
  s3Configuration?: S3DataSourceConfiguration;
  webConfiguration?: WebDataSourceConfiguration;
  confluenceConfiguration?: ConfluenceDataSourceConfiguration;
  salesforceConfiguration?: SalesforceDataSourceConfiguration;
  sharePointConfiguration?: SharePointDataSourceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceConfigurationSchema: Schema<DataSourceConfiguration> =
  s.object<DataSourceConfiguration>(
    {
      type: typeAmazonBedrockDataSourcesApiSchema,
      managedKnowledgeBaseConnectorConfiguration: s.optional(
        s.lazy(() => managedKnowledgeBaseConnectorConfigurationSchema),
      ),
      s3Configuration: s.optional(s.lazy(() => s3DataSourceConfigurationSchema)),
      webConfiguration: s.optional(s.lazy(() => webDataSourceConfigurationSchema)),
      confluenceConfiguration: s.optional(s.lazy(() => confluenceDataSourceConfigurationSchema)),
      salesforceConfiguration: s.optional(s.lazy(() => salesforceDataSourceConfigurationSchema)),
      sharePointConfiguration: s.optional(s.lazy(() => sharePointDataSourceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
