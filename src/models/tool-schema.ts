import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ConfigurationSchema, type S3Configuration } from "./s3-configuration.js";
import { toolDefinitionSchema, type ToolDefinition } from "./tool-definition.js";

/** Exactly one member is set. */
export type ToolSchema = {
  s3?: S3Configuration;
  /**
   * The inline payload of the tool schema. This payload contains the schema definition directly in
   * the request.
   */
  inlinePayload?: ToolDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolSchemaSchema: Schema<ToolSchema> = s.object<ToolSchema>(
  {
    s3: s.optional(s.lazy(() => s3ConfigurationSchema)),
    inlinePayload: s.optional(s.array(s.lazy(() => toolDefinitionSchema))),
  },
  { additionalProperties: s.json() },
);
