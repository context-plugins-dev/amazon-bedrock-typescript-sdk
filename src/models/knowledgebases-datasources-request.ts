import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataDeletionPolicyKnowledgebasesDatasourcesRequestSchema,
  type DataDeletionPolicyKnowledgebasesDatasourcesRequest,
} from "./data-deletion-policy-knowledgebases-datasources-request.js";
import { dataSourceConfigurationSchema, type DataSourceConfiguration } from "./data-source-configuration.js";
import {
  serverSideEncryptionConfigurationSchema,
  type ServerSideEncryptionConfiguration,
} from "./server-side-encryption-configuration.js";
import {
  vectorIngestionConfigurationSchema,
  type VectorIngestionConfiguration,
} from "./vector-ingestion-configuration.js";

export type KnowledgebasesDatasourcesRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If this token matches a previous request, Amazon Bedrock ignores the request, but does
   * not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** The name of the data source. */
  name: string;
  /** A description of the data source. */
  description?: string;
  dataSourceConfiguration: DataSourceConfiguration;
  /**
   * The data deletion policy for the data source. You can set the data deletion policy to: DELETE:
   * Deletes all data from your data source that’s converted into vector embeddings upon deletion of
   * a knowledge base or data source resource. Note that the vector store itself is not deleted,
   * only the data. This flag is ignored if an Amazon Web Services account is deleted. RETAIN:
   * Retains all data from your data source that’s converted into vector embeddings upon deletion of
   * a knowledge base or data source resource. Note that the vector store itself is not deleted if
   * you delete a knowledge base or data s
   */
  dataDeletionPolicy?: DataDeletionPolicyKnowledgebasesDatasourcesRequest;
  serverSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  vectorIngestionConfiguration?: VectorIngestionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesRequestSchema: Schema<KnowledgebasesDatasourcesRequest> =
  s.object<KnowledgebasesDatasourcesRequest>(
    {
      clientToken: s.optional(s.string()),
      name: s.string(),
      description: s.optional(s.string()),
      dataSourceConfiguration: dataSourceConfigurationSchema,
      dataDeletionPolicy: s.optional(s.lazy(() => dataDeletionPolicyKnowledgebasesDatasourcesRequestSchema)),
      serverSideEncryptionConfiguration: s.optional(s.lazy(() => serverSideEncryptionConfigurationSchema)),
      vectorIngestionConfiguration: s.optional(s.lazy(() => vectorIngestionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
