import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redshiftServerlessAuthConfigurationSchema,
  type RedshiftServerlessAuthConfiguration,
} from "./redshift-serverless-auth-configuration.js";

export type RedshiftServerlessConfiguration = {
  /** The ARN of the Amazon Redshift workgroup. */
  workgroupArn: string;
  authConfiguration: RedshiftServerlessAuthConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftServerlessConfigurationSchema: Schema<RedshiftServerlessConfiguration> =
  s.object<RedshiftServerlessConfiguration>(
    {
      workgroupArn: s.string(),
      authConfiguration: redshiftServerlessAuthConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
