import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlServerDefinition = {
  /**
   * The schema version of the server definition based on the MCP protocol specification. If not
   * specified, the version is auto-detected from the content.
   */
  schemaVersion?: string;
  /**
   * The JSON content containing the MCP server definition, conforming to the MCP protocol
   * specification.
   */
  inlineContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlServerDefinitionSchema: Schema<BedrockAgentcoreControlServerDefinition> =
  s.object<BedrockAgentcoreControlServerDefinition>(
    {
      schemaVersion: s.optional(s.string()),
      inlineContent: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
