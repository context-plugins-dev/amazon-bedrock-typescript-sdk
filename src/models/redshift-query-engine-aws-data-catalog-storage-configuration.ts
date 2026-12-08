import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftQueryEngineAwsDataCatalogStorageConfiguration = {
  /** A list of names of the tables to use. */
  tableNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftQueryEngineAwsDataCatalogStorageConfigurationSchema: Schema<RedshiftQueryEngineAwsDataCatalogStorageConfiguration> =
  s.object<RedshiftQueryEngineAwsDataCatalogStorageConfiguration>(
    {
      tableNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
