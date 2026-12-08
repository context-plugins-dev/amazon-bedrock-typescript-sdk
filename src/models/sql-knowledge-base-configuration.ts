import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { redshiftConfigurationSchema, type RedshiftConfiguration } from "./redshift-configuration.js";

export type SqlKnowledgeBaseConfiguration = {
  /** The type of SQL database to connect to the knowledge base. @default "REDSHIFT" */
  type?: "REDSHIFT";
  redshiftConfiguration?: RedshiftConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sqlKnowledgeBaseConfigurationSchema: Schema<SqlKnowledgeBaseConfiguration> =
  s.object<SqlKnowledgeBaseConfiguration>(
    {
      type: s.defaulted(s.literal("REDSHIFT"), "REDSHIFT"),
      redshiftConfiguration: s.optional(s.lazy(() => redshiftConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
