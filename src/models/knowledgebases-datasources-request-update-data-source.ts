import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSourceSchema,
  type DataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSource,
} from "./data-deletion-policy-knowledgebases-datasources-request-update-data-source.js";
import { dataSourceConfigurationSchema, type DataSourceConfiguration } from "./data-source-configuration.js";
import {
  serverSideEncryptionConfigurationSchema,
  type ServerSideEncryptionConfiguration,
} from "./server-side-encryption-configuration.js";
import {
  vectorIngestionConfigurationSchema,
  type VectorIngestionConfiguration,
} from "./vector-ingestion-configuration.js";

export type KnowledgebasesDatasourcesRequestUpdateDataSource = {
  /** Specifies a new name for the data source. */
  name: string;
  /** Specifies a new description for the data source. */
  description?: string;
  dataSourceConfiguration: DataSourceConfiguration;
  /** The data deletion policy for the data source that you want to update. */
  dataDeletionPolicy?: DataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSource;
  serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  vectorIngestionConfiguration?: VectorIngestionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesRequestUpdateDataSourceSchema: Schema<KnowledgebasesDatasourcesRequestUpdateDataSource> =
  s.object<KnowledgebasesDatasourcesRequestUpdateDataSource>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      dataSourceConfiguration: dataSourceConfigurationSchema,
      dataDeletionPolicy: s.optional(
        s.lazy(() => dataDeletionPolicyKnowledgebasesDatasourcesRequestUpdateDataSourceSchema),
      ),
      serverSideEncryptionConfiguration: s.optional(s.lazy(() => serverSideEncryptionConfigurationSchema)),
      vectorIngestionConfiguration: s.optional(s.lazy(() => vectorIngestionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
