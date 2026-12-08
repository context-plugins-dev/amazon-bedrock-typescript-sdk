import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rdsFieldMappingSchema, type RdsFieldMapping } from "./rds-field-mapping.js";

export type RdsConfiguration = {
  /** The Amazon Resource Name (ARN) of the vector store. */
  resourceArn: string;
  /**
   * The Amazon Resource Name (ARN) of the secret that you created in Secrets Manager that is linked
   * to your Amazon RDS database.
   */
  credentialsSecretArn: string;
  /** The name of your Amazon RDS database. */
  databaseName: string;
  /** The name of the table in the database. */
  tableName: string;
  fieldMapping: RdsFieldMapping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsConfigurationSchema: Schema<RdsConfiguration> = s.object<RdsConfiguration>(
  {
    resourceArn: s.string(),
    credentialsSecretArn: s.string(),
    databaseName: s.string(),
    tableName: s.string(),
    fieldMapping: rdsFieldMappingSchema,
  },
  { additionalProperties: s.json() },
);
