import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeRedshiftServerlessAuthConfigurationSchema,
  type TypeRedshiftServerlessAuthConfiguration,
} from "./type-redshift-serverless-auth-configuration.js";

export type RedshiftServerlessAuthConfiguration = {
  /** The type of authentication to use. */
  type: TypeRedshiftServerlessAuthConfiguration;
  /** The ARN of an Secrets Manager secret for authentication. */
  usernamePasswordSecretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftServerlessAuthConfigurationSchema: Schema<RedshiftServerlessAuthConfiguration> =
  s.object<RedshiftServerlessAuthConfiguration>(
    {
      type: typeRedshiftServerlessAuthConfigurationSchema,
      usernamePasswordSecretArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
