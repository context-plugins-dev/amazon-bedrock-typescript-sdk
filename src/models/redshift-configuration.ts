import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryGenerationConfigurationSchema,
  type QueryGenerationConfiguration,
} from "./query-generation-configuration.js";
import {
  redshiftQueryEngineConfigurationSchema,
  type RedshiftQueryEngineConfiguration,
} from "./redshift-query-engine-configuration.js";
import {
  redshiftQueryEngineStorageConfigurationSchema,
  type RedshiftQueryEngineStorageConfiguration,
} from "./redshift-query-engine-storage-configuration.js";

export type RedshiftConfiguration = {
  /** Specifies configurations for Amazon Redshift database storage. */
  storageConfigurations: RedshiftQueryEngineStorageConfiguration[];
  queryEngineConfiguration: RedshiftQueryEngineConfiguration;
  queryGenerationConfiguration?: QueryGenerationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftConfigurationSchema: Schema<RedshiftConfiguration> = s.object<RedshiftConfiguration>(
  {
    storageConfigurations: s.array(s.lazy(() => redshiftQueryEngineStorageConfigurationSchema)),
    queryEngineConfiguration: redshiftQueryEngineConfigurationSchema,
    queryGenerationConfiguration: s.optional(s.lazy(() => queryGenerationConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
