import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiSchemaConfigurationSchema, type ApiSchemaConfiguration } from "./api-schema-configuration.js";

export type HttpApiSchemaConfiguration = {
  /** Exactly one member is set. */
  source: ApiSchemaConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpApiSchemaConfigurationSchema: Schema<HttpApiSchemaConfiguration> =
  s.object<HttpApiSchemaConfiguration>(
    {
      source: apiSchemaConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
