import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ConfigurationSchema, type S3Configuration } from "./s3-configuration.js";

/** Exactly one member is set. */
export type ApiSchemaConfiguration = {
  s3?: S3Configuration;
  /** The inline payload containing the API schema definition. */
  inlinePayload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiSchemaConfigurationSchema: Schema<ApiSchemaConfiguration> = s.object<ApiSchemaConfiguration>(
  {
    s3: s.optional(s.lazy(() => s3ConfigurationSchema)),
    inlinePayload: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
