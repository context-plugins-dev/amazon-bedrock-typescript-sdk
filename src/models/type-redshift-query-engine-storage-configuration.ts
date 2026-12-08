import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data storage service to use. */
export const TypeRedshiftQueryEngineStorageConfiguration = {
  Redshift: "REDSHIFT",
  AwsDataCatalog: "AWS_DATA_CATALOG",
} as const;
export type TypeRedshiftQueryEngineStorageConfiguration =
  | (typeof TypeRedshiftQueryEngineStorageConfiguration)[keyof typeof TypeRedshiftQueryEngineStorageConfiguration]
  | (string & {});

export const typeRedshiftQueryEngineStorageConfigurationSchema: EnumSchema<TypeRedshiftQueryEngineStorageConfiguration> =
  s.enumOf<TypeRedshiftQueryEngineStorageConfiguration>(TypeRedshiftQueryEngineStorageConfiguration);
