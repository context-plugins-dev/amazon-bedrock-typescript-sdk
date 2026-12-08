import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mongoDbAtlasFieldMappingSchema,
  type MongoDbAtlasFieldMapping,
} from "./mongo-db-atlas-field-mapping.js";

export type MongoDbAtlasConfiguration = {
  /** The endpoint URL of your MongoDB Atlas cluster for your knowledge base. */
  endpoint: string;
  /** The database name in your MongoDB Atlas cluster for your knowledge base. */
  databaseName: string;
  /** The collection name of the knowledge base in MongoDB Atlas. */
  collectionName: string;
  /** The name of the MongoDB Atlas vector search index. */
  vectorIndexName: string;
  /**
   * The Amazon Resource Name (ARN) of the secret that you created in Secrets Manager that contains
   * user credentials for your MongoDB Atlas cluster.
   */
  credentialsSecretArn: string;
  fieldMapping: MongoDbAtlasFieldMapping;
  /**
   * The name of the VPC endpoint service in your account that is connected to your MongoDB Atlas
   * cluster.
   */
  endpointServiceName?: string;
  /**
   * The name of the text search index in the MongoDB collection. This is required for using the
   * hybrid search feature.
   */
  textIndexName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mongoDbAtlasConfigurationSchema: Schema<MongoDbAtlasConfiguration> =
  s.object<MongoDbAtlasConfiguration>(
    {
      endpoint: s.string(),
      databaseName: s.string(),
      collectionName: s.string(),
      vectorIndexName: s.string(),
      credentialsSecretArn: s.string(),
      fieldMapping: mongoDbAtlasFieldMappingSchema,
      endpointServiceName: s.optional(s.string()),
      textIndexName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
