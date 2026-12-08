import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerDefinition = {
  /**
   * The schema version of the MCP server configuration. The schema version identifies the format of
   * the server definition content.
   */
  schemaVersion?: string;
  /** The inline content of the server definition. */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverDefinitionSchema: Schema<ServerDefinition> = s.object<ServerDefinition>(
  {
    schemaVersion: s.optional(s.string()),
    inlineContent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
