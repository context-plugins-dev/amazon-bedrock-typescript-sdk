import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redshiftProvisionedConfigurationSchema,
  type RedshiftProvisionedConfiguration,
} from "./redshift-provisioned-configuration.js";
import {
  redshiftServerlessConfigurationSchema,
  type RedshiftServerlessConfiguration,
} from "./redshift-serverless-configuration.js";
import {
  typeRedshiftQueryEngineConfigurationSchema,
  type TypeRedshiftQueryEngineConfiguration,
} from "./type-redshift-query-engine-configuration.js";

export type RedshiftQueryEngineConfiguration = {
  /** The type of query engine. */
  type: TypeRedshiftQueryEngineConfiguration;
  serverlessConfiguration?: RedshiftServerlessConfiguration;
  provisionedConfiguration?: RedshiftProvisionedConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftQueryEngineConfigurationSchema: Schema<RedshiftQueryEngineConfiguration> =
  s.object<RedshiftQueryEngineConfiguration>(
    {
      type: typeRedshiftQueryEngineConfigurationSchema,
      serverlessConfiguration: s.optional(s.lazy(() => redshiftServerlessConfigurationSchema)),
      provisionedConfiguration: s.optional(s.lazy(() => redshiftProvisionedConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
