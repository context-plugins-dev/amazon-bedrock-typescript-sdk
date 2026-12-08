import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redshiftProvisionedAuthConfigurationSchema,
  type RedshiftProvisionedAuthConfiguration,
} from "./redshift-provisioned-auth-configuration.js";

export type RedshiftProvisionedConfiguration = {
  /** The ID of the Amazon Redshift cluster. */
  clusterIdentifier: string;
  authConfiguration: RedshiftProvisionedAuthConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftProvisionedConfigurationSchema: Schema<RedshiftProvisionedConfiguration> =
  s.object<RedshiftProvisionedConfiguration>(
    {
      clusterIdentifier: s.string(),
      authConfiguration: redshiftProvisionedAuthConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
