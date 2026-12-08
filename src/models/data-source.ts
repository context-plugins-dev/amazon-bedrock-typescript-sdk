import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataDeletionPolicySchema, type DataDeletionPolicy } from "./data-deletion-policy.js";
import { dataSourceConfigurationSchema, type DataSourceConfiguration } from "./data-source-configuration.js";
import {
  serverSideEncryptionConfigurationSchema,
  type ServerSideEncryptionConfiguration,
} from "./server-side-encryption-configuration.js";
import {
  statusAmazonBedrockDataSourcesApiSchema,
  type StatusAmazonBedrockDataSourcesApi,
} from "./status-amazon-bedrock-data-sources-api.js";
import {
  vectorIngestionConfigurationSchema,
  type VectorIngestionConfiguration,
} from "./vector-ingestion-configuration.js";

export type DataSource = {
  /** The unique identifier of the knowledge base to which the data source belongs. */
  knowledgeBaseId: string;
  /** The unique identifier of the data source. */
  dataSourceId: string;
  /** The name of the data source. */
  name: string;
  /**
   * The status of the data source. The following statuses are possible: Available – The data source
   * has been created and is ready for ingestion into the knowledge base. Deleting – The data source
   * is being deleted.
   */
  status: StatusAmazonBedrockDataSourcesApi;
  /** The description of the data source. */
  description?: string;
  dataSourceConfiguration: DataSourceConfiguration;
  serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  vectorIngestionConfiguration?: VectorIngestionConfiguration;
  /** The data deletion policy for the data source. */
  dataDeletionPolicy?: DataDeletionPolicy;
  /** The time at which the data source was created. */
  createdAt: Date;
  /** The time at which the data source was last updated. */
  updatedAt: Date;
  /** The detailed reasons on the failure to delete a data source. */
  failureReasons?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceSchema: Schema<DataSource> = s.object<DataSource>(
  {
    knowledgeBaseId: s.string(),
    dataSourceId: s.string(),
    name: s.string(),
    status: statusAmazonBedrockDataSourcesApiSchema,
    description: s.optional(s.string()),
    dataSourceConfiguration: dataSourceConfigurationSchema,
    serverSideEncryptionConfiguration: s.optional(s.lazy(() => serverSideEncryptionConfigurationSchema)),
    vectorIngestionConfiguration: s.optional(s.lazy(() => vectorIngestionConfigurationSchema)),
    dataDeletionPolicy: s.optional(s.lazy(() => dataDeletionPolicySchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    failureReasons: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
