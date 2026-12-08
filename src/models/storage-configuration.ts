import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mongoDbAtlasConfigurationSchema,
  type MongoDbAtlasConfiguration,
} from "./mongo-db-atlas-configuration.js";
import {
  neptuneAnalyticsConfigurationSchema,
  type NeptuneAnalyticsConfiguration,
} from "./neptune-analytics-configuration.js";
import {
  openSearchManagedClusterConfigurationSchema,
  type OpenSearchManagedClusterConfiguration,
} from "./open-search-managed-cluster-configuration.js";
import {
  openSearchServerlessConfigurationSchema,
  type OpenSearchServerlessConfiguration,
} from "./open-search-serverless-configuration.js";
import { pineconeConfigurationSchema, type PineconeConfiguration } from "./pinecone-configuration.js";
import { rdsConfigurationSchema, type RdsConfiguration } from "./rds-configuration.js";
import {
  redisEnterpriseCloudConfigurationSchema,
  type RedisEnterpriseCloudConfiguration,
} from "./redis-enterprise-cloud-configuration.js";
import { s3VectorsConfigurationSchema, type S3VectorsConfiguration } from "./s3-vectors-configuration.js";
import {
  typeStorageConfigurationSchema,
  type TypeStorageConfiguration,
} from "./type-storage-configuration.js";

export type StorageConfiguration = {
  /** The vector store service in which the knowledge base is stored. */
  type: TypeStorageConfiguration;
  opensearchServerlessConfiguration?: OpenSearchServerlessConfiguration;
  opensearchManagedClusterConfiguration?: OpenSearchManagedClusterConfiguration;
  pineconeConfiguration?: PineconeConfiguration;
  redisEnterpriseCloudConfiguration?: RedisEnterpriseCloudConfiguration;
  rdsConfiguration?: RdsConfiguration;
  mongoDbAtlasConfiguration?: MongoDbAtlasConfiguration;
  neptuneAnalyticsConfiguration?: NeptuneAnalyticsConfiguration;
  s3VectorsConfiguration?: S3VectorsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageConfigurationSchema: Schema<StorageConfiguration> = s.object<StorageConfiguration>(
  {
    type: typeStorageConfigurationSchema,
    opensearchServerlessConfiguration: s.optional(s.lazy(() => openSearchServerlessConfigurationSchema)),
    opensearchManagedClusterConfiguration: s.optional(
      s.lazy(() => openSearchManagedClusterConfigurationSchema),
    ),
    pineconeConfiguration: s.optional(s.lazy(() => pineconeConfigurationSchema)),
    redisEnterpriseCloudConfiguration: s.optional(s.lazy(() => redisEnterpriseCloudConfigurationSchema)),
    rdsConfiguration: s.optional(s.lazy(() => rdsConfigurationSchema)),
    mongoDbAtlasConfiguration: s.optional(s.lazy(() => mongoDbAtlasConfigurationSchema)),
    neptuneAnalyticsConfiguration: s.optional(s.lazy(() => neptuneAnalyticsConfigurationSchema)),
    s3VectorsConfiguration: s.optional(s.lazy(() => s3VectorsConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
