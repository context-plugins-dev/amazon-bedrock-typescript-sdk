import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redshiftQueryEngineAwsDataCatalogStorageConfigurationSchema,
  type RedshiftQueryEngineAwsDataCatalogStorageConfiguration,
} from "./redshift-query-engine-aws-data-catalog-storage-configuration.js";
import {
  redshiftQueryEngineRedshiftStorageConfigurationSchema,
  type RedshiftQueryEngineRedshiftStorageConfiguration,
} from "./redshift-query-engine-redshift-storage-configuration.js";
import {
  typeRedshiftQueryEngineStorageConfigurationSchema,
  type TypeRedshiftQueryEngineStorageConfiguration,
} from "./type-redshift-query-engine-storage-configuration.js";

export type RedshiftQueryEngineStorageConfiguration = {
  /** The data storage service to use. */
  type: TypeRedshiftQueryEngineStorageConfiguration;
  awsDataCatalogConfiguration?: RedshiftQueryEngineAwsDataCatalogStorageConfiguration;
  redshiftConfiguration?: RedshiftQueryEngineRedshiftStorageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftQueryEngineStorageConfigurationSchema: Schema<RedshiftQueryEngineStorageConfiguration> =
  s.object<RedshiftQueryEngineStorageConfiguration>(
    {
      type: typeRedshiftQueryEngineStorageConfigurationSchema,
      awsDataCatalogConfiguration: s.optional(
        s.lazy(() => redshiftQueryEngineAwsDataCatalogStorageConfigurationSchema),
      ),
      redshiftConfiguration: s.optional(s.lazy(() => redshiftQueryEngineRedshiftStorageConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
