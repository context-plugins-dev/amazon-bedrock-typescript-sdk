import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlToolsDefinition = {
  /**
   * The protocol version of the tools definition based on the MCP protocol specification. If not
   * specified, the version is auto-detected from the content.
   */
  protocolVersion?: string;
  /**
   * The JSON content containing the MCP tools definition, conforming to the MCP protocol
   * specification.
   */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlToolsDefinitionSchema: Schema<BedrockAgentcoreControlToolsDefinition> =
  s.object<BedrockAgentcoreControlToolsDefinition>(
    {
      protocolVersion: s.optional(s.string()),
      inlineContent: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
