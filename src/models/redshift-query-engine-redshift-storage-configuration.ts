import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftQueryEngineRedshiftStorageConfiguration = {
  /** The name of the Amazon Redshift database. */
  databaseName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftQueryEngineRedshiftStorageConfigurationSchema: Schema<RedshiftQueryEngineRedshiftStorageConfiguration> =
  s.object<RedshiftQueryEngineRedshiftStorageConfiguration>(
    {
      databaseName: s.string(),
    },
    { additionalProperties: s.json() },
  );
