import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The vector store service in which the knowledge base is stored. */
export const TypeStorageConfiguration = {
  OpensearchServerless: "OPENSEARCH_SERVERLESS",
  Pinecone: "PINECONE",
  RedisEnterpriseCloud: "REDIS_ENTERPRISE_CLOUD",
  Rds: "RDS",
  MongoDbAtlas: "MONGO_DB_ATLAS",
  NeptuneAnalytics: "NEPTUNE_ANALYTICS",
  OpensearchManagedCluster: "OPENSEARCH_MANAGED_CLUSTER",
  S3Vectors: "S3_VECTORS",
} as const;
export type TypeStorageConfiguration =
  | (typeof TypeStorageConfiguration)[keyof typeof TypeStorageConfiguration]
  | (string & {});

export const typeStorageConfigurationSchema: EnumSchema<TypeStorageConfiguration> =
  s.enumOf<TypeStorageConfiguration>(TypeStorageConfiguration);
