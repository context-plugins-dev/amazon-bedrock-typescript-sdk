import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeRedshiftProvisionedAuthConfigurationSchema,
  type TypeRedshiftProvisionedAuthConfiguration,
} from "./type-redshift-provisioned-auth-configuration.js";

export type RedshiftProvisionedAuthConfiguration = {
  /** The type of authentication to use. */
  type: TypeRedshiftProvisionedAuthConfiguration;
  /** The database username for authentication to an Amazon Redshift provisioned data warehouse. */
  databaseUser?: string;
  /** The ARN of an Secrets Manager secret for authentication. */
  usernamePasswordSecretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftProvisionedAuthConfigurationSchema: Schema<RedshiftProvisionedAuthConfiguration> =
  s.object<RedshiftProvisionedAuthConfiguration>(
    {
      type: typeRedshiftProvisionedAuthConfigurationSchema,
      databaseUser: s.optional(s.string()),
      usernamePasswordSecretArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
