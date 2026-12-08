import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ToolsDefinition = {
  /**
   * The MCP protocol version that the tools conform to. This differs from the schemaVersion field
   * in the server definition, which identifies the server configuration schema format.
   */
  protocolVersion?: string;
  /** The inline content of the tools definition. */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolsDefinitionSchema: Schema<ToolsDefinition> = s.object<ToolsDefinition>(
  {
    protocolVersion: s.optional(s.string()),
    inlineContent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
