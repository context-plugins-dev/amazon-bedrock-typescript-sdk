import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redisEnterpriseCloudFieldMappingSchema,
  type RedisEnterpriseCloudFieldMapping,
} from "./redis-enterprise-cloud-field-mapping.js";

export type RedisEnterpriseCloudConfiguration = {
  /** The endpoint URL of the Redis Enterprise Cloud database. */
  endpoint: string;
  /** The name of the vector index. */
  vectorIndexName: string;
  /**
   * The Amazon Resource Name (ARN) of the secret that you created in Secrets Manager that is linked
   * to your Redis Enterprise Cloud database.
   */
  credentialsSecretArn: string;
  fieldMapping: RedisEnterpriseCloudFieldMapping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redisEnterpriseCloudConfigurationSchema: Schema<RedisEnterpriseCloudConfiguration> =
  s.object<RedisEnterpriseCloudConfiguration>(
    {
      endpoint: s.string(),
      vectorIndexName: s.string(),
      credentialsSecretArn: s.string(),
      fieldMapping: redisEnterpriseCloudFieldMappingSchema,
    },
    { additionalProperties: s.json() },
  );
