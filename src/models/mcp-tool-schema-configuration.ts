import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ConfigurationSchema, type S3Configuration } from "./s3-configuration.js";

/** Exactly one member is set. */
export type McpToolSchemaConfiguration = {
  s3?: S3Configuration;
  /** The inline payload containing the MCP tool schema definition. */
  inlinePayload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcpToolSchemaConfigurationSchema: Schema<McpToolSchemaConfiguration> =
  s.object<McpToolSchemaConfiguration>(
    {
      s3: s.optional(s.lazy(() => s3ConfigurationSchema)),
      inlinePayload: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
